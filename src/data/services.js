export const COMPANY_INFO = {
  name: 'Allana Web',
  domain: 'allanaweb.site',
  ceo: 'Zaheer Hussain',
  address: 'Office no 18, 4th floor, Mai Tower, Al Nada 1, Dubai, UAE',
  phoneDisplay: '+971 55 457 3600',
  phoneHref: 'tel:+971554573600',
  whatsappNumber: '971554573600',
  whatsappHref: 'https://wa.me/971554573600',
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=Mai+Tower+Al+Nahda+1+Dubai+UAE',
};

// Studio and location photography used across Home and About pages
export const SITE_IMAGES = {
  dubaiSkyline: {
    src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80',
    alt: 'Dubai business district skyline where Allana Web serves regional companies',
  },
  officeWorkspace: {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
    alt: 'Bright modern software and strategy studio workspace',
  },
  teamSession: {
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80',
    alt: 'Engineers and analysts reviewing project architecture together',
  },
};

export const SERVICES = [
  {
    slug: 'software-development',
    title: 'Software Development',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Structured application code displayed on an engineering monitor',
    shortSummary:
      'Custom internal systems, client portals, and operational tools built around how your business actually runs.',
    description:
      'Off-the-shelf software forces your staff to work around rigid screens and missing fields. We design and build custom desktop, cloud, and mobile software tailored to your workflows, accounting rules, and approval chains in the UAE.',
    clientReceives: [
      'Technical architecture document and database schema before coding begins',
      'Full source code ownership stored in your private repository',
      'Role-based staff permissions, audit logs, and automated backups',
      'Bilingual English and Arabic interface support where required',
      'Deployment on your preferred cloud provider with handover training',
    ],
    typicalProject: {
      title: 'Multi-branch inventory and dispatch system',
      problem:
        'A trading company in Dubai tracked stock across three warehouses using separate spreadsheets, leading to delayed dispatches and manual invoicing errors.',
      solution:
        'We built a browser-based operations platform connecting warehouse stock levels, driver delivery manifests, and VAT-compliant invoice generation in one place.',
      timeline: '8 to 12 weeks',
    },
    relatedSlugs: ['web-development', 'data-analysis'],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Laptop displaying modern responsive web application code on a bright desk',
    shortSummary:
      'Fast, accessible company websites, booking platforms, and e-commerce storefronts engineered for clarity and speed.',
    description:
      'Your website is often the first verification check a Gulf client or partner runs before calling you. We build responsive websites and web applications from clean code—avoiding bloated page builders that load slowly on mobile networks.',
    clientReceives: [
      'Custom responsive design built for mobile, tablet, and desktop screens',
      'Search-ready semantic markup, clean URLs, and fast asset delivery',
      'Direct WhatsApp, phone, and inquiry routing connected to your sales team',
      'Content editing setup so your staff can update pages without developer help',
      'SSL configuration, domain setup, and post-launch technical support',
    ],
    typicalProject: {
      title: 'Corporate portal and service booking site',
      problem:
        'A facilities management firm in Sharjah had an outdated site that failed on mobile browsers and buried its contact details.',
      solution:
        'We rebuilt the site with clear service breakdowns, instant quote request routing, and fast load times over 4G connections.',
      timeline: '3 to 6 weeks',
    },
    relatedSlugs: ['software-development', 'social-media-marketing'],
  },
  {
    slug: 'ai-development',
    title: 'AI Development',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Precision computing architecture representing applied machine learning systems',
    shortSummary:
      'Practical document processing, internal knowledge assistants, and workflow automation grounded in your own business data.',
    description:
      'We build focused AI tools that remove repetitive manual tasks—such as answering routine customer questions on WhatsApp, extracting line items from supplier PDFs, or searching thousands of internal policy documents accurately.',
    clientReceives: [
      'Feasibility assessment using a sample of your real documents or logs',
      'Retrieval-grounded assistant trained strictly on your approved company data',
      'Human-in-the-loop review controls so staff verify critical outputs',
      'API integration with your existing CRM, website, or WhatsApp Business account',
      'Clear usage cost controls and data privacy boundaries',
    ],
    typicalProject: {
      title: 'Bilingual customer inquiry assistant and PDF extractor',
      problem:
        'A logistics office spent hours each day answering repetitive shipment status questions and re-typing packing list PDFs into their internal tracker.',
      solution:
        'We built an automated document parser with staff verification and a WhatsApp assistant connected directly to their tracking database.',
      timeline: '4 to 8 weeks',
    },
    relatedSlugs: ['software-development', 'data-analysis'],
  },
  {
    slug: 'data-analysis',
    title: 'Data Analysis',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Executive analytics charts and operational KPI metrics on a display',
    shortSummary:
      'Clean reporting pipelines and interactive dashboards that turn scattered spreadsheets and POS exports into daily decisions.',
    description:
      'Most companies already sit on the numbers they need—split across ERP exports, bank statements, ad accounts, and Excel files. We clean, join, and model your operational data into clear dashboards that answer specific commercial questions.',
    clientReceives: [
      'Data audit identifying duplicate records, missing fields, and reconciliation gaps',
      'Automated data cleaning pipeline that refreshes without manual copy-pasting',
      'Executive dashboard tracking revenue, margins, customer retention, and stock turn',
      'Scheduled weekly or monthly summary exports for management review',
      'Documentation explaining every metric definition so numbers stay consistent',
    ],
    typicalProject: {
      title: 'Multi-outlet margin and inventory turnover dashboard',
      problem:
        'A retail operator with four locations could not see which product lines were tying up cash until weeks after month-end closing.',
      solution:
        'We unified daily POS exports and supplier cost sheets into a single live view highlighting slow-moving stock and branch-level margins.',
      timeline: '3 to 5 weeks',
    },
    relatedSlugs: ['ai-development', 'software-development'],
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Digital campaign performance metrics and marketing strategy workspace',
    shortSummary:
      'Structured content calendars, paid campaign management, and clear monthly reporting for Instagram, LinkedIn, and TikTok.',
    description:
      'Posting without a commercial goal wastes budget. We plan, produce, and manage social media channels for Dubai businesses—combining disciplined organic publishing with targeted paid campaigns aimed at qualified inquiries rather than empty impressions.',
    clientReceives: [
      'Monthly content calendar aligned with UAE seasonal and business cycles',
      'Copywriting and visual production in English and Arabic',
      'Paid ad setup and audience targeting on Meta, LinkedIn, and TikTok',
      'Direct ad-to-WhatsApp lead routing for faster sales follow-up',
      'Plain-language monthly report showing spend, reach, and actual inquiries',
    ],
    typicalProject: {
      title: 'B2B LinkedIn and Instagram lead campaign',
      problem:
        'A commercial fit-out contractor relied entirely on word-of-mouth referrals and had no consistent presence when prospective clients searched online.',
      solution:
        'We established a bi-weekly project showcase schedule on LinkedIn and Instagram paired with targeted local lead ads directed to their sales desk.',
      timeline: 'Ongoing monthly retainer',
    },
    relatedSlugs: ['web-development', 'data-analysis'],
  },
];

export function getServiceBySlug(slug) {
  return SERVICES.find((service) => service.slug === slug) || null;
}