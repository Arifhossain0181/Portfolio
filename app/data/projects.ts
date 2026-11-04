export type Project = {
  slug: string;
  name: string;
  image: string;
  emoji: string;
  label: string;
  desc: string;
  stack: string[];
  bg: string;
  longDesc: string;
  challenges: string[];
  future: string;
  live: string;
  github: string;
};

export const projects: Project[] = [
  {
    slug: 'bazarri',
    name: 'Bazarri',
    image: 'bazarri.png',
    emoji: '🛍️',
    label: 'Selected Work',
    desc: 'Modern marketplace experience for browsing products and managing an online shopping journey.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST API'],
    bg: 'linear-gradient(135deg,#13261d,#2f6847)',
    longDesc:
      'Bazarri is a polished marketplace experience focused on clear product discovery, responsive layouts, and a smooth customer shopping flow.',
    challenges: [
      'Creating a responsive storefront that works across device sizes',
      'Organizing product discovery into a simple, intuitive browsing flow',
      'Keeping shared UI patterns consistent across marketplace screens',
    ],
    future: 'Add checkout, order tracking, seller tools, and personalized product recommendations.',
    live: 'https://bazarri.vercel.app',
    github: 'https://github.com/Arifhossain0181',
  },
  {
    slug: 'sms-client-green',
    name: 'School Management System',
    image: 'school-management-system.png',
    emoji: '💬',
    label: 'Selected Work',
    desc: 'Complete school management dashboard for managing students, teachers, classes, attendance, exams, fees, and notices.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Dashboard UI'],
    bg: 'linear-gradient(135deg,#102b2b,#1d665e)',
    longDesc:
      'School Management System is a modern administrative dashboard that brings core school operations into one clear, easy-to-use platform. It covers student and teacher management, classes, attendance, examinations, results, fees, and notices.',
    challenges: [
      'Organizing multiple school administration modules in one dashboard',
      'Presenting attendance, fees, activities, and events in an actionable overview',
      'Maintaining a clear and responsive experience for administrators',
    ],
    future: 'Add parent and student portals, automated notifications, online payments, and detailed academic reports.',
    live: 'https://sms-client-green.vercel.app',
    github: 'https://github.com/Arifhossain0181',
  },
  {
    slug: 'ecospark-hub',
    name: 'EcoSpark Hub',
    image: 'ecospark-logo.svg',
    emoji: '🌱',
    label: 'Full Stack',
    desc: 'Sustainability platform with role-based dashboards, idea voting, nested comments, and Stripe-gated access.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    bg: 'linear-gradient(135deg,#13261d,#1f4a36)',
    longDesc:
      'EcoSpark Hub is a full-stack sustainability portal where users post ideas, vote, and discuss in nested threads. It includes role-based dashboards and Stripe integration for controlled access.',
    challenges: [
      'Designing reliable Stripe webhook flow for gated features',
      'Implementing nested comments with efficient query patterns',
      'Balancing flexible filtering and sorting with performance',
    ],
    future:
      'Add sustainability score analytics, mentor matching, and automated impact reports.',
    live: 'https://ecospark-client.vercel.app',
    github: 'https://github.com/Arifhossain0181/EcoSpark-Frontend',
  },
  {
    slug: 'medistore',
    name: 'Medistore',
    image: 'medistore-logo.png',
    emoji: '💊',
    label: 'E-Commerce',
    desc: 'Medical e-commerce system with role-based auth for Admin, Seller, and Customer plus order workflows.',
    stack: ['Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'REST API'],
    bg: 'linear-gradient(135deg,#12213a,#1c3762)',
    longDesc:
      'Medistore is a full-stack medical e-commerce application with secure role-based authentication, cart/order/review modules, and scalable backend APIs.',
    challenges: [
      'Designing clean modular architecture for multiple user roles',
      'Building transactional order handling with proper validation',
      'Keeping API responses consistent across frontend modules',
    ],
    future: 'Prescription verification flow, shipment tracking, and seller analytics dashboard.',
    live: 'https://medistore-frontend-nu.vercel.app',
    github: 'https://github.com/Arifhossain0181/medistore-frontend',
  },
  {
    slug: 'coffee-store-client',
    name: 'Coffee Store Client',
    image: 'coffee-gemini.png',
    
    emoji: '☕',
    label: 'Auth & Dashboard',
    desc: 'Coffee shop client app with authentication, protected routes, and order management UI.',
    stack: ['React', 'TypeScript', 'Firebase/Auth', 'REST APIs'],
    bg: 'linear-gradient(135deg,#3b2413,#6f3d19)',
    longDesc:
      'Coffee Store Client is a feature-rich frontend for managing a coffee shop, including user authentication, protected pages, and clean dashboards for listing and managing coffee items.',
    challenges: [
      'Implementing secure client-side auth flows with protected routes',
      'Designing reusable UI components for lists, forms, and modals',
      'Keeping state management simple while supporting multiple views',
    ],
    future: 'Add admin analytics, order history with filters, and loyalty features.',
    live: '#',
    github: 'https://github.com/Arifhossain0181/Coffee-store-client-auth',
  },
];
