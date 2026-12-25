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
   * Leave empty to use the mailto fallback (opens the visitor's email app).
   * Set to a Formspree endpoint such as "https://formspree.io/f/abcdwxyz" to send directly.
   */
  formEndpoint: '',
};

export const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFile}`;
