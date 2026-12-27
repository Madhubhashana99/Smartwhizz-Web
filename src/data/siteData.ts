export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  subItems: string[];
  iconName: 'database' | 'layers' | 'code' | 'shield';
}

export interface WorkItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  client: string;
  accentBg: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  stack: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  initials: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Data & AI Engineering',
    description:
      'Data and AI solutions allow enterprises to collect, process, and turn complex operational data into real-time decisions. With deep expertise in scalable pipelines and private LLMs, SmartWhizz is your reliable engineering partner.',
    subItems: [
      'Data Visualization',
      'Private RAG & LLMs',
      'Predictive Analytics',
      'Automated ETL Pipelines',
    ],
    iconName: 'database',
  },
  {
    number: '02',
    title: 'UI/UX & Product Design',
    description:
      'Great design is always the simplest possible working solution. We craft intuitive interfaces, design systems, and interactive prototypes that elevate your brand and drive effortless user adoption.',
    subItems: [
      'Branding & Strategy',
      'Design Systems',
      'Web & Mobile UX/UI',
      'Interactive Prototyping',
    ],
    iconName: 'layers',
  },
  {
    number: '03',
    title: 'Software & Cloud Development',
    description:
      'Modern software engineering requires precision architecture from frontend to cloud. We build resilient web applications, microservices, and automated DevOps pipelines tailored to your business goals.',
    subItems: [
      'Web Applications',
      'Mobile Apps',
      'Cloud & DevOps',
      'System Architecture',
    ],
    iconName: 'code',
  },
  {
    number: '04',
    title: 'Cybersecurity & Managed IT',
    description:
      'Protect your infrastructure and customer trust with Zero-Trust access controls, proactive vulnerability audits, and 24/7 SRE monitoring backed by guaranteed SLAs.',
    subItems: [
      'Zero-Trust Audits',
      'SOC2 Readiness',
      '24/7 NOC Monitoring',
      'Disaster Recovery',
    ],
    iconName: 'shield',
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'apex-telemetry',
    tag: 'CLOUD, DATA ANALYTICS',
    title: 'Apex Fleet & Warehouse Telemetry Platform (AFX+)',
    description:
      'Replaced three disconnected legacy dispatch tools with a unified React and Go cloud platform processing 1.2M daily GPS and inventory events across 14 regional hubs.',
    client: 'Apex Freight Systems',
    accentBg: 'bg-zinc-950',
    metrics: [
      { label: 'Dispatch Speed', value: '+41%' },
      { label: 'Uptime SLA', value: '99.98%' },
      { label: 'Infra Savings', value: '$140K/yr' },
    ],
    highlights: [
      '41% reduction in dispatch turnaround time',
      'Real-time WebSocket fleet & warehouse telemetry',
      'Zero-downtime multi-region AWS EKS deployment',
    ],
    stack: ['React', 'TypeScript', 'Go', 'AWS EKS', 'TimescaleDB'],
  },
  {
    id: 'veritas-treasury',
    tag: 'FINTECH, CYBERSECURITY',
    title: 'Veritas Zero-Trust Treasury & Compliance Portal',
    description:
      'Engineered an encrypted B2B treasury portal with hardware-key MFA, automated reconciliation, and immutable audit trail exports for regulated financial operations.',
    client: 'Veritas Capital Group',
    accentBg: 'bg-red-700',
    metrics: [
      { label: 'API Latency', value: '< 18ms' },
      { label: 'SOC2 Findings', value: 'Zero' },
      { label: 'Hours Saved', value: '30h/wk' },
    ],
    highlights: [
      'Passed external SOC2 Type II audit with zero findings',
      'Sub-20ms API response under peak market load',
      'Hardware-backed KMS encryption and role-based access',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Terraform', 'AWS KMS'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'We started working with SmartWhizz Solutions on a core platform upgrade and they quickly became an integral part of our IT team. Their work is reliable, modern, and backed by responsive engineering communication.',
    author: 'Marcus Vance',
    role: 'CTO, Apex Freight Systems',
    initials: 'MV',
  },
  {
    quote:
      'From Zero-Trust security hardening to our customer-facing React portal, SmartWhizz delivered on time, on budget, and with total architectural clarity.',
    author: 'Elena Rostova',
    role: 'VP of Engineering, Veritas Capital',
    initials: 'ER',
  },
  {
    quote:
      'SmartWhizz transformed our manual workflows into an automated cloud-native system in just eight weeks. Their attention to clean UI and performance is unmatched.',
    author: 'David Chen',
    role: 'Director of Operations, NovaGrid',
    initials: 'DC',
  },
];

export const PARTNERS = [
  'APEX FREIGHT',
  'VERITAS CAPITAL',
  'NOVAGRID ENERGY',
  'CLOUDCORE',
  'STRATOS FINTECH',
  'MEDISYNC OPS',
];
