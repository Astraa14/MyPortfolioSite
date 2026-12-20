export type CredentialFilterCategory = 'All' | 'Cybersecurity' | 'Software & Web';

export const CREDENTIAL_CATEGORIES: CredentialFilterCategory[] = [
  'All',
  'Cybersecurity',
  'Software & Web',
];

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  filterCategory: Exclude<CredentialFilterCategory, 'All'>;
  kindBadge: string;
  issuedDate: string;
  credentialId: string;
  scope?: string;
  summary: string;
  image: string;
  verifyUrl?: string;
  topics: string[];
}

export const credentials: CredentialItem[] = [
  {
    id: 'picspro-membership',
    title: 'Official Member — PICSPro',
    issuer: 'Philippine Institute of Cyber Security Professionals',
    filterCategory: 'Cybersecurity',
    kindBadge: 'Membership',
    issuedDate: 'Dec 1, 2026',
    credentialId: '4802 - 2026',
    scope: 'Pasig City, Philippines',
    summary:
      'Official and active member of the Philippine Institute of Cyber Security Professionals (PICSPro), recognizing active engagement in cybersecurity practice and industry standards.',
    image: '/certificates/picspro-membership.png',
    topics: [
      'Cybersecurity Practice',
      'Application Security',
      'Threat Defense',
      'Security Community',
    ],
  },
  {
    id: 'cisco-junior-cybersecurity-analyst',
    title: 'Junior Cybersecurity Analyst Career Path',
    issuer: 'Cisco Networking Academy',
    filterCategory: 'Cybersecurity',
    kindBadge: 'Career Path',
    issuedDate: 'Dec 18, 2026',
    credentialId: 'b71dc9ee-4e5f-4fb3-828c-f3239b512c21',
    scope: '120-Hour Career Path & Exam',
    summary:
      'Capstone cybersecurity analyst credential covering network defense, endpoint security, threat management, traffic monitoring, vulnerability assessment, and incident response.',
    image: '/certificates/cisco-junior-cybersecurity-analyst.png',
    verifyUrl:
      'https://www.netacad.com/certificates/?issuanceId=b71dc9ee-4e5f-4fb3-828c-f3239b512c21',
    topics: [
      'Network Defense',
      'Endpoint Security',
      'Cyber Threat Management',
      'Incident Response',
      'Packet & Log Analysis',
    ],
  },
  {
    id: 'fcc-scientific-computing-python',
    title: 'Scientific Computing with Python',
    issuer: 'freeCodeCamp',
    filterCategory: 'Software & Web',
    kindBadge: 'Developer Cert',
    issuedDate: 'Dec 19, 2026',
    credentialId: 'scientific-computing-with-python-v7',
    scope: '300-Hour Certification',
    summary:
      'Developer certification focused on Python algorithms, object-oriented design, data formatting, simulation, and modular problem solving.',
    image: '/certificates/fcc-python.png',
    verifyUrl:
      'https://www.freecodecamp.org/certification/fcc-219c85ac-3365-4cfb-a816-a1ca7800881c/scientific-computing-with-python-v7',
    topics: [
      'Python',
      'Object-Oriented Design',
      'Algorithms',
      'Data Processing',
      'CLI Tooling',
    ],
  },
  {
    id: 'fcc-javascript-algorithms-v8',
    title: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    filterCategory: 'Software & Web',
    kindBadge: 'Developer Cert',
    issuedDate: 'Dec 19, 2026',
    credentialId: 'javascript-algorithms-and-data-structures-v8',
    scope: '300-Hour Certification (V8)',
    summary:
      'Developer certification demonstrating modern ES6+ JavaScript, algorithmic problem solving, DOM event architecture, validation logic, and REST API integration.',
    image: '/certificates/fcc-javascript-v8.png',
    verifyUrl:
      'https://www.freecodecamp.org/certification/fcc-219c85ac-3365-4cfb-a816-a1ca7800881c/javascript-algorithms-and-data-structures-v8',
    topics: [
      'JavaScript ES6+',
      'Data Structures',
      'DOM Architecture',
      'REST API Integration',
      'Algorithmic Logic',
    ],
  },
  {
    id: 'fcc-responsive-web-design-v8',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    filterCategory: 'Software & Web',
    kindBadge: 'Developer Cert',
    issuedDate: 'Dec 19, 2026',
    credentialId: 'responsive-web-design',
    scope: '300-Hour Certification (V8)',
    summary:
      'Front-end web engineering certification covering semantic HTML5, modern CSS Grid and Flexbox layouts, responsive breakpoints, and accessible UI architecture.',
    image: '/certificates/fcc-responsive-web-design.png',
    verifyUrl:
      'https://www.freecodecamp.org/certification/fcc-219c85ac-3365-4cfb-a816-a1ca7800881c/responsive-web-design',
    topics: [
      'Semantic HTML5',
      'CSS Grid & Flexbox',
      'Responsive Layouts',
      'Web Accessibility',
    ],
  },
];
