import type { Project } from './types';

/**
 * TODO before publishing:
 *  - challenges: add the real problems you hit and how you solved them (section hidden while empty)
 *  - contribution: fill in for the Multi-Tenant Application (section hidden while empty)
 *  - links: add GitHub / live demo URLs only when they exist (buttons hidden while empty)
 */
export const projects: Project[] = [
  {
    slug: 'multi-tenant-application',
    title: 'Multi-Tenant Application',
    category: 'Backend',
    summary:
      'A backend where several tenants share one application but never see each other’s data. I built it to understand how tenant isolation actually works.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Spring Data JPA'],
    problem:
      "If several organisations use the same application, each one's data has to stay separate, even though the code, the deployment and the login are shared.",
    solution:
      'Spring Boot with tenant management and a database configuration per tenant, so each request ends up reading the right tenant’s data. Login and authentication sit in front, PostgreSQL stores the data through Spring Data JPA, and Redis is wired in alongside.',
    architecture: [
      { label: 'Client request', detail: 'login · tenant context' },
      { label: 'Authentication', detail: 'login & session' },
      { label: 'Tenant resolution', detail: 'tenant-specific DB config' },
      { label: 'Spring Boot services', detail: 'Spring Data JPA' },
      { label: 'PostgreSQL', detail: 'separated tenant data' },
    ],
    architectureSide: ['Redis integration'],
    features: [
      'Tenant management',
      'Tenant-specific database configuration',
      'Authentication and login',
      'Redis integration',
      'PostgreSQL persistence',
      'Separation of tenant data',
    ],
    challenges: [],
    contribution: '',
    links: {},
  },
  {
    slug: 'banking-application',
    title: 'Banking Application',
    category: 'Backend',
    summary:
      'A banking backend I built to learn how the business logic behind money actually works: transfers, loans, fixed deposits and a record of every transaction.',
    technologies: ['Java', 'Spring Boot', 'MySQL', 'Hibernate', 'Postman'],
    problem:
      'Moving money looks simple from the outside. Underneath, every transfer, loan and deposit needs clear rules, a record you can trust, and an API that behaves the same way every time.',
    solution:
      'A Spring Boot REST API with Hibernate entities on MySQL. It handles accounts, transfers (including self-transfers), loans and fixed deposits, sends email notifications, and I checked the API behaviour with Postman as I went.',
    architecture: [
      { label: 'REST client', detail: 'Postman' },
      { label: 'REST controllers', detail: 'Spring Boot' },
      { label: 'Banking services', detail: 'transfers · loans · deposits' },
      { label: 'Hibernate / JPA', detail: 'entity mapping' },
      { label: 'MySQL', detail: 'accounts · transactions' },
    ],
    architectureSide: ['Email notifications'],
    features: [
      'Account management',
      'Fund transfers',
      'Self-transfers',
      'Transaction history',
      'Loan functionality',
      'Fixed deposits',
      'Email notifications',
    ],
    challenges: [],
    contribution: 'Developed the backend features and tested API behaviour with Postman.',
    links: {},
  },
  {
    slug: 'loan-screening-application',
    title: 'Loan Screening Application',
    category: 'Full-stack',
    summary:
      'My full-stack project: an Angular frontend and a Spring Boot backend for taking loan applications through a screening workflow.',
    technologies: ['Angular', 'Java', 'Spring Boot', 'MySQL'],
    problem:
      'A loan application has to be filled in, checked, stored and moved through a few stages, and the screen the user sees has to agree with what the backend knows.',
    solution:
      'An Angular frontend talking to a Spring Boot REST backend. Input is validated, applications are saved in MySQL, and email notifications go out as part of the workflow.',
    architecture: [
      { label: 'Angular frontend', detail: 'application forms · validation' },
      { label: 'REST APIs', detail: 'JSON over HTTP' },
      { label: 'Spring Boot backend', detail: 'screening workflow' },
      { label: 'MySQL', detail: 'application data' },
    ],
    architectureSide: ['Email notifications'],
    features: [
      'Loan application workflow',
      'User input validation',
      'Frontend and backend API integration',
      'Database persistence',
      'Application management',
    ],
    challenges: [],
    contribution: 'Built the full application: the Angular frontend and the Spring Boot backend.',
    links: {},
  },
];
