import { siteURL } from '@/app/_lib/environment';
import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: ['/', '/api/public/invitations/'], disallow: ['/admin', '/account', '/myInvitations', '/createInvitation', '/buyCredits', '/wallet', '/invitationPreview', '/login', '/register', '/api/'] },
    sitemap: `${siteURL}/sitemap.xml`,
  };
}