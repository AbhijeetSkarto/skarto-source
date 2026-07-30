import { Service, CaseStudy, Consultant } from "./types";

export const SERVICES: Service[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "Performance & Brand Growth",
    shortDescription: "Data-driven digital marketing strategies that drive measurable growth — from SEO and paid ads to email and conversion optimization.",
    longDescription: "We build full-funnel digital marketing systems that deliver real ROI. From organic search dominance and paid acquisition efficiency to email nurture sequences and conversion rate optimization, we help startups build a predictable, scalable demand generation engine that compounds over time.",
    iconName: "Sparkles",
    frameworkName: "SKARTO Digital Growth Engine",
    frameworkSummary: "A channel-agnostic methodology that identifies the highest-ROI digital channels for your startup and builds a repeatable acquisition system.",
    frameworkSteps: [
      "Digital Audit & Channel Strategy: Identifying your highest-opportunity channels.",
      "Campaign Architecture: Designing creative and messaging that converts.",
      "Execution & Optimization: Building and refining campaigns for maximum ROI.",
      "Scale & Systematize: Turning winning campaigns into repeatable growth loops."
    ],
    capabilities: [
      "Search Engine Optimization (SEO)",
      "Paid Advertising (Google, Meta, LinkedIn)",
      "Email Marketing & Automation",
      "Conversion Rate Optimization",
      "Web & Marketing Analytics",
      "Content Marketing Strategy"
    ],
    pricing: [
      {
        name: "Essential",
        price: "₹9,999",
        period: "month",
        desc: "For startups building their digital presence",
        features: [
          "SEO audit & keyword strategy",
          "1 ad campaign setup & management",
          "Monthly performance dashboard",
          "Email support (48hr response)"
        ]
      },
      {
        name: "Growth",
        price: "₹24,999",
        period: "month",
        desc: "For startups ready to scale acquisition",
        features: [
          "Everything in Essential",
          "Multi-channel campaign management",
          "Content strategy & creation",
          "Bi-weekly strategy calls",
          "Dedicated account manager",
          "Paid ad creative & optimization"
        ],
        popular: true
      },
      {
        name: "Accelerator",
        price: "₹49,999",
        period: "month",
        desc: "For startups wanting a full growth partnership",
        features: [
          "Everything in Growth",
          "Full-funnel campaign management",
          "Weekly strategy & review calls",
          "On-demand creative production",
          "Conversion rate optimization program",
          "Priority support & rapid response"
        ]
      }
    ]
  },
  {
    id: "marketing",
    title: "Marketing",
    subtitle: "Brand Strategy & Positioning",
    shortDescription: "Strategic marketing that builds brand equity, defines positioning, and drives demand across every customer touchpoint.",
    longDescription: "Marketing isn't just campaigns — it's how the world sees your company. We help startups define their brand strategy, craft messaging that resonates, build creative that stands out, and execute demand generation programs that fill the pipeline and build long-term brand value.",
    iconName: "TrendingUp",
    frameworkName: "SKARTO Brand Acceleration Framework",
    frameworkSummary: "A structured approach to building brand authority and generating demand for early-stage and growth-stage startups.",
    frameworkSteps: [
      "Brand Audit & Market Research: Understanding your position and audience.",
      "Positioning & Messaging Architecture: Defining your voice and value proposition.",
      "Creative & Content Development: Building assets that communicate your brand.",
      "Demand Generation Programs: Executing integrated campaigns that drive pipeline."
    ],
    capabilities: [
      "Brand Strategy & Positioning",
      "Messaging & Narrative Design",
      "Creative Direction & Production",
      "Demand Generation Strategy",
      "Market Research & Insights",
      "Marketing Strategy & Planning"
    ],
    pricing: [
      {
        name: "Essential",
        price: "₹9,999",
        period: "month",
        desc: "For startups defining their brand foundation",
        features: [
          "Brand audit & competitive analysis",
          "Positioning workshop & messaging framework",
          "Brand voice guidelines document",
          "Email support (48hr response)"
        ]
      },
      {
        name: "Growth",
        price: "₹24,999",
        period: "month",
        desc: "For startups scaling their brand presence",
        features: [
          "Everything in Essential",
          "Full brand strategy & visual identity",
          "Creative direction & campaign concepts",
          "Demand generation program design",
          "Bi-weekly strategy calls",
          "Dedicated account manager"
        ],
        popular: true
      },
      {
        name: "Accelerator",
        price: "₹49,999",
        period: "month",
        desc: "For startups wanting a complete marketing partnership",
        features: [
          "Everything in Growth",
          "End-to-end campaign execution",
          "Weekly strategy & creative reviews",
          "Market research & consumer insights",
          "Content studio access & production",
          "Priority support & rapid response"
        ]
      }
    ]
  },
  {
    id: "business-consultancy",
    title: "Business Consultancy",
    subtitle: "Startup Strategy & Operations",
    shortDescription: "End-to-end business strategy for early-stage and growth-stage startups — from market validation to operational scale.",
    longDescription: "We work shoulder-to-shoulder with founders to design lean, execution-ready business blueprints. From entity structuring and unit economics to operational workflows, we help startups move from idea to revenue without the overhead that kills young companies.",
    iconName: "Briefcase",
    frameworkName: "SKARTO Lean Alignment Framework",
    frameworkSummary: "A founder-first methodology that strips away complexity and focuses resources on highest-impact growth levers.",
    frameworkSteps: [
      "Market & Product Validation: Stress-testing assumptions before capital allocation.",
      "Unit Economics Deep-Dive: Mapping LTV, CAC, and payback periods with precision.",
      "Operational Playbook: Designing workflows that scale without friction."
    ],
    capabilities: [
      "Startup Business Blueprint Design",
      "Unit Economics & Financial Modeling",
      "Market Validation & Product-Market Fit",
      "Operational Workflow Optimization"
    ],
    pricing: [
      {
        name: "Essential",
        price: "₹9,999",
        period: "month",
        desc: "For early-stage startups needing strategic foundation",
        features: [
          "Business strategy audit & gap analysis",
          "Market validation & PMF assessment",
          "Unit economics deep-dive",
          "Email support (48hr response)"
        ]
      },
      {
        name: "Growth",
        price: "₹24,999",
        period: "month",
        desc: "For startups ready to operationalize strategy",
        features: [
          "Everything in Essential",
          "Full business blueprint & roadmap",
          "Financial modeling & projections",
          "Operational workflow design",
          "Bi-weekly strategy calls",
          "Dedicated account manager"
        ],
        popular: true
      },
      {
        name: "Accelerator",
        price: "₹49,999",
        period: "month",
        desc: "For founders wanting a dedicated strategic partner",
        features: [
          "Everything in Growth",
          "Full operational redesign & implementation",
          "Weekly strategy & execution sessions",
          "Board preparation & governance advisory",
          "On-demand strategic support",
          "Priority response & rapid turnaround"
        ]
      }
    ]
  },
  {
    id: "sales",
    title: "Sales",
    subtitle: "Revenue Acceleration & Sales Process",
    shortDescription: "Sales strategy, process design, and execution support that helps startups build repeatable revenue engines.",
    longDescription: "We help startups design and implement sales processes that scale. From CRM architecture and pipeline management to sales training and deal strategy, we equip founding teams with the systems and skills to close revenue predictably and build a sales motion that grows with the company.",
    iconName: "Rocket",
    frameworkName: "SKARTO Revenue Acceleration Protocol",
    frameworkSummary: "A repeatable sales methodology designed for startups that turns founder-led sales into a scalable revenue machine.",
    frameworkSteps: [
      "Sales Process Audit: Identifying bottlenecks and opportunities in your current sales motion.",
      "CRM & Pipeline Design: Building systems that track and move deals forward.",
      "Sales Playbook & Training: Equipping your team with scripts and closing techniques.",
      "Pipeline Management & Forecasting: Building visibility into revenue and predictable growth."
    ],
    capabilities: [
      "Sales Process Design & Optimization",
      "CRM Setup & Pipeline Management",
      "Sales Training & Playbook Development",
      "Deal Strategy & Closing Support",
      "Revenue Forecasting & Analytics",
      "Sales Team Building & Hiring"
    ],
    pricing: [
      {
        name: "Essential",
        price: "₹9,999",
        period: "month",
        desc: "For startups building their sales foundation",
        features: [
          "Sales process audit & opportunity analysis",
          "CRM setup & pipeline configuration",
          "Weekly pipeline review calls",
          "Email support (48hr response)"
        ]
      },
      {
        name: "Growth",
        price: "₹24,999",
        period: "month",
        desc: "For startups scaling their revenue engine",
        features: [
          "Everything in Essential",
          "Sales playbook & script development",
          "Team training & onboarding program",
          "Deal strategy & closing support",
          "Bi-weekly strategy calls",
          "Dedicated account manager"
        ],
        popular: true
      },
      {
        name: "Accelerator",
        price: "₹49,999",
        period: "month",
        desc: "For startups wanting a full sales partnership",
        features: [
          "Everything in Growth",
          "Embedded sales process management",
          "Weekly coaching & deal reviews",
          "Revenue forecasting & analytics dashboards",
          "Sales hiring & team building support",
          "Priority support & rapid response"
        ]
      }
    ]
  },
  {
    id: "business-coaching",
    title: "Business Coaching",
    subtitle: "Leadership & Strategic Execution",
    shortDescription: "One-on-one coaching for founders and business leaders to sharpen decision-making and scale with clarity.",
    longDescription: "Building a business is as much about the leader as it is about the product. We provide executive coaching that helps founders make better decisions faster, build aligned teams, develop emotional resilience, and create systems that allow them to scale without burning out.",
    iconName: "GraduationCap",
    frameworkName: "SKARTO Leadership Resilience Framework",
    frameworkSummary: "A coaching architecture designed to sharpen founder decision-making, build team alignment, and develop sustainable leadership practices.",
    frameworkSteps: [
      "Leadership Assessment: Identifying blind spots, strengths, and growth areas.",
      "Strategic Decision Frameworks: Tools for high-stakes choices under uncertainty.",
      "Team Alignment & Culture Building: Designing systems for hiring, retention, and performance.",
      "Personal Effectiveness & Resilience: Sustainable practices for long-term founder success."
    ],
    capabilities: [
      "Executive & Leadership Coaching",
      "Strategic Decision-Making Frameworks",
      "Team Building & Culture Design",
      "Board Preparation & Governance",
      "Personal Effectiveness & Time Management",
      "Conflict Resolution & Communication"
    ],
    pricing: [
      {
        name: "Essential",
        price: "₹9,999",
        period: "month",
        desc: "For founders building leadership foundations",
        features: [
          "Leadership assessment & 360 feedback",
          "Strategic decision-making frameworks",
          "2 one-on-one coaching sessions/month",
          "Email support (48hr response)"
        ]
      },
      {
        name: "Growth",
        price: "₹24,999",
        period: "month",
        desc: "For founders committed to accelerated growth",
        features: [
          "Everything in Essential",
          "4 one-on-one coaching sessions/month",
          "Team alignment & culture workshops",
          "Personal effectiveness & productivity systems",
          "Bi-weekly progress reviews",
          "Dedicated coach"
        ],
        popular: true
      },
      {
        name: "Accelerator",
        price: "₹49,999",
        period: "month",
        desc: "For founders wanting comprehensive leadership partnership",
        features: [
          "Everything in Growth",
          "Unlimited coaching sessions",
          "Board preparation & governance advisory",
          "Conflict resolution & communication coaching",
          "On-demand strategic counsel",
          "Priority support & rapid response"
        ]
      }
    ]
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "fintech-startup-gtm",
    title: "Taking a Fintech Startup from 0 to 50K Users in 90 Days",
    client: "PaySprint",
    industry: "Fintech",
    year: "2025",
    summary: "How SKARTO built and executed a lean GTM playbook for a seed-stage fintech, achieving product-market fit and 50K+ verified users within a quarter.",
    problem: "PaySprint had a working MVP but zero market traction, a poorly defined ICP, and a CAC of ₹850 per user that made their unit economics unviable at seed stage.",
    solution: "SKARTO redesigned their ICP targeting, pivoted their onboarding flow for viral referral mechanics, and negotiated strategic distribution partnerships that slashed acquisition costs by 60%.",
    impactMetrics: [
      { label: "Verified Users", value: "52K+", detail: "Organic and referral-driven growth in 90 days." },
      { label: "CAC Reduction", value: "61%", detail: "From ₹850 to ₹330 per acquired user." },
      { label: "Monthly Revenue", value: "₹18L+", detail: "Recurring revenue achieved by end of quarter 1." }
    ],
    tags: ["GTM Strategy", "Fintech", "Startup Growth", "Unit Economics"]
  },
  {
    id: "saas-market-expansion",
    title: "B2B SaaS Market Expansion & Revenue Acceleration",
    client: "WorkflowX",
    industry: "SaaS",
    year: "2026",
    summary: "Taking an Indian B2B SaaS startup from ₹2Cr ARR to ₹8.5Cr ARR in 12 months through channel strategy and sales process redesign.",
    problem: "WorkflowX had strong product-market fit in the Indian mid-market but had plateaued at ₹2Cr ARR with no clear path to enterprise deals or international markets.",
    solution: "We designed a tiered enterprise sales motion, built a partner channel program, and refined their pricing and packaging to unlock larger deal sizes without product changes.",
    impactMetrics: [
      { label: "ARR Growth", value: "4.2x", detail: "From ₹2Cr to ₹8.5Cr in 12 months." },
      { label: "Average Deal Size", value: "+340%", detail: "Increased from ₹45K to ₹2L per customer." },
      { label: "Enterprise Clients", value: "12", detail: "New logo enterprise accounts closed in Year 1." }
    ],
    tags: ["Social Media Marketing", "SaaS", "Revenue Acceleration", "Channel Partnerships"]
  },
  {
    id: "startup-fundraising",
    title: "Seed-to-Series A Fundraising Enablement",
    client: "GreenGrid Energy",
    industry: "Climate Tech",
    year: "2025",
    summary: "Preparing a climate-tech startup for their Seed round — from pitch narrative and financial modeling to closing ₹12Cr in institutional funding.",
    problem: "GreenGrid had strong technology and early pilot customers but lacked the fundraising infrastructure — no financial model, weak pitch narrative, and no investor pipeline to close their seed round.",
    solution: "SKARTO built their entire fundraising apparatus: an investor-grade financial model, a compelling narrative deck, and a tiered investor outreach strategy that generated 22 meetings with top-tier funds.",
    impactMetrics: [
      { label: "Seed Round Closed", value: "₹12Cr", detail: "Led by a top-tier climate-tech fund." },
      { label: "Investor Meetings", value: "22", detail: "Generated through targeted outreach strategy." },
      { label: "Time to Close", value: "14 weeks", detail: "From engagement start to term sheet signed." }
    ],
    tags: ["Fundraising", "Climate Tech", "Financial Modeling", "Pitch Advisory"]
  }
];

