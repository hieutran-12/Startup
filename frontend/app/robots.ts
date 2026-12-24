import { siteURL } from '@/app/_lib/environment';
import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/account', '/myInvitations', '/createInvitation', '/buyCredits', '/invitationPreview', '/login', '/register', '/invitation/', '/api/'] },
    sitemap: `${siteURL}/sitemap.xml`,
  };
}