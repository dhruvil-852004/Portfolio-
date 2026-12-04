export type ProjectCategory = 'all' | 'ecommerce' | 'hospitality' | 'saas';

export interface ProjectTimelineStep {
  week: string;
  phase: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  role: string;
  year: string;
  featured?: boolean;
  imagePath?: string;
  summary: string;
  overview: string;
  uxFocus: string;
  brandNote: string;
  deliverables: string[];
  tools: string[];
  timeline: ProjectTimelineStep[];
  accentHex: string;
  surfaceTint: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    focus: string;
  }[];
}

export const PROFILE = {
  name: 'Dhruvil Desai',
  role: 'Software Designer & Graphic Designer',
  shortRole: 'Software & Web Designer',
  location: 'Ramvatika Society, Velanja, Surat, India',
  city: 'Surat, India',
  email: 'dhruvildesai5893@gmail.com',
  phone: '+91 9106692503',
  rawPhone: '9106692503',
  linkedinUrl: 'https://www.linkedin.com/in/dhruvildesai',
  linkedinLabel: 'linkedin.com/in/dhruvildesai',
  portraitPath: '/assets/aistudio/9ae24a28-b53b-421f-a69d-32a5273001b2_ad48180e.png',
  resumePdfPath: '/assets/aistudio/Dhruvil_Desai_Resume_423a8ef0.pdf',
  summary:
    'Software and graphic designer with web design and front-end development experience. Skilled in Figma, Photoshop, and Illustrator for visual and UI design, and in JavaScript, React.js, Bootstrap, and Tailwind CSS for turning designs into responsive, user-friendly websites and web applications.',
  languages: ['Gujarati', 'Hindi', 'English'],
  interests: ['Learning new skills', 'Teamwork'],
};