export const CONSULTANTS: Consultant[] = [
  {
    id: "abhijeet-suman",
    name: "Abhijeet Suman",
    role: "Founder and CMO",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Former McKinsey Engagement Manager turned startup operator. Abhijeet has advised 40+ early-stage startups on go-to-market strategy, fundraising, and operational scale.",
    focus: ["GTM Strategy", "Fundraising", "Operational Scaling"],
    education: "B-Tech - Gwalior Engineering College, India",
    priorExperience: ["Engagement Manager at McKinsey & Company", "COO at a Y-Combinator backed SaaS startup", "Angel Investor in 12 Indian startups"],
    linkedin: "https://linkedin.com/in/abhijeet-suman-skarto-dummy",
    publications: [
      {
        title: "The Indian Startup Playbook: From Zero to Series A",
        link: "#",
        journal: "YourStory",
        date: "March 2026"
      },
      {
        title: "Unit Economics for Early-Stage Ventures",
        link: "#",
        journal: "Economic Times Startup Section",
        date: "October 2025"
      }
    ]
  },
  {
    id: "shivang-yadav",
    name: "Shivang Yadav",
    role: "Co-Founder and CFO",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    bio: "Investment banker turned startup advisor. Shivang has helped 15+ Indian startups raise over ₹200Cr in combined funding across Seed, Series A, and Series B rounds.",
    focus: ["Fundraising", "Financial Modeling", "Deal Structuring"],
    education: "B-Tech - Medicaps University, India",
    priorExperience: ["Vice President at Goldman Sachs India", "CFO at a Sequoia-backed fintech startup", "Independent board member at 2 early-stage startups"],
    linkedin: "https://linkedin.com/in/shivang-yadav-skarto-dummy",
    publications: [
      {
        title: "Startup Valuation in India: Separating Signal from Noise",
        link: "#",
        journal: "Financial Express",
        date: "February 2026"
      },
      {
        title: "ESOP Structures That Actually Retain Talent",
        link: "#",
        journal: "People Matters",
        date: "September 2025"
      }
    ]
  }
];

