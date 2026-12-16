#!/bin/bash
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"
region="${AWS_REGION:?Missing AWS_REGION}"
stack="vows"
envFile="backend/.env"
if [ ! -f "$envFile" ]; then
  echo "Missing $envFile"
  exit 1
fi
readEnvironment() {
  grep -E "^$1=" "$envFile" | cut -d= -f2- | tr -d '\r'
}
domain="$(readEnvironment frontendPublicURL)"
domain="${domain#https://}"
domain="${domain%%/*}"
if [ -z "$domain" ]; then
  echo "frontendPublicURL In $envFile Must Be Set"
  exit 1
fi
adapterLayerARN="arn:aws:lambda:$region:753240598075:layer:LambdaAdapterLayerArm64:25"
originSecret="$(readEnvironment originSecret)"
if [ "${#originSecret}" -lt 32 ]; then
  echo "originSecret In $envFile Must Be At Least 32 Characters"
  exit 1
fi
adminPassword="$(readEnvironment adminPassword)"
if [ -z "$(readEnvironment adminEmail)" ] || [ "${#adminPassword}" -lt 12 ]; then
  echo "adminEmail And adminPassword (At Least 12 Characters) In $envFile Must Be Set"
  exit 1
fi
backendBundle="$(base64 -w0 "$envFile")"
if [ "${#backendBundle}" -gt 3000 ]; then
  echo "$envFile Is Too Large For The Lambda Environment (Max 3000 Characters After Encoding)"
  exit 1
fi
for tool in aws python node npm zip gzip base64; do
  command -v "$tool" >/dev/null || { echo "Missing Tool: $tool"; exit 1; }
done
zoneID="$(aws route53 list-hosted-zones-by-name --dns-name "$domain" --query "HostedZones[?Name=='$domain.'].Id | [0]" --output text)"
if [ "$zoneID" = "None" ]; then
  zoneID="$(aws route53 create-hosted-zone --name "$domain" --caller-reference "vows$(date +%s)" --query HostedZone.Id --output text)"
fi
zoneID="${zoneID#/hostedzone/}"
if command -v dig >/dev/null && ! dig +short NS "$domain" @1.1.1.1 | grep -qi awsdns; then
  echo "DNS Of $domain Is Managed Outside Route 53, Keep The Certificate Validation CNAME & The Site CNAME There"
fi
certificateARN="$(aws acm list-certificates --region "$region" --certificate-statuses PENDING_VALIDATION ISSUED --query "CertificateSummaryList[?DomainName=='$domain'].CertificateArn | [0]" --output text)"
if [ "$certificateARN" = "None" ]; then
  certificateARN="$(aws acm request-certificate --region "$region" --domain-name "$domain" --validation-method DNS --idempotency-token vowsCertificate --query CertificateArn --output text)"
fi
validation=""
for attempt in $(seq 1 30); do
  validation="$(aws acm describe-certificate --region "$region" --certificate-arn "$certificateARN" --query "Certificate.DomainValidationOptions[0].ResourceRecord.[Name, Value]" --output text)"
  if [ -n "$validation" ] && [ "$validation" != "None" ]; then
    break
  fi
  sleep 5
done
read -r validationName validationValue <<< "$validation"
if [ -z "$validationValue" ]; then
  echo "Certificate Validation Record For $domain Is Not Ready"
  exit 1
fi
echo "Certificate Validation CNAME: $validationName -> $validationValue"
aws route53 change-resource-record-sets --hosted-zone-id "$zoneID" --change-batch "{\"Changes\":[{\"Action\":\"UPSERT\",\"ResourceRecordSet\":{\"Name\":\"$validationName\",\"Type\":\"CNAME\",\"TTL\":300,\"ResourceRecords\":[{\"Value\":\"$validationValue\"}]}}]}" >/dev/null
echo "Waiting For Certificate Of $domain To Be Issued"
aws acm wait certificate-validated --region "$region" --certificate-arn "$certificateARN"
repository="${GITHUB_REPOSITORY:-${githubRepository:-}}"
subject="repo:$repository"
if [ -n "${GITHUB_REPOSITORY_ID:-}" ] && [ -n "${GITHUB_REPOSITORY_OWNER_ID:-}" ]; then
  subject="repo:${repository%%/*}@$GITHUB_REPOSITORY_OWNER_ID/${repository#*/}@$GITHUB_REPOSITORY_ID"
fi
createProvider="true"
if aws cloudformation describe-stack-resource --region "$region" --stack-name "$stack" --logical-resource-id githubProvider >/dev/null 2>&1; then
  createProvider="true"
elif aws iam list-open-id-connect-providers --query "OpenIDConnectProviderList[].Arn" --output text | grep -q token.actions.githubusercontent.com; then
  createProvider="false"