export const HERO_METRICS = [
  {
    value: '08',
    label: 'Web & UI Case Studies',
    detail: 'Restro, FoodeGo, Neocart & more',
  },
  {
    value: '2+ Yrs',
    label: 'Design & Frontend Craft',
    detail: 'Lynx Softech, Grvit Infotech & Freelance',
  },
  {
    value: '4-Wk',
    label: 'Structured Sprint Cycle',
    detail: 'Wireframes to QA hand-off',
  },
  {
    value: '100%',
    label: 'Responsive Grid Accuracy',
    detail: 'Desktop, tablet & mobile',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'restro',
    title: 'Restro',
    category: 'hospitality',
    categoryLabel: 'Hospitality & Dining',
    role: 'Lead Web & UI Designer',
    year: '2025',
    featured: true,
    imagePath: '/src/assets/images/project_restro_1796291485999.jpg',
    summary:
      'Responsive restaurant discovery, seasonal menu showcase, and table reservation web experience.',
    overview:
      'Designed an inviting, visually structured restaurant web interface that balances editorial menu storytelling with frictionless table booking across desktop and mobile viewports.',
    uxFocus:
      'Streamlined reservation date/party selection and clear dietary menu filtering to reduce booking drop-off.',
    brandNote:
      'Paired warm culinary photography framing with disciplined editorial hierarchy and accessible contrast.',
    deliverables: [
      'Low-fidelity website wireframes',
      'High-fidelity desktop & mobile prototypes',
      'Complete UI design for menu, gallery, and booking flows',
      'Custom SVG icons, banners & typography style guide',
      'Developer-ready Figma hand-off files',
    ],
    tools: ['Figma', 'Adobe Photoshop', 'Illustrator', 'HTML5 / CSS3'],
    timeline: [
      { week: 'Week 1', phase: 'Discovery & Wireframes', detail: 'Menu taxonomy research and low-fidelity reservation flow wireframes.' },
      { week: 'Week 2', phase: 'High-Fidelity Design', detail: 'Visual art direction, typography system, and desktop + mobile screens.' },
      { week: 'Week 3', phase: 'UX Review & Refinement', detail: 'Usability feedback integration on table picker and mobile navigation.' },
      { week: 'Week 4', phase: 'Dev Hand-Off & QA', detail: 'Asset export (SVG/PNG) and cross-device responsive QA verification.' },
    ],
    accentHex: '#B45309',
    surfaceTint: '#FEF3C7',
  },
  {
    id: 'foodego',
    title: 'FoodeGo',
    category: 'hospitality',
    categoryLabel: 'Food Delivery Platform',
    role: 'Web & UI Designer',
    year: '2025',
    featured: false,
    imagePath: '/src/assets/images/project_foodego_1796291485898.jpg',
    summary:
      'Fast, mobile-first food ordering interface with hyperlocal vendor discovery and live order tracking.',
    overview:
      'Created a clean, high-clarity ordering interface designed to guide hungry users from neighborhood search to checkout in minimal taps.',
    uxFocus:
      'Persistent order summary drawer, clear delivery ETA indicators, and intuitive category carousels.',
    brandNote:
      'Vibrant appetite-forward focal accents anchored by crisp neutral cards for legible dish pricing.',
    deliverables: [
      'Low-fidelity ordering flow wireframes',
      'Desktop & mobile interactive prototypes',
      'Vendor storefront & cart UI system',
      'Icon set & promotional banner assets',
      'Exported Figma & CSS spacing tokens',
    ],
    tools: ['Figma', 'Adobe XD', 'Photoshop', 'Tailwind CSS'],
    timeline: [
      { week: 'Week 1', phase: 'Requirement & Flows', detail: 'Mapped customer checkout journey and restaurant listing architecture.' },
      { week: 'Week 2', phase: 'UI System Creation', detail: 'Built reusable dish cards, rating rows, and checkout drawers.' },
      { week: 'Week 3', phase: 'Revisions & Testing', detail: 'Refined mobile thumb-zone navigation and filter interactions.' },
      { week: 'Week 4', phase: 'Hand-Off & QA', detail: 'Prepared developer specs and verified responsive breakpoints.' },
    ],
    accentHex: '#DC2626',
    surfaceTint: '#FEE2E2',
  },
  {
    id: 'neocart',
    title: 'Neocart',
    category: 'ecommerce',
    categoryLabel: 'Multi-Category Commerce',
    role: 'Web & UI Designer',
    year: '2025',
    featured: false,
    imagePath: '/src/assets/images/project_neocart_1796291486909.jpg',
    summary:
      'Modern multi-vendor e-commerce storefront featuring structured catalog filtering and quick-add cart UX.',
    overview:
      'Architected a scalable retail storefront layout built to showcase diverse product lines without visual clutter, prioritizing scannable specs and fast checkout.',
    uxFocus:
      'Faceted sidebar filtering, instant variant swatches, and zero-friction slide-over cart confirmation.',
    brandNote:
      'Clean architectural grid lines with disciplined whitespace so product imagery leads the page.',
    deliverables: [
      'Storefront & product detail wireframes',
      'High-fidelity desktop & mobile UI',
      'Component library: buttons, filters, sliders & forms',
      'Typography, color & spacing style guide',
      'Figma & PSD asset deliverables',
    ],
    tools: ['Figma', 'Photoshop', 'Illustrator', 'Bootstrap'],
    timeline: [
      { week: 'Week 1', phase: 'Catalog Architecture', detail: 'Defined navigation hierarchy and low-fidelity storefront wireframes.' },
      { week: 'Week 2', phase: 'High-Fidelity Screens', detail: 'Designed homepage, PLP, PDP, and checkout modal views.' },
      { week: 'Week 3', phase: 'Client Revisions', detail: 'Iterated on promotional hero layouts and mobile filter drawers.' },
      { week: 'Week 4', phase: 'Implementation QA', detail: 'Reviewed front-end build for pixel accuracy and responsiveness.' },
    ],
    accentHex: '#2563EB',
    surfaceTint: '#DBEAFE',
  },
  {
    id: 'fashionhub-sass',
    title: 'Fashionhub Sass',
    category: 'saas',
    categoryLabel: 'Apparel & SaaS Platform',
    role: 'UI/UX & Web Designer',
    year: '2025',
    featured: true,
    imagePath: '/src/assets/images/project_fashionhub_1796291486857.jpg',
    summary:
      'Editorial apparel SaaS storefront builder combining lookbook merchandising with modular theme controls.',
    overview:
      'Designed an adaptable fashion SaaS platform that empowers boutique apparel brands to launch high-fashion lookbooks, manage seasonal drops, and customize storefront layouts.',
    uxFocus:
      'Split-screen editorial merchandising paired with intuitive size/color matrix controls and live layout previews.',
    brandNote:
      'High-contrast monochrome editorial styling balanced with crisp geometric controls.',
    deliverables: [
      'SaaS dashboard & storefront wireframes',
      'High-fidelity lookbook & theme editor prototypes',
      'Editorial banner & illustration asset suite',
      'Component tokens & responsive breakpoints',
      'Developer collaboration & design QA',
    ],
    tools: ['Figma', 'Illustrator', 'Photoshop', 'React.js'],
    timeline: [
      { week: 'Week 1', phase: 'SaaS Flow Mapping', detail: 'Studied merchant onboarding and storefront customizer needs.' },
      { week: 'Week 2', phase: 'Editorial UI Craft', detail: 'Created lookbook grid templates and merchant configuration UI.' },
      { week: 'Week 3', phase: 'Usability Testing', detail: 'Tested variant switching and responsive preview modes.' },
      { week: 'Week 4', phase: 'React Hand-Off', detail: 'Delivered Figma components and audited coded layouts.' },
    ],
    accentHex: '#18181B',
    surfaceTint: '#F4F4F5',
  },
  {
    id: 'oneshop',
    title: 'Oneshop',
    category: 'ecommerce',
    categoryLabel: 'Omnichannel Retail',
    role: 'Web Designer',
    year: '2024',
    imagePath: '/src/assets/images/project_oneshop_1796291487483.jpg',
    summary:
      'Unified retail marketplace interface crafted for clear brand identity, mega-menu discovery, and mobile shopping.',
    overview:
      'Built a cohesive visual system for an omnichannel retail brand, unifying promotional hero campaigns with predictable department navigation.',
    uxFocus:
      'Simplified mega-menu hierarchy and consistent card pricing alignment across desktop and mobile screens.',
    brandNote:
      'Cohesive color hierarchy and crisp typographic contrast across every customer touchpoint.',
    deliverables: [
      'Low-fidelity layout wireframes',
      'Responsive desktop & mobile prototypes',
      'Promotional banners & category icon pack',
      'Design system documentation',
      'Exported SVG/PNG production assets',
    ],
    tools: ['Figma', 'Photoshop', 'HTML5 / CSS3', 'jQuery'],
    timeline: [
      { week: 'Week 1', phase: 'Brand & Goal Audit', detail: 'Analyzed target shoppers and structured core retail pages.' },
      { week: 'Week 2', phase: 'Prototype Design', detail: 'Designed full storefront UI and promotional campaign blocks.' },
      { week: 'Week 3', phase: 'Design Polish', detail: 'Refined mobile card spacing and checkout form ergonomics.' },
      { week: 'Week 4', phase: 'Developer QA', detail: 'Supported front-end translation and device QA checks.' },
    ],
    accentHex: '#0F766E',
    surfaceTint: '#CCFBF1',
  },
  {
    id: 'glossary-go',
    title: 'Glossary Go',
    category: 'saas',
    categoryLabel: 'Digital Knowledge SaaS',
    role: 'Web & UI Designer',
    year: '2024',
    summary:
      'Structured reference and terminology web platform engineered for effortless reading and rapid term lookup.',
    overview:
      'Designed an editorial-grade knowledge interface focused on typographic legibility, instant alphabetical jump navigation, and distraction-free reading.',
    uxFocus:
      'Keyboard-friendly search bar, clean cross-reference cards, and calm reading measure (65ch).',
    brandNote:
      'Academic clarity meets crisp modern web typography for prolonged study sessions.',
    deliverables: [
      'Information architecture & wireframes',
      'High-fidelity desktop & mobile UI screens',
      'Typography & reading hierarchy style guide',
      'Custom UI icons & empty-state illustrations',
      'Figma hand-off specifications',
    ],
    tools: ['Figma', 'Illustrator', 'Tailwind CSS', 'JavaScript'],
    timeline: [
      { week: 'Week 1', phase: 'IA & Wireframing', detail: 'Structured category index, search results, and term detail views.' },
      { week: 'Week 2', phase: 'Typographic Design', detail: 'Crafted calm editorial surfaces and interactive index rails.' },
      { week: 'Week 3', phase: 'Feedback & Tweaks', detail: 'Optimized mobile drawer navigation and contrast ratios.' },
      { week: 'Week 4', phase: 'Final QA & Export', detail: 'Delivered clean SVG icon sprite and layout specs.' },
    ],
    accentHex: '#4338CA',
    surfaceTint: '#E0E7FF',
  },
  {
    id: 'storemart',
    title: 'Storemart',
    category: 'ecommerce',
    categoryLabel: 'Grocery & Essentials',
    role: 'Web Designer',
    year: '2024',
    summary:
      'Daily essentials and grocery web storefront designed for rapid repeat baskets and clear aisle browsing.',
    overview:
      'Crafted an approachable, fast-scanning grocery interface where shoppers can compare pack sizes, schedule delivery windows, and build weekly baskets effortlessly.',
    uxFocus:
      'One-tap quantity steppers, delivery slot selector, and high-visibility aisle categories.',
    brandNote:
      'Fresh, clean merchandising grid balancing high SKU density with generous breathing room.',
    deliverables: [
      'Storefront & aisle wireframes',
      'Desktop & mobile high-fidelity prototypes',
      'Product card, stepper & basket UI kit',
      'Promotional hero banners & icons',
      'Production-ready Figma files',
    ],
    tools: ['Figma', 'Photoshop', 'WordPress', 'Bootstrap'],
    timeline: [
      { week: 'Week 1', phase: 'Shopper Research', detail: 'Mapped repeat-purchase shortcuts and aisle hierarchy.' },
      { week: 'Week 2', phase: 'High-Fidelity UI', detail: 'Designed product grid, quick-add controls, and basket drawer.' },
      { week: 'Week 3', phase: 'Revisions', detail: 'Streamlined mobile checkout steps from user feedback.' },
      { week: 'Week 4', phase: 'Hand-Off & QA', detail: 'Verified responsive grid consistency across devices.' },
    ],
    accentHex: '#15803D',
    surfaceTint: '#DCFCE7',
  },
  {
    id: 'bookingdo',
    title: 'BookingDo',
    category: 'saas',
    categoryLabel: 'Scheduling & Booking SaaS',
    role: 'Web & UI Designer',
    year: '2024',
    featured: false,
    imagePath: '/src/assets/images/project_bookingdo_1796291487673.jpg',
    summary:
      'Versatile appointment, service, and venue reservation interface with live availability calendars.',
    overview:
      'Designed an end-to-end booking engine interface uniting service discovery, date-range availability selection, and instant confirmation summaries.',
    uxFocus:
      'Clarity-first calendar slot picker, transparent pricing breakdown, and multi-step booking progress.',
    brandNote:
      'Trustworthy, calm SaaS aesthetic built with crisp tabular numerals and structured form states.',
    deliverables: [
      'Multi-step booking flow wireframes',
      'Interactive desktop & mobile prototypes',
      'Calendar, time-slot & form component library',
      'Style guide & state specifications',
      'Developer hand-off package',
    ],
    tools: ['Figma', 'Adobe XD', 'Illustrator', 'Laravel / Blade'],
    timeline: [
      { week: 'Week 1', phase: 'Booking Flow UX', detail: 'Outlined calendar logic, slot states, and confirmation steps.' },
      { week: 'Week 2', phase: 'Visual Design', detail: 'Built desktop & mobile booking screens with clear states.' },
      { week: 'Week 3', phase: 'Usability QA', detail: 'Refined error states, timezone labels, and mobile date picker.' },
      { week: 'Week 4', phase: 'Dev Collaboration', detail: 'Partnered with developers through final visual QA.' },
    ],
    accentHex: '#0284C7',
    surfaceTint: '#E0F2FE',
  },
];

