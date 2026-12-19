import type { ExperienceEntry } from './types';

/** Newest first. */
export const experience: ExperienceEntry[] = [
  {
    company: 'TrackWizz',
    role: 'Associate Software Engineer',
    start: '2026-06',
    description:
      'I work on the Java backend for enterprise CKYC and banking workflows: the APIs, the integrations with outside services, and keeping it all running.',
    responsibilities: [
      'Build and maintain Spring Boot services and REST APIs in Java 17.',
      'Work on CKYC flows: Aadhaar Fetch, CKYC 2.0 submissions, and customer and related-person processing.',
      'Connect to external banking services using token-based auth and configurable endpoints.',
      'Write SQL and work with JPA and Hibernate entities, document configurations and workflow data.',
      'Use Azure Blob Storage with Managed Identity for tenant-specific storage access.',
      'Debug issues in Kubernetes/AKS from pod logs and kubectl, and find the root cause, whether it is tenant isolation, caching or something that only happens with several pods.',
      'Write and fix automated tests with JUnit, Mockito and H2.',
    ],
    highlights: [
      'Made our data-extraction workflows faster and more reliable, which cut manual intervention by 40%.',
      'Wrote web-scraping scripts that pull data from static and dynamic websites into a structured database.',
      'Tracked down connectivity and certificate problems involving CERSAI, SFTP, SSL/TLS and mTLS.',
      'Dug into token expiry, refresh logic, caching and concurrency issues in service integrations.',
    ],
    technologies: [
      'Java 17', 'Spring Boot', 'REST APIs', 'SQL', 'JPA', 'Hibernate', 'JUnit', 'Mockito', 'H2',
      'Azure Blob Storage', 'Managed Identity', 'Kubernetes/AKS', 'kubectl', 'SFTP', 'mTLS',
    ],
  },
];
