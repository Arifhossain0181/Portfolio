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
    name: 'Bazaari',
    image: 'bazarri.png',
    emoji: '🛍️',
    label: 'Multi-Vendor E-Commerce',
    desc: 'Multi-vendor e-commerce platform with Buyer, Seller, Admin, and Delivery dashboards, RBAC, Stripe payments, and AI visual product search.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Stripe'],
    bg: 'linear-gradient(135deg,#13261d,#2f6847)',
    longDesc:
      'Developed a multi-vendor e-commerce platform with dedicated Buyer, Seller, Admin, and Delivery dashboards, implementing role-based access control (RBAC) and secure JWT authentication. Covers product management, cart, checkout, Stripe payment integration, order tracking, seller approval, and AI-powered visual product search.',
    challenges: [
      'Implementing role-based access control (RBAC) and secure JWT authentication across Buyer, Seller, Admin, and Delivery dashboards',
      'Building core e-commerce workflows including product management, shopping cart, checkout, Stripe payment integration, order tracking, and seller approval',
      'Integrating AI-powered visual product search enabling users to upload product images and find visually similar catalog items',
    ],
    future: 'Add real-time delivery tracking updates, vendor analytics dashboards, and personalized product recommendations.',
    live: 'https://bazarri.vercel.app',
    github: 'https://github.com/Arifhossain0181',
  },
  {
    slug: 'sms-client-green',
    name: 'School Management System',
    image: 'school-management-system.png',
    emoji: '🏫',
    label: 'Role-Based Platform',
    desc: 'Role-based ERP-style school platform with dedicated dashboards for 8 user roles across academic and administrative modules.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Zustand'],
    bg: 'linear-gradient(135deg,#102b2b,#1d665e)',
    longDesc:
      'Developed a role-based ERP-style platform with dedicated dashboards for 8 user roles including administrators, teachers, students, parents, and school staff. Covers student management, admissions, attendance, homework, examinations, results, timetables, and fee management.',
    challenges: [
      'Architecting role-based ERP dashboards and permissions for 8 distinct user roles across a unified interface',
      'Implementing academic and administrative modules covering admissions, attendance, homework, exams, results, timetables, and fee management',
      'Integrating REST APIs, real-time notifications, and AI-powered homework evaluation workflows',
    ],
    future: 'Expand AI-powered homework automation to evaluate student submissions, assign marks, and assist teachers with grading.',
    live: 'https://sms-client-green.vercel.app',
    github: 'https://github.com/Arifhossain0181',
  },
  {
    slug: 'medistore',
    name: 'Medi-store',
    image: 'medistore-logo.png',
    emoji: '💊',
    label: 'Medical E-Commerce',
    desc: 'Full-stack medical e-commerce platform with Admin, Seller, and Customer dashboards, Prisma/PostgreSQL schema, and RESTful APIs.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'JWT Auth', 'REST APIs'],
    bg: 'linear-gradient(135deg,#12213a,#1c3762)',
    longDesc:
      'Built a role-based full-stack medical e-commerce platform (Admin, Seller, Customer) with dedicated dashboards for medicines, orders, and categories. Designed the PostgreSQL schema with Prisma ORM alongside cart, checkout, order history, and review workflows.',
    challenges: [
      'Building role-based Admin, Seller, and Customer dashboards for medicines, orders, and categories',
      'Designing a relational PostgreSQL schema with Prisma ORM for cart, checkout, order history, and review workflows',
      'Developing RESTful APIs with full authentication and authorization paired with a responsive modular frontend',
    ],
    future: 'Prescription verification flow, shipment tracking, and seller analytics dashboard.',
    live: 'https://medistore-frontend-nu.vercel.app',
    github: 'https://github.com/Arifhossain0181/medistore-frontend',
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
