import secrets
slugAlphabet = "23456789abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
slugLength = 8
def newSlug() -> str:
  return "".join(secrets.choice(slugAlphabet) for _ in range(slugLength))