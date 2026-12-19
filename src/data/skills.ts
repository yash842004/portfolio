import type { SkillCategory, SkillLevel } from './types';

export const levelLabels: Record<SkillLevel, string> = {
  professional: 'Use it at work',
  working: 'Comfortable with it',
  exposure: 'Tried it, still learning',
};

/**
 * Levels:
 *  professional: used in my current role
 *  working:      used in projects or study, comfortable with
 *  exposure:     hands-on but limited
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    skills: [
      { name: 'Java 17', icon: 'java/java-original', level: 'professional' },
      { name: 'Spring Boot', icon: 'spring/spring-original', level: 'professional' },
      { name: 'REST APIs', level: 'professional' },
      { name: 'Hibernate', icon: 'hibernate/hibernate-original', invertIcon: true, level: 'professional' },
      { name: 'JPA', level: 'professional' },
      { name: 'Gradle', icon: 'gradle/gradle-original', invertIcon: true, level: 'working' },
      { name: 'Java Collections', level: 'working' },
      { name: 'Multi-Tenant Architecture', level: 'professional' },
      { name: 'Python', icon: 'python/python-original', level: 'working' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'Angular', icon: 'angular/angular-original', level: 'working' },
      { name: 'React', icon: 'react/react-original', level: 'exposure' },
      { name: 'JavaScript', icon: 'javascript/javascript-original', level: 'working' },
      { name: 'HTML', icon: 'html5/html5-original', level: 'working' },
      { name: 'CSS', icon: 'css3/css3-original', level: 'working' },
      { name: 'PrimeNG', level: 'working' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Caching',
    skills: [
      { name: 'SQL', level: 'professional' },
      { name: 'PostgreSQL', icon: 'postgresql/postgresql-original', level: 'working' },
      { name: 'MySQL', icon: 'mysql/mysql-original', invertIcon: true, level: 'working' },
      { name: 'Microsoft SQL Server', icon: 'microsoftsqlserver/microsoftsqlserver-original', level: 'working' },
      { name: 'H2', level: 'professional' },
      { name: 'Redis', icon: 'redis/redis-original', level: 'working' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    skills: [
      { name: 'Microsoft Azure', icon: 'azure/azure-original', level: 'exposure' },
      { name: 'Azure Blob Storage', level: 'professional' },
      { name: 'Azure Managed Identity', level: 'professional' },
      { name: 'Kubernetes / AKS', icon: 'kubernetes/kubernetes-original', level: 'exposure' },
      { name: 'Docker', icon: 'docker/docker-original', level: 'exposure' },
      { name: 'Terraform', icon: 'terraform/terraform-original', level: 'exposure' },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations & Security',
    skills: [
      { name: 'REST API Integration', level: 'professional' },
      { name: 'Token-Based Authentication', level: 'professional' },
      { name: 'SFTP', level: 'professional' },
      { name: 'SSL/TLS', level: 'professional' },
      { name: 'mTLS', level: 'professional' },
      { name: 'Apache Kafka', icon: 'apachekafka/apachekafka-original', invertIcon: true, level: 'working' },
    ],
  },
  {
    id: 'tools',
    title: 'Testing & Development Tools',
    skills: [
      { name: 'JUnit', icon: 'junit/junit-original', level: 'professional' },
      { name: 'Mockito', level: 'professional' },
      { name: 'Postman', icon: 'postman/postman-original', level: 'working' },
      { name: 'Git', icon: 'git/git-original', level: 'working' },
      { name: 'GitHub', icon: 'github/github-original', invertIcon: true, level: 'working' },
      { name: 'IntelliJ IDEA', icon: 'intellij/intellij-original', level: 'working' },
      { name: 'kubectl', level: 'professional' },
    ],
  },
];
