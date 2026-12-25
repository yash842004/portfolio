import { gmailComposeUrl, profile } from './profile';

export type SocialKind = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  kind: SocialKind;
  label: string;
  handle: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  { kind: 'github', label: 'GitHub', handle: 'github.com/yash842004', href: 'https://github.com/yash842004' },
  { kind: 'linkedin', label: 'LinkedIn', handle: 'in/yashbhimani-2bb9aa250', href: 'https://www.linkedin.com/in/yashbhimani-2bb9aa250' },
  { kind: 'email', label: 'Email', handle: profile.email, href: gmailComposeUrl() },
];