export const PROCESS_PHASES = [
  {
    week: 'Week 01',
    title: 'Requirement Gathering & Wireframes',
    summary:
      'Align on business goals, study target audience behavior, and map core user journeys in low-fidelity structural wireframes.',
    outputs: ['User flow diagrams', 'Information architecture', 'Low-fidelity desktop & mobile wireframes'],
    tools: 'Figma · Pen & Grid Studies',
  },
  {
    week: 'Week 02',
    title: 'High-Fidelity Visual & UI Design',
    summary:
      'Establish brand-consistent typography, color hierarchy, custom icons, and responsive high-fidelity prototypes across viewports.',
    outputs: ['High-fidelity desktop & mobile screens', 'Style guide (type, color, spacing)', 'Custom UI elements & banners'],
    tools: 'Figma · Photoshop · Illustrator',
  },
  {
    week: 'Week 03',
    title: 'UX Walkthrough & Design Revisions',
    summary:
      'Conduct usability reviews, refine micro-interactions and navigation clarity, and polish responsive edge cases before code lock.',
    outputs: ['Interactive clickable prototypes', 'Usability & contrast audit', 'Finalized component states'],
    tools: 'Figma Prototyping · User Feedback',
  },
  {
    week: 'Week 04',
    title: 'Code Translation & Visual QA',
    summary:
      'Export optimized SVG/PNG assets, translate interfaces into clean React & Tailwind code or hand off specs, and run cross-device QA.',
    outputs: ['SVG/PNG & Figma dev specs', 'Responsive React / Tailwind implementation', 'Cross-browser design QA sign-off'],
    tools: 'React.js · Tailwind CSS · JavaScript',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Designer',
    company: 'Lynx Softech',
    location: 'Althan, Surat',
    period: 'Feb 2026 – Present',
    current: true,
    highlights: [
      'Design and build intuitive, responsive, high-performance user interfaces for web applications.',
      'Bridge design and development, translating complex requirements into clean, scalable code.',
      'Apply UI/UX principles and modern front-end frameworks to create engaging digital experiences.',
      'Collaborate across functions to take requirements through to finished interfaces.',
    ],
  },
  {
    role: 'Graphic Designer (Freelance)',
    company: 'Self-Employed',
    location: 'Surat, India',
    period: 'Freelance · 1.6 Months',
    highlights: [
      'Designed brand identities, logos, social media creatives, and promotional graphics for independent clients.',
      'Crafted high-impact digital and print visual assets using Adobe Photoshop, Illustrator, and CorelDRAW.',
      'Managed end-to-end client briefs from initial concept exploration through final production-ready exports.',
      'Aligned typography, color hierarchy, and visual storytelling with each client’s brand voice.',
    ],
  },
  {
    role: 'Web Designer',
    company: 'Grvit Infotech',
    location: 'Surat, India',
    period: 'Feb 2024 – Sep 2025',
    highlights: [
      'Designed visually appealing, user-friendly, and responsive website layouts.',
      'Studied project goals and target audience needs to shape effective web interfaces.',
      'Kept designs consistent with brand identity across all web pages.',
      'Improved layouts with a focus on user experience and business objectives.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.C.A. (Bachelor of Computer Applications)',
    institution: 'Bhagwan Mahavir University',
    location: 'Surat, India',
    period: '2021 – 2024',
  },
  {
    degree: 'Master in Frontend Development',
    institution: 'Red and White Multimedia Education',
    location: 'Surat, India',
    period: '2021 – 2023',
  },
  {
    degree: '12th Commerce',
    institution: 'Omkar School',
    location: 'Rajkot, India',
    period: '2020 – 2021',
  },
];

export const CERTIFICATES = [
  {
    title: 'Master in Frontend Development',
    issuer: 'Red and White Multimedia Education, Surat',
  },
  {
    title: 'Personality Development',
    issuer: 'Red and White Multimedia Education, Surat',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Graphic & UI Design',
    subtitle: 'Visual systems, wireframes, brand identity & interactive prototypes',
    items: [
      { name: 'Figma', focus: 'Design systems, auto-layout & interactive prototyping' },
      { name: 'Adobe Photoshop', focus: 'Editorial photo retouching, banners & web visuals' },
      { name: 'Adobe Illustrator', focus: 'Vector brand marks, custom icons & illustrations' },
      { name: 'CorelDRAW', focus: 'Print-ready layouts & vector graphic compositions' },
      { name: 'Adobe XD & Canva', focus: 'Rapid wireframing & social marketing collateral' },
    ],
  },
  {
    index: '02',
    title: 'Front-End Engineering',
    subtitle: 'Translating high-fidelity Figma screens into responsive production UI',
    items: [
      { name: 'React.js', focus: 'Modular component architecture & interactive UI state' },
      { name: 'Tailwind CSS', focus: 'Utility-first responsive grids & design tokens' },
      { name: 'JavaScript (ES6+)', focus: 'DOM interactivity, client logic & smooth UX flows' },
      { name: 'HTML5 & CSS3', focus: 'Semantic markup, Flexbox/Grid & accessibility' },
      { name: 'Bootstrap & jQuery', focus: 'Rapid responsive scaffolding & legacy UI support' },
    ],
  },
  {
    index: '03',
    title: 'Back-End & CMS Integration',
    subtitle: 'Collaborating seamlessly with full-stack teams & content platforms',
    items: [
      { name: 'WordPress', focus: 'Custom business themes & responsive CMS layouts' },
      { name: 'Laravel', focus: 'Blade template styling & MVC front-end hand-off' },
      { name: 'ASP.NET', focus: 'Enterprise web interface integration & styling' },
      { name: 'C Language', focus: 'Foundational programming logic & data structures' },
      { name: 'Digital Marketing', focus: 'Conversion-focused landing pages & campaign visuals' },
    ],
  },
];