fi
if [ "$(aws cloudformation describe-stacks --region "$region" --stack-name "$stack" --query "Stacks[0].StackStatus" --output text 2>/dev/null)" = "ROLLBACK_COMPLETE" ]; then
  echo "Removing Failed Stack $stack Before Creating It Again"
  aws cloudformation delete-stack --region "$region" --stack-name "$stack"
  aws cloudformation wait stack-delete-complete --region "$region" --stack-name "$stack"
fi
aws cloudformation deploy --region "$region" --stack-name "$stack" --template-file devops/stack.yml --capabilities CAPABILITY_NAMED_IAM --no-fail-on-empty-changeset --parameter-overrides "domainName=$domain" "hostedZoneID=$zoneID" "certificateARN=$certificateARN" "originSecret=$originSecret" "backendBundle=$backendBundle" "githubRepository=$repository" "githubSubject=$subject" "createGithubProvider=$createProvider" "adapterLayerARN=$adapterLayerARN"
echo "Site CNAME Target: $(aws cloudformation describe-stacks --region "$region" --stack-name "$stack" --query "Stacks[0].Outputs[?OutputKey=='siteTarget'].OutputValue" --output text)"
output() {
  aws cloudformation describe-stacks --region "$region" --stack-name "$stack" --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text
}
bucket="$(output bucketName)"
build="$(mktemp -d)"
trap 'rm -rf "$build"' EXIT
mkdir -p "$build/api"
python -m pip install --disable-pip-version-check --quiet --requirement backend/requirements.txt --target "$build/api" --platform manylinux2014_aarch64 --platform manylinux_2_28_aarch64 --implementation cp --python-version 3.13 --only-binary=:all: --upgrade
cp -r backend/app "$build/api/app"
printf '%s\n' '#!/bin/bash' 'export PYTHONPATH="$LAMBDA_TASK_ROOT:${PYTHONPATH:-}"' 'exec python3 -m uvicorn app.main:app --host 127.0.0.1 --port 8080 --no-access-log' > "$build/api/run.sh"
chmod 755 "$build/api/run.sh"
(cd "$build/api" && find . -name "__pycache__" -prune -exec rm -rf {} + && zip -qr9 "$build/api.zip" .)
release="$(date +%Y%m%d%H%M%S)"
aws s3 cp "$build/api.zip" "s3://$bucket/deploy/$release/api.zip" --region "$region" --only-show-errors
aws lambda update-function-code --region "$region" --function-name vowsAPI --s3-bucket "$bucket" --s3-key "deploy/$release/api.zip" >/dev/null
aws lambda wait function-updated-v2 --region "$region" --function-name vowsAPI
(cd frontend && if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi && NEXT_TELEMETRY_DISABLED=1 siteURL="https://$domain" APIOrigin="https://$domain" uploadOrigin="https://$bucket.s3.$region.amazonaws.com" npm run build)
cp -r frontend/.next/static "$build/static"
find "$build/static" -type f \( -name "*.js" -o -name "*.css" \) -exec gzip -9 -n {} \; -exec sh -c 'mv "$1.gz" "$1"' _ {} \;
aws s3 sync "$build/static" "s3://$bucket/_next/static" --region "$region" --exclude "*" --include "*.js" --include "*.css" --content-encoding gzip --cache-control "public,max-age=31536000,immutable" --only-show-errors
aws s3 sync "$build/static" "s3://$bucket/_next/static" --region "$region" --exclude "*.js" --exclude "*.css" --cache-control "public,max-age=31536000,immutable" --only-show-errors
aws s3 sync frontend/public "s3://$bucket" --region "$region" --cache-control "public,max-age=604800" --only-show-errors
cp -r frontend/.next/standalone "$build/web"
printf '%s\n' '#!/bin/bash' 'cd "$LAMBDA_TASK_ROOT"' 'exec node server.js' > "$build/web/run.sh"
chmod 755 "$build/web/run.sh"
(cd "$build/web" && zip -qr9 "$build/web.zip" .)
aws s3 cp "$build/web.zip" "s3://$bucket/deploy/$release/web.zip" --region "$region" --only-show-errors
aws lambda update-function-code --region "$region" --function-name vowsWeb --s3-bucket "$bucket" --s3-key "deploy/$release/web.zip" >/dev/null
aws lambda wait function-updated-v2 --region "$region" --function-name vowsWeb
echo "Deployed https://$domain"
indexNowKey="$(sed -n "s/.*indexNowKey = '\([0-9a-f]*\)'.*/\1/p" frontend/app/indexNow.ts)"
python - "$domain" "$indexNowKey" <<'PYEOF' || echo "IndexNow Ping Skipped"
import json, re, sys, urllib.request
domain, key = sys.argv[1:3]
sitemap = urllib.request.urlopen(f"https://{domain}/sitemap.xml", timeout=20).read().decode()
urls = re.findall(r"<loc>([^<]+)</loc>", sitemap)
body = json.dumps({"host": domain, "key": key, "keyLocation": f"https://{domain}/indexNow.txt", "urlList": urls}).encode()
request = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
print("IndexNow Notified", urllib.request.urlopen(request, timeout=20).status, len(urls), "URLs")
PYEOF