// Fallback Mock Diagnostic Response when server-side API is unavailable or for demo purposes
export const MOCK_DIAGNOSTIC_RESPONSE = {
  executiveSummary: "Based on our strategic audit, your startup has a solid product foundation but needs sharper market positioning, optimized unit economics, and a more capital-efficient acquisition strategy. We recommend a focused 90-day sprint to establish product-market fit and build a repeatable growth engine before scaling.",
  swotAnalysis: {
    strengths: [
      "Strong core product with clear differentiation in target segment",
      "Founding team with relevant domain expertise and passion",
      "Early customer validation with positive NPS scores"
    ],
    weaknesses: [
      "Unclear ICP definition leading to scattered marketing spend",
      "High customer acquisition cost relative to average order value",
      "Lack of structured financial forecasting and unit economics visibility"
    ],
    opportunities: [
      "Untapped adjacent customer segments with lower acquisition costs",
      "Strategic partnership channels that can accelerate distribution",
      "Content-led organic growth strategy to reduce paid dependency"
    ],
    threats: [
      "Well-funded competitors entering the same market vertical",
      "Rising customer acquisition costs across digital channels",
      "Potential cash runway constraints if growth doesn't materialize quickly"
    ]
  },
  strategicPillars: [
    {
      title: "ICP Refinement & Positioning",
      explanation: "Sharpen your ideal customer profile and value proposition to speak directly to the highest-converting segment. Eliminate messaging that dilutes your brand.",
      impactMeasure: "+40% conversion on lead-to-paid, 30% reduction in CAC"
    },
    {
      title: "Unit Economics Optimization",
      explanation: "Build a comprehensive unit economics model to identify the levers that most impact LTV, CAC, payback period, and gross margin. Focus every rupee on what moves the needle.",
      impactMeasure: "2.5x improvement in LTV/CAC ratio within 90 days"
    },
    {
      title: "Capital-Efficient Growth Engine",
      explanation: "Design a growth loop that combines organic content, referral mechanics, and paid acquisition in a balanced portfolio that minimizes total customer acquisition cost.",
      impactMeasure: "-50% blended CAC, predictable monthly growth of 15-20%"
    }
  ],
  gtmTimeline: [
    {
      phase: "Phase 1: Audit & Foundation",
      duration: "Weeks 1-3",
      objectives: [
        "Complete ICP refinement and positioning workshop.",
        "Build unit economics model with real customer data.",
        "Audit current acquisition channels and identify quick wins."
      ]
    },
    {
      phase: "Phase 2: Pilot & Optimize",
      duration: "Weeks 4-8",
      objectives: [
        "Launch optimized acquisition campaigns targeting refined ICP.",
        "Implement referral and organic growth loops.",
        "Establish weekly growth review cadence with actionable metrics."
      ]
    },
    {
      phase: "Phase 3: Scale & Systematize",
      duration: "Weeks 9-12",
      objectives: [
        "Scale validated channels with increased budget allocation.",
        "Build repeatable playbooks for sales and marketing handoff.",
        "Prepare fundraising narrative and financial model for next round."
      ]
    }
  ],
  technologyStack: [
    "Growth analytics: Mixpanel / PostHog for cohort analysis",
    "Marketing automation: Customer.io / WhatsApp Business API",
    "Financial modeling: Custom unit economics dashboard"
  ],
  ideationConcept: "A live strategy sandbox where founders can simulate different growth scenarios — adjusting pricing, channel mix, and conversion rates — to see real-time impact on runway, LTV, and valuation."
};
