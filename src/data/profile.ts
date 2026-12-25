export const profile = {
  name: 'Yash Bhimani',
  firstName: 'Yash',
  initials: 'YB',
  title: 'Associate Software Engineer',
  company: 'TrackWizz',
  location: 'Rajkot, Gujarat',
  email: 'yashbhimani842004@gmail.com',

  /** Hero copy: written in first person, keep it plain. */
  heroIntro:
    "I'm a Java backend developer. At TrackWizz I work on KYC and banking integrations: Spring Boot services, REST APIs, and a fair amount of figuring out why a token expired or a certificate stopped being trusted.",
  heroAside: 'Outside work I write poems, and I like being outdoors around animals.',

  /** The "Now" card in the hero. Update it every few months. */
  now: [
    { label: 'Work', value: 'Associate Software Engineer at TrackWizz, since June 2026' },
    { label: 'Based in', value: 'Rajkot, Gujarat' },
    { label: 'Studied', value: 'B.Tech, Software Engineering, Marwadi University (2022–2026)' },
    { label: 'Day to day', value: 'Java 17, Spring Boot, SQL, a lot of logs' },
    { label: 'Off the clock', value: 'Poems, animals, the outdoors' },
  ],
  nowUpdated: 'December 2026',

  /**
   * Optional: your own avatar (e.g. a 3D render of yourself) in /public, such as 'avatar.png'.
   * Leave empty to show the geometric fox character in the hero.
   */
  avatar: '',
  /** Short line bottom-left of the hero (shown in capitals). */
  heroTagline: 'Java backend developer at TrackWizz, building KYC and banking integrations from Rajkot, Gujarat.',
  /** Handwritten line in the hero background. */
  heroScribble: 'Not everything can be expressed through code.',

  /** File in /public. Replace public/resume.pdf to update it. */
  resumeFile: 'resume.pdf',
  /**
   * CONFIG: contact form delivery.
   * FormSubmit (formsubmit.co) emails every "Get In Touch" message straight to the address below.
   * The very first message triggers a one-time "Activate form" email from FormSubmit: click it once.
   * After activating, you can swap the email in this URL for the random alias FormSubmit sends you,
   * to keep the address out of the page source.
   * Leave empty to fall back to opening Gmail in the visitor's browser.
   */
  formEndpoint: 'https://formsubmit.co/ajax/yashbhimani842004@gmail.com',
};

export const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFile}`;

/** Opens Gmail's compose window in a new tab with my address in "To" (plus optional subject and body). */
export function gmailComposeUrl(subject = '', body = '') {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: profile.email });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
