export const person = {
  name: 'Deepak Chakkaravarthi',
  role: 'Backend Developer',
  email: 'deepaksivaji@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/deepak-chakkaravarthi-18a9a9228/',
  summary: 'I build REST APIs, microservices, and integrations for web and mobile products with Java Spring Boot and Laravel.',
};

export const filters = [
  { key: 'featured', label: 'Featured' },
  { key: 'all', label: 'All projects' },
  { key: 'spring', label: 'Spring Boot' },
  { key: 'laravel', label: 'Laravel' },
  { key: 'integration', label: 'Integrations' },
] as const;

type Project = {
  name: string;
  category: string;
  groups: Array<'spring' | 'laravel' | 'integration'>;
  stack: string[];
  summary: string;
  contribution: string;
  art?: 'jiosnap' | 'doffay' | 'who';
};

export const projects: Project[] = [
  {
    name: 'JioSnap',
    category: 'Event management',
    groups: ['spring'],
    stack: ['Spring Boot', 'Microservices', 'PostgreSQL'],
    summary: 'Event and photo-sharing APIs for Reliance Corporate Park.',
    contribution: 'Built the backend APIs for web and mobile, including QR-based event creation, guest invitations, and private photo sharing.',
    art: 'jiosnap',
  },
  {
    name: 'Doffay Cars Payroll',
    category: 'Payroll workflows',
    groups: ['laravel'],
    stack: ['Laravel', 'REST API', 'React'],
    summary: 'A payroll backend that connects employees, managers, and HR.',
    contribution: 'Developed role-based APIs for employee records, leave requests, manager and HR approvals, payslips, and final payroll.',
    art: 'doffay',
  },
  {
    name: 'WHO Quit Tobacco',
    category: 'Mobile health',
    groups: ['laravel', 'integration'],
    stack: ['Laravel', 'REST API', 'React Native'],
    summary: 'Mobile APIs and an admin panel for a tobacco cessation app.',
    contribution: 'Implemented APIs for push notifications and for managing motivational and craving-management videos in the admin panel.',
    art: 'who',
  },
  {
    name: 'MDM & MAM',
    category: 'Fleet device management',
    groups: ['spring'],
    stack: ['Spring Boot', 'Microservices', 'MySQL'],
    summary: 'Mobile device and application management for a truck fleet.',
    contribution: 'Worked across frontend and backend to manage mobile devices and applications for Daimler Truck Innovation Center India.',
  },
  {
    name: 'HeyCampus',
    category: 'Web and Android',
    groups: ['laravel'],
    stack: ['Laravel', 'REST API', 'MySQL'],
    summary: 'A web platform and Android app backed by a shared API.',
    contribution: 'Built REST endpoints, aligned responses with the application screens, and handled data management and ongoing updates.',
  },
  {
    name: 'GCGL',
    category: 'Payments and subscriptions',
    groups: ['laravel', 'integration'],
    stack: ['Laravel', 'Paystack', 'REST API'],
    summary: 'Newspaper purchases and subscription renewals for web and mobile.',
    contribution: 'Integrated Paystack and worked on the payment APIs for newspaper purchases and subscription renewals.',
  },
  {
    name: 'Direct Surety',
    category: 'Verification and messaging',
    groups: ['laravel', 'integration'],
    stack: ['Laravel', 'Twilio', 'REST API'],
    summary: 'Mobile APIs for account verification and location-based email workflows.',
    contribution: 'Integrated Twilio for one-time password verification and worked on the app’s email workflows.',
  },
  {
    name: '4Sight',
    category: 'Driving school management',
    groups: ['laravel'],
    stack: ['Laravel', 'REST API', 'Android', 'iOS'],
    summary: 'A mobile backend, admin panel, and driving school portal.',
    contribution: 'Developed the mobile REST API and worked on the two web portals for administrators and driving schools.',
  },
  {
    name: 'Qitup',
    category: 'Multi-portal platform',
    groups: ['laravel'],
    stack: ['Laravel', 'HTML', 'CSS'],
    summary: 'A shared backend for users, vendors, and administrators.',
    contribution: 'Developed workflows across the user site, vendor site, and centralized admin panel.',
  },
  {
    name: 'Qbay',
    category: 'Full-stack development',
    groups: ['laravel'],
    stack: ['Laravel', 'MySQL', 'HTML', 'CSS'],
    summary: 'Full-stack development and ongoing maintenance for a web application.',
    contribution: 'Handled UI implementation, data management, application updates, and day-to-day maintenance.',
  },
  {
    name: 'Aussiebum',
    category: 'Full-stack development',
    groups: ['laravel'],
    stack: ['Laravel', 'MySQL', 'HTML', 'CSS'],
    summary: 'Frontend and backend work for a client web platform.',
    contribution: 'Worked on user interfaces, backend management, feature development, and maintenance requested by the client.',
  },
  {
    name: 'Clubinn',
    category: 'Web development',
    groups: ['laravel'],
    stack: ['Laravel', 'MVC', 'HTML', 'CSS'],
    summary: 'A Laravel website structured around the MVC pattern.',
    contribution: 'Implemented application logic, data handling, and responsive web pages.',
  },
];

export const experience = [
  {
    company: 'Dot Com Infoway',
    dates: 'Feb 2025 – Present',
    summary: 'Develop and maintain backend services with Java Spring Boot and PostgreSQL. Use Azure DevOps for CI/CD and collaborate with frontend developers through API integration and code reviews.',
    skills: ['Spring Boot', 'PostgreSQL', 'Azure DevOps'],
  },
  {
    company: 'MacAppStudio',
    dates: 'Jan 2023 – Aug 2024',
    summary: 'Built Laravel and Spring Boot backends for web and mobile applications, including REST APIs, microservices, relational database integrations, and payment workflows.',
    skills: ['Laravel', 'Spring Boot', 'REST APIs'],
  },
];

export const skills = [
  { title: 'Backend', items: ['Java', 'Spring Boot', 'Laravel', 'PHP', 'Spring Security'] },
  { title: 'Architecture & Data', items: ['REST APIs', 'Microservices', 'PostgreSQL', 'MySQL', 'Hibernate', 'Kafka'] },
  { title: 'Cloud & Integrations', items: ['Azure DevOps', 'Google Cloud', 'Git', 'Maven', 'Paystack', 'Twilio'] },
];
