/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONTENT CMS (src/data/portfolioData.js)
 * ============================================================================
 * Edit this single file to update your profile, products, projects,
 * case studies, skills, certifications, resume PDF path, and contact details.
 *
 * NOTE ON INTEGRITY:
 * Zero experience metrics, dates, or responsibilities have been fabricated.
 * Every field marked with "[Editable: ...]" is a ready-to-fill placeholder
 * waiting for your verified details.
 */

export const PROFILE = {
  name: 'Gagandeep Singh',
  monogram: 'GS',
  roleTitle: 'AI Product Leader · Product Strategy & Enterprise Transformation',
  corePositioning: 'Building Intelligent Products. Delivering Business Impact.',
  introStatement:
    'AI Product Leader bridging business strategy, enterprise architecture, product development, and agile execution across Generative AI, Agentic AI, Knowledge Graphs, and large-scale digital transformation.',
  location: '[Editable: City, Country — e.g., Bengaluru / Gurugram, India]',
  availability: 'Open to Executive Product Leadership, Advisory & Enterprise AI Transformation',
  email: 'contact@yourdomain.com',
  linkedin: 'https://www.linkedin.com/in/your-profile',
  github: 'https://github.com/Prince19922006',
  // Drop your real PDF in public/resume.pdf and set resumePdfUrl to '/resume.pdf'
  resumePdfUrl: null,
  highlights: [
    {
      label: 'Product Leadership',
      value: '[Editable: X+ Years]',
      detail: 'AI Product Strategy, Roadmaps, GTM & Commercialization',
    },
    {
      label: 'Enterprise AI Platforms',
      value: '8 Core Products',
      detail: 'AgentHub, Full-Insights, DataAlign, VisionInc, OrchestrationAI, Code Renew, MachineOps & SAPSUITE',
    },
    {
      label: 'Transformation Domains',
      value: '6 Industry Verticals',
      detail: 'BFSI, Healthcare, Retail & Consumer, Enterprise AI, SAP & Automation',
    },
    {
      label: 'Execution Discipline',
      value: 'Strategy → Scale',
      detail: 'Bridging C-suite business goals with engineering delivery',
    },
  ],
  coreFocusAreas: [
    {
      title: 'AI Product Management & Strategy',
      summary:
        'Defining enterprise AI product vision, PRDs, prioritization frameworks, pricing models, and value-realization roadmaps.',
    },
    {
      title: 'Generative AI, Agentic AI & Multi-Agent Systems',
      summary:
        'Architecting goal-driven autonomous workflows, tool-calling orchestration, human-in-the-loop governance, and evaluation harnesses.',
    },
    {
      title: 'RAG, GraphRAG & Knowledge Graphs',
      summary:
        'Structuring enterprise memory with hybrid vector retrieval, ontology modeling, and grounded multi-hop reasoning.',
    },
    {
      title: 'Enterprise AI Platforms & Automation',
      summary:
        'Building reusable, secure, multi-tenant platforms that connect core ERP, banking, data, and operational ecosystems.',
    },
    {
      title: 'Product Roadmaps, GTM & Commercialization',
      summary:
        'Aligning product milestones with sales enablement, enterprise pilots, customer onboarding, and scalable commercial adoption.',
    },
    {
      title: 'Agile Delivery, Program Management & Leadership',
      summary:
        'Leading cross-functional engineering, data science, UX, and client teams from discovery through enterprise production rollout.',
    },
  ],
};

export const ABOUT = {
  summaryParagraphs: [
    '[Editable: Add a 2–3 sentence narrative of your career arc — how you evolved across product management, program leadership, and enterprise AI transformation.]',
    'My work sits at the intersection of business strategy, modern AI engineering, and disciplined execution. Rather than shipping isolated proofs of concept, I focus on taking complex AI capabilities—such as Multi-Agent orchestration, GraphRAG, data harmonization, and domain automation—into resilient enterprise products that deliver measurable operational value.',
    '[Editable: Add key executive milestones, organizations, or advisory engagements you want highlighted here.]',
  ],
  journey: [
    {
      period: '[Editable: YYYY – Present]',
      role: '[Editable: Current Title — e.g., AI Product Lead / Head of Product]',
      organization: '[Editable: Organization Name]',
      ownershipType: 'Led',
      summary:
        '[Editable: Summarize your scope across AI product portfolio strategy, executive stakeholder management, and commercialization.]',
      outcomes: [
        '[Editable: Add verified business or adoption outcome #1]',
        '[Editable: Add verified delivery or platform milestone #2]',
      ],
    },
    {
      period: '[Editable: YYYY – YYYY]',
      role: '[Editable: Previous Role — e.g., Senior Product / Program Manager]',
      organization: '[Editable: Organization Name]',
      ownershipType: 'Managed',
      summary:
        '[Editable: Summarize enterprise transformation, SAP/data programs, or product delivery ownership.]',
      outcomes: [
        '[Editable: Add verified program outcome #1]',
        '[Editable: Add verified cross-functional leadership highlight #2]',
      ],
    },
    {
      period: '[Editable: YYYY – YYYY]',
      role: '[Editable: Earlier Role — e.g., Product / Transformation Specialist]',
      organization: '[Editable: Organization Name]',
      ownershipType: 'Contributed',
      summary:
        '[Editable: Summarize foundational experience across domain workflows, analytics, or digital transformation.]',
      outcomes: [
        '[Editable: Add verified contribution or launch highlight]',
      ],
    },
  ],
  leadershipPhilosophy: [
    {
      title: 'Bridge Strategy & Engineering Reality',
      detail:
        'Translate ambiguous C-suite transformation objectives into clear product architectures, phased milestones, and testable hypotheses.',
    },
    {
      title: 'Production Value Over PoC Theater',
      detail:
        'Design AI products around governance, observability, latency, and human-in-the-loop trust so pilots convert into enterprise adoption.',
    },
    {
      title: 'Clear Accountability & Ownership',
      detail:
        'Maintain crisp distinction between strategic direction, product ownership, and cross-functional collaboration so teams move fast with clarity.',
    },
    {
      title: 'Compound Platform Thinking',
      detail:
        'Identify repeatable patterns across client engagements and productize them into reusable, commercializable enterprise capabilities.',
    },
  ],
};

/**
 * Ownership Role values:
 * - 'Led'         -> Owned vision, strategy, roadmap & execution end-to-end
 * - 'Managed'     -> Managed product lifecycle, backlog, delivery & stakeholders
 * - 'Contributed' -> Contributed to strategy, architecture, modules or GTM
 *
 * Update `ownershipRole` on each item to match your exact involvement.
 */
export const PRODUCTS = [
  {
    slug: 'agenthub',
    name: 'AgentHub',
    tagline: 'Enterprise Agentic AI Platform',
    category: 'Agentic AI & Orchestration',
    ownershipRole: 'Led',
    roleEditableHint: 'Editable: Set to Led, Managed, or Contributed',
    shortSummary:
      'Modular enterprise platform for designing, governing, and orchestrating multi-agent workflows across business systems with full auditability and human-in-the-loop controls.',
    vision:
      'Enable enterprises to move beyond single-prompt chatbots into reliable, policy-governed multi-agent ecosystems that execute real multi-step business workflows safely at scale.',
    problemStatement:
      'Organizations building autonomous AI agents struggle with fragmented tool integrations, unpredictable reasoning loops, lack of role-based governance, and zero production observability across enterprise systems.',
    features: [
      'Multi-agent orchestration engine with task decomposition, delegation, and deterministic guardrails',
      'Enterprise connector fabric for ERP, CRM, ticketing, databases, and internal APIs',
      'Grounded memory layer integrating RAG, GraphRAG, and organizational knowledge graphs',
      'Human-in-the-loop approval checkpoints, RBAC policy controls, and full execution audit trails',
      'Prompt/agent evaluation suite monitoring accuracy, latency, token budgets, and drift',
    ],
    architectureLayers: [
      { layer: 'Experience & Channels', nodes: ['Enterprise Studio', 'Copilot UI', 'API / Webhooks'] },
      { layer: 'Agent Orchestration Core', nodes: ['Planner Agent', 'Tool Router', 'Policy Guardrails'] },
      { layer: 'Knowledge & Memory', nodes: ['Hybrid RAG', 'GraphRAG', 'State Store'] },
      { layer: 'Enterprise Connectors & Ops', nodes: ['ERP / CRM / Core APIs', 'RBAC & Audit', 'Eval Telemetry'] },
    ],
    techStack: ['Multi-Agent Frameworks', 'LLMs & Tool Calling', 'RAG / GraphRAG', 'Knowledge Graphs', 'Vector DBs', 'Python / TypeScript', 'Cloud Native APIs'],
    contributions: [
      '[Editable: Define your exact product strategy & vision ownership for AgentHub]',
      '[Editable: Specify roadmap prioritization, PRD authoring, or architecture trade-offs you drove]',
      '[Editable: Detail GTM positioning, enterprise pilot structuring, or stakeholder alignment]',
    ],
    businessImpact: [
      { metric: '[Editable: e.g., X Enterprise Pilots / Deployments]', label: 'Adoption & Reach' },
      { metric: '[Editable: e.g., X% Faster Agent Build Cycle]', label: 'Time-to-Value' },
      { metric: '[Editable: e.g., X% Workflow Automation Rate]', label: 'Operational Impact' },
    ],
  },
  {
    slug: 'full-insights',
    name: 'Full-Insights',
    tagline: 'AI-Powered Enterprise Data Analytics & Decision Intelligence',
    category: 'Enterprise AI & Decision Intelligence',
    ownershipRole: 'Led',
    roleEditableHint: 'Verified Product Brief & Leadership Ownership',
    shortSummary:
      'Enterprise AI-powered data analytics and decision-intelligence platform that transforms business questions into trusted, evidence-backed insights, recommendations, and measurable actions—reducing dependency on SQL, manual reporting, and technical teams.',
    vision:
      'To become the trusted enterprise intelligence layer connecting business data, analytical reasoning, and organisational action—making reliable, explainable, and actionable intelligence accessible to every business decision-maker.',
    problemStatement:
      'Enterprises struggle to convert fragmented business data across ERP, CRM, databases, and spreadsheets into timely, reliable decisions due to analyst bottlenecks, inconsistent metric definitions, technical barriers, unverifiable AI answers, reactive dashboards, and strict governance requirements.',
    features: [
      'Conversational analytics with multi-step agentic reasoning, contextual follow-ups, charts, tables, and narratives',
      'Cross-source live data connectivity across databases, warehouses, ERP, CRM, SaaS, Excel, CSV, Google Sheets, and documents without mandatory migration',
      'Automated schema profiling, governed semantic business metrics, data lineage, and calculation traceability',
      'Sandboxed Python and SQL execution with evidence-backed validation, statistical analysis, ML, and forecasting',
      'Built-in domain intelligence for CFO, CRO, CMO, CA, and Supply Chain personas—including ledger-reconciled financials, GST, and INR support',
      'Proactive anomaly detection, root-cause investigation, action tracking, approval-based writeback, and enterprise SOC 2 / ISO 27001 governance',
    ],
    architectureLayers: [
      {
        layer: 'Experience & Delivery',
        nodes: ['Conversational Analytics UI', 'Slack / Teams / WhatsApp', 'MCP Server / REST APIs / SDK', 'PPT / Excel / PDF Exports'],
      },
      {
        layer: 'Intelligence & Reasoning',
        nodes: ['Multi-Step Agentic Reasoning', 'Domain Packs (CFO / CRO / CMO / CA / SC)', 'Anomaly & Root-Cause Engine', 'Action & Approval Triggers'],
      },
      {
        layer: 'Execution & Semantics',
        nodes: ['Sandboxed Python & SQL', 'Verified-Answer Validation', 'Governed Semantic Layer', 'Schema Profiling & Lineage'],
      },
      {
        layer: 'Connectivity, Security & Infra',
        nodes: ['ERP / CRM / Warehouse / Excel Live Query', 'Multi-LLM & BYOK / Self-Hosted', 'RBAC / SSO / SCIM / PII Masking', 'SOC 2 & ISO 27001 Controls'],
      },
    ],
    techStack: [
      'Conversational AI & Agents',
      'Sandboxed Python & SQL',
      'Governed Semantic Layer',
      'Multi-LLM & BYOK',
      'MCP Server & REST APIs / SDK',
      'Forecasting & Anomaly ML',
      'RBAC / SSO / SCIM / PII Masking',
      'Slack / Teams / WhatsApp',
    ],
    contributions: [
      'Product Strategy & Roadmap: Defined vision, positioning, strategic priorities, epics, features, and prioritised enterprise releases.',
      'Product Discovery & Customer Understanding: Led discovery across enterprise personas and workflows, converting customer pain points into PRDs and user journeys.',
      'Product Development & Execution: Partnered with engineering, AI/ML, design, and business teams across connectivity, conversational analytics, reasoning, domain intelligence, and governance.',
      'Go-to-Market & Customer Adoption: Shaped positioning, ROI narratives, and GTM execution targeting 5–10 enterprise customers within the first six months of launch.',
      'Outcome & Value Realisation: Connected product telemetry and customer feedback directly to decision speed, operational efficiency, and measurable business outcomes.',
    ],
    businessImpact: [
      { metric: '2X Increase', label: 'Decisions per Leadership Meeting (Reported)' },
      { metric: '30% Faster', label: 'SKU Stockout Risk Flagging (Reported)' },
      { metric: '24 Hours → 1 Minute', label: 'Leadership Query Response Time (Reported)' },
    ],
    productBrief: {
      overviewLead:
        'Full-Insights is an enterprise AI-powered data analytics and decision-intelligence platform that transforms business questions into trusted, evidence-backed insights, recommendations and measurable actions.',
      overviewSub:
        'It enables business users to analyse data across multiple systems using natural language, reducing dependency on SQL, manual reporting and technical teams.',
      problemDrivers: [
        { title: 'Fragmented data', detail: 'Information scattered across ERP, CRM, databases and spreadsheets.' },
        { title: 'Slow decision-making', detail: 'Dependency on analysts and BI teams for insights.' },
        { title: 'Inconsistent metrics', detail: 'Conflicting business definitions and calculations.' },
        { title: 'Limited accessibility', detail: 'Technical expertise required to analyse data.' },
        { title: 'Lack of trust', detail: 'AI-generated answers without verifiable calculations.' },
        { title: 'Reactive reporting', detail: 'Dashboards explain performance but rarely identify root causes or recommend actions.' },
        { title: 'Governance concerns', detail: 'Security, privacy, access control and auditability requirements.' },
      ],
      targetUsers: [
        { persona: 'CFO / Finance Leaders', useCases: 'Financial performance, cash flow, profitability and receivables' },
        { persona: 'CRO / Sales Leaders', useCases: 'Revenue, sales pipeline and forecasting' },
        { persona: 'CMO / Marketing Leaders', useCases: 'Campaign performance and marketing ROI' },
        { persona: 'Supply Chain Leaders', useCases: 'Inventory, procurement and logistics' },
        { persona: 'Chartered Accountants', useCases: 'Ledger reconciliation, GST and financial reporting' },
        { persona: 'Business Analysts', useCases: 'Data exploration, forecasting and reporting' },
        { persona: 'CXOs / Business Owners', useCases: 'Enterprise performance and strategic decisions' },
      ],
      coreCapabilities: [
        {
          num: '01',
          title: 'Conversational Analytics',
          items: [
            'Natural-language business queries and contextual follow-ups.',
            'Multi-step agentic reasoning and clarification.',
            'Answers through charts, tables and narratives.',
          ],
        },
        {
          num: '02',
          title: 'Data Connectivity',
          items: [
            'Database, warehouse, ERP, CRM and SaaS integrations.',
            'Excel, CSV, Google Sheets and document analysis.',
            'Cross-source analysis without mandatory data migration.',
            'Live querying and data-freshness indicators.',
          ],
        },
        {
          num: '03',
          title: 'Data Understanding and Governance',
          items: [
            'Automated schema profiling and relationship discovery.',
            'Governed business metrics and semantic definitions.',
            'Data lineage, calculation traceability and reusable metric catalogue.',
          ],
        },
        {
          num: '04',
          title: 'Analytical Execution and Evidence',
          items: [
            'Sandboxed Python and SQL execution.',
            'Evidence-backed calculations and answer validation.',
            'Accuracy evaluation and verified-answer management.',
            'Statistical analysis, ML and forecasting.',
          ],
        },
        {
          num: '05',
          title: 'Domain Intelligence',
          items: [
            'CFO, CRO, CMO, CA and Supply Chain expertise.',
            'Ledger-reconciled financial calculations.',
            'Indian statutory support, including GST and INR.',
            'Persona-based reports and workflow-specific decision packs.',
          ],
        },
        {
          num: '06',
          title: 'Reporting and Visualisation',
          items: [
            'AI-generated dashboards and charts.',
            'Scheduled reports and automatic refresh.',
            'PowerPoint, Excel and PDF exports.',
            'Collaboration and embedded analytics.',
          ],
        },
        {
          num: '07',
          title: 'Decision Intelligence and Action',
          items: [
            'Proactive anomaly detection and KPI alerts.',
            'Root-cause investigation.',
            'Recommendations with transparent assumptions.',
            'Action assignment and outcome tracking.',
            'Approval-based workflow triggers and system writeback.',
          ],
        },
        {
          num: '08',
          title: 'Delivery and Interoperability',
          items: [
            'Slack, Teams and WhatsApp integration.',
            'MCP server, REST APIs and SDK.',
            'Mobile access for executives.',
          ],
        },
        {
          num: '09',
          title: 'Security and Governance',
          items: [
            'Tenant isolation and role-based access control.',
            'SSO, SCIM and granular data permissions.',
            'Audit trails, PII masking and encrypted credentials.',
            'Prompt-injection protection and privacy controls.',
            'SOC 2 and ISO 27001 compliance capabilities.',
          ],
        },
        {
          num: '10',
          title: 'Platform and Deployment',
          items: [
            'Multi-LLM support and Bring Your Own Key (BYOK).',
            'Self-hosted model endpoints.',
            'Cloud, on-premise and customer-managed deployments.',
            'Performance, cost and usage governance.',
            'Production observability and release quality controls.',
          ],
        },
      ],
      leadershipContributions: [
        {
          pillar: 'Product Strategy & Roadmap',
          points: [
            'Defined product vision, positioning, strategic priorities and roadmap.',
            'Translated business objectives and customer requirements into product epics, features and prioritised releases.',
            'Aligned product capabilities with enterprise analytics, AI adoption, security and business outcomes.',
          ],
        },
        {
          pillar: 'Product Discovery & Customer Understanding',
          points: [
            'Conducted product discovery to understand enterprise pain points, user personas and decision-making workflows.',
            'Engaged stakeholders and prospective customers to identify high-value use cases.',
            'Translated customer problems into product requirements, user journeys and functional specifications.',
            'Prioritised features based on customer value, feasibility and business impact.',
          ],
        },
        {
          pillar: 'Product Development & Execution',
          points: [
            'Collaborated with engineering, AI/ML, design and business teams to translate requirements into deliverable product increments.',
            'Drove backlog prioritisation, sprint planning, release coordination and stakeholder alignment.',
            'Worked across data connectivity, conversational analytics, analytical reasoning, domain intelligence and enterprise governance.',
          ],
        },
        {
          pillar: 'Go-to-Market & Customer Adoption',
          points: [
            'Supported product positioning, value proposition and customer-facing narratives.',
            'Aligned product capabilities with customer use cases and measurable ROI.',
            'Focused on acquiring and onboarding 5–10 enterprise customers within the first six months of product launch.',
          ],
        },
        {
          pillar: 'Outcome & Value Realisation',
          points: [
            'Connected product success metrics with tangible customer business outcomes.',
            'Established outcome-oriented measures covering decision speed, operational efficiency and business performance.',
            'Used customer feedback and adoption insights to inform subsequent roadmap priorities.',
          ],
        },
      ],
      operationalImprovements: [
        { title: 'From days to now', detail: 'Teams act on what is happening rather than relying on last week’s data.' },
        { title: 'Single source of truth', detail: 'Connected business data provides a unified view of organisational performance.' },
        { title: 'Proactive inventory intelligence', detail: 'SKU stockout risks are flagged before they translate into lost revenue.' },
        { title: 'Discount governance', detail: 'Discount deviations are identified early, improving commercial visibility and control.' },
      ],
      quantifiedImpact: [
        { metric: 'Decisions per leadership meeting', outcome: '2X increase' },
        { metric: 'Stockout risk flagging', outcome: '30% faster' },
        { metric: 'Leadership query response time', outcome: '24 hours → 1 minute' },
      ],
      successMeasurement: [
        'Decisions made per leadership meeting.',
        'Speed of stockout-risk identification.',
        'Time required to answer leadership queries.',
      ],
      measurementNote: 'Baseline values and measurement periods: To be established.',
      customerVoice: {
        attribution: 'Head, Enterprise Data — Esme Consumer',
        quote:
          'Connected data now reads as a single story. What previously required weeks of analysis can now be understood in minutes and seconds.',
      },
      differentiators: [
        { title: 'Conversational accessibility', detail: 'Analyse enterprise data without SQL or technical expertise.' },
        { title: 'Evidence-backed intelligence', detail: 'Generate answers through actual computation, not just AI-generated text.' },
        { title: 'Cross-source analytics', detail: 'Analyse fragmented data without mandatory centralisation.' },
        { title: 'Governed business semantics', detail: 'Maintain consistent, approved business metrics.' },
        { title: 'Domain intelligence', detail: 'Apply specialised financial and functional business logic.' },
        { title: 'Insight-to-action', detail: 'Move beyond reporting to root-cause analysis, recommendations and measurable outcomes.' },
        { title: 'Enterprise readiness', detail: 'Provide security, governance and flexible deployment options.' },
      ],
      businessValueTable: [
        { dimension: 'Decision Speed', outcome: 'Faster access to business insights' },
        { dimension: 'Productivity', outcome: 'Reduced manual analysis and reporting' },
        { dimension: 'Accuracy', outcome: 'Reliable, validated and traceable calculations' },
        { dimension: 'Visibility', outcome: 'Cross-functional business intelligence' },
        { dimension: 'Efficiency', outcome: 'Automated monitoring and recurring analysis' },
        { dimension: 'Financial Performance', outcome: 'Better profitability and working-capital visibility' },
        { dimension: 'Governance', outcome: 'Stronger security, compliance and auditability' },
        { dimension: 'Cost Optimisation', outcome: 'Reduced analytical effort and governed AI expenditure' },
      ],
      strategicScope: {
        coreFocus:
          'Trusted conversational analytics, enterprise data connectivity, governed metrics, evidence-backed execution, domain intelligence, decision recommendations and enterprise security.',
        deferred: [
          'Full visual-BI authoring parity with Power BI, Tableau and Qlik.',
          'Autonomous agents with unrestricted write access.',
          'Agent and skill marketplace.',
          'Additional LLM providers and agents before existing quality controls mature.',
        ],
      },
      productSuccessMetrics: [
        'Analytical answer accuracy and consistency.',
        'Reduction in time to obtain business insights.',
        'Reduction in analyst dependency.',
        'Cross-source query success rate.',
        'Active adoption across business personas.',
        'Enterprise customer acquisition and retention.',
        'Dashboard and scheduled-report usage.',
        'Recommendation-to-action conversion.',
        'Measurable customer business outcomes.',
        'Platform availability, response latency and AI cost per analysis.',
      ],
      summaryHeadline:
        'Full-Insights transforms fragmented enterprise data into trusted intelligence and actionable business decisions.',
      summaryBody:
        'It combines conversational AI, governed data understanding, computational analytics, domain expertise and controlled workflow execution into an enterprise decision-intelligence platform.',
      summaryTagline:
        'Ask any business question. Get an evidence-backed answer. Understand why it happened. Know what to do next. Track the outcome.',
    },
  },
  {
    slug: 'dataalign',
    name: 'DataAlign',
    tagline: 'Any-to-Any Enterprise Data Migration, Harmonization & Unification Platform',
    category: 'Enterprise Data Migration, Harmonization & Unification',
    ownershipRole: 'Led',
    roleEditableHint: 'Verified Product Brief & Leadership Ownership',
    shortSummary:
      'AI-powered, any-to-any enterprise data platform that connects fragmented business systems, cleans and harmonizes data into a governed model, validates its accuracy, and delivers trusted data to any supported destination.',
    vision:
      'To become the most trusted enterprise platform for any-to-any data movement, migration and harmonization, enabling organizations to establish a single, accurate, governed and AI-ready data foundation.',
    problemStatement:
      'Enterprises operate across multiple ERPs, databases, legacy applications and data platforms where business data is fragmented, inconsistent and difficult to reconcile—while traditional migration and ETL rely heavily on manual mapping, custom scripts and late post-migration validation.',
    features: [
      'SAP S/4HANA Migration Workbench & Database-to-Database Migration for any-to-any extraction, transformation, and delivery',
      'Automated schema discovery, data profiling, cleansing, standardization, and master data matching',
      'AI-assisted field mapping with confidence scoring, gap detection, and human-in-the-loop approval',
      'Source-to-target reconciliation, Data Trust Certificate generation, and versioned publishing with rollback',
      'Unified Data Lake built on Delta Lake, Parquet, and DuckDB (Raw → Source → Unified → Analytics layers)',
      'Enterprise governance spanning RBAC, encrypted credentials, full data lineage, and immutable audit logs',
    ],
    architectureLayers: [
      { layer: '1. Presentation Layer', nodes: ['Next.js Web App', 'Migration Workbench', 'Data Quality & Mapping UI', 'Validation Interfaces'] },
      { layer: '2. Connectivity & Ingestion', nodes: ['ERP / DB / File Connectors', 'Source Discovery', 'Schema Extraction', 'Credential Management'] },
      { layer: '3. Data Processing Layer', nodes: ['FastAPI Backend', 'Profiling & Cleansing', 'Schema Mapping', 'Migration & Sync'] },
      { layer: '4. AI Intelligence Layer', nodes: ['Task-Specific AI Agents', 'OpenAI-Compatible Gateway', 'AI Mapping & Matching', 'Confidence & Human Approval'] },
      { layer: '5. Storage & Unification', nodes: ['PostgreSQL Metadata', 'Delta Lake & Parquet', 'DuckDB Analytics', 'Raw → Source → Unified → Analytics'] },
      { layer: '6. Governance & Assurance', nodes: ['RBAC & Encryption', 'Lineage & Audit Logs', 'Reconciliation Checks', 'Data Trust Certificate'] },
      { layer: '7. Delivery & Consumption', nodes: ['ERP & DB Destinations', 'Unified Data Lake', 'CoreSight & Analytics', 'Versioned Publish & Rollback'] },
    ],
    techStack: [
      'Next.js',
      'FastAPI',
      'PostgreSQL',
      'Delta Lake & Parquet',
      'DuckDB',
      'OpenAI-Compatible AI Gateway',
      'SAP S/4HANA & ERP Connectors',
      'RBAC & Data Lineage',
    ],
    contributions: [
      'Product Strategy & Vision: Defined the any-to-any enterprise data migration and harmonization direction anchored in data trust, reconciliation, and governed AI.',
      'Product Discovery & Definition: Translated enterprise requirements into 11 epics, 77 features, end-to-end workflows, and modular scope boundaries.',
      'Roadmap & Prioritization: Instituted P0–P3 classification (31 P0, 33 P1, 6 P2, 7 P3) evaluating built, partial, and net-new capabilities.',
      'Architecture & Governance Alignment: Co-defined the 7-layer platform architecture and deterministic validation + Data Trust Certificate principles.',
    ],
    businessImpact: [
      { metric: 'Zero Diffs · 100% Row / 98.6% Col Coverage', label: 'Demonstrated Migration Accuracy' },
      { metric: '82.6 → 96.5 Data Quality Score', label: 'Demonstrated Quality Lift' },
      { metric: '2.9M Rows Synced Unattended', label: 'Demonstrated Operational Scale' },
    ],
    dataAlignBrief: {
      positioning: 'Any-to-Any Enterprise Data Platform',
      corePrinciple: 'AI proposes, rules decide, people approve.',
      corePromise: 'Every number provable. Every value traceable. Every AI action governed.',
      workflowSteps: ['Connect', 'Profile', 'Clean', 'Map', 'Harmonize', 'Validate', 'Reconcile', 'Prove', 'Publish'],
      strategicPillars: [
        { title: 'Connect', detail: 'Integrate fragmented enterprise systems.' },
        { title: 'Harmonize', detail: 'Establish consistent data across multiple sources.' },
        { title: 'Prove', detail: 'Validate data accuracy before publishing.' },
        { title: 'Govern', detail: 'Ensure security, compliance and traceability.' },
        { title: 'Assist', detail: 'Leverage AI to accelerate mapping and data operations.' },
        { title: 'Deliver', detail: 'Publish trusted data to enterprise destinations.' },
      ],
      keyProblems: [
        { title: 'Fragmented Data', detail: 'Business information is distributed across disconnected systems.' },
        { title: 'Migration Complexity', detail: 'Manual extraction, mapping and transformation increase time and costs.' },
        { title: 'Poor Data Quality', detail: 'Duplicates, missing values and inconsistent formats affect business decisions.' },
        { title: 'Lack of Trust', detail: 'Limited reconciliation and traceability make data difficult to validate.' },
        { title: 'Disconnected Reporting', detail: 'Historical and current data create conflicting business views.' },
        { title: 'AI Readiness', detail: 'Poorly governed data limits enterprise AI and analytics adoption.' },
      ],
      productOpportunity:
        'A unified platform that enables enterprises to connect, harmonize, validate and publish trusted data across systems.',
      capabilitiesTable: [
        { capability: 'Source Connectivity', features: 'ERP, database, file and application connectors' },
        { capability: 'Data Profiling', features: 'Schema discovery, profiling and quality assessment' },
        { capability: 'Data Cleansing', features: 'Standardization, sanitization and missing-value handling' },
        { capability: 'AI-Assisted Mapping', features: 'Intelligent field mapping, suggestions and gap detection' },
        { capability: 'Data Harmonization', features: 'Unified data models, transformation and master data matching' },
        { capability: 'Data Migration', features: 'Any-to-any extraction, transformation and delivery' },
        { capability: 'Data Reconciliation', features: 'Source-to-target comparison and discrepancy detection' },
        { capability: 'Unified Data Lake', features: 'Data ingestion, consolidation, versioning and publishing' },
        { capability: 'Data Governance', features: 'RBAC, audit logs, lineage and data protection' },
        { capability: 'AI Intelligence', features: 'Task-specific agents, knowledge packs and model management' },
        { capability: 'Platform Operations', features: 'Deployment, monitoring, backup and recovery' },
      ],
      coreModules: [
        'SAP S/4HANA Migration Workbench',
        'Database-to-Database Migration',
        'Unified Data Lake',
        'Data Quality & Master Data Management',
        'Source Connectivity & File Feeds',
        'AI Intelligence & Governance',
      ],
      architectureDetails: [
        {
          num: '01',
          name: 'Presentation Layer',
          points: [
            'Next.js web application.',
            'User management, project configuration and migration workbench.',
            'Data quality, mapping and validation interfaces.',
          ],
        },
        {
          num: '02',
          name: 'Connectivity & Ingestion Layer',
          points: [
            'ERP, database and file connectors.',
            'Source discovery, schema extraction and data ingestion.',
            'Connection and credential management.',
          ],
        },
        {
          num: '03',
          name: 'Data Processing Layer',
          points: [
            'FastAPI backend.',
            'Data profiling, cleansing and transformation.',
            'Schema mapping and harmonization.',
            'Data migration and synchronization.',
          ],
        },
        {
          num: '04',
          name: 'AI Intelligence Layer',
          points: [
            'Task-specific AI agents.',
            'OpenAI-compatible model gateway.',
            'AI-assisted mapping and data matching.',
            'Confidence scoring and human approval.',
          ],
        },
        {
          num: '05',
          name: 'Data Storage & Unification Layer',
          points: [
            'PostgreSQL for application metadata.',
            'Delta Lake and Parquet for unified data.',
            'DuckDB for analytical processing.',
            'Raw → Source → Unified → Analytics data layers.',
          ],
        },
        {
          num: '06',
          name: 'Governance & Assurance Layer',
          points: [
            'Role-based access control, encryption and credential protection.',
            'Data lineage and audit logs.',
            'Reconciliation and validation checks.',
            'Data Trust Certificate and controlled publishing.',
          ],
        },
        {
          num: '07',
          name: 'Delivery & Consumption Layer',
          points: [
            'ERP and database destinations.',
            'Unified Data Lake.',
            'Analytics platforms and CoreSight integration.',
            'Versioned publishing and rollback.',
          ],
        },
      ],
      architecturePrinciple:
        'AI-assisted processing with deterministic validation, governed publishing and end-to-end traceability.',
      roadmapStats: [
        { value: '11', label: 'Epics' },
        { value: '77', label: 'Total Features' },
        { value: '31', label: 'P0 Must-Have' },
        { value: '33', label: 'P1 Should-Have' },
        { value: '6', label: 'P2 Could-Have' },
        { value: '7', label: 'P3 Deferred' },
      ],
      roadmapNote:
        'Prioritization focuses on core migration capabilities, data quality, harmonization, reconciliation, governance and enterprise readiness.',
      demonstratedOutcomes: [
        'Zero reconciliation differences and duplicates in a demonstrated migration.',
        '100% row coverage and 98.6% column coverage.',
        'Data quality score improved from 82.6 to 96.5.',
        '2.9 million rows synchronized unattended.',
        'Early detection of a 312-unit inventory discrepancy.',
      ],
      claimedBenefits: [
        '30–50% faster migrations.',
        '40–60% reduction in migration effort.',
        '20–30% lower consolidation costs.',
      ],
      claimedBenefitsNote:
        'These percentage improvements are product claims and require independent customer validation.',
      businessImpacts: [
        'Reduced migration complexity and manual effort.',
        'Improved data accuracy and reliability.',
        'Faster enterprise transformation.',
        'Reduced reconciliation and operational risks.',
        'Trusted foundations for analytics and enterprise AI.',
        'Better governance, auditability and data sovereignty.',
      ],
      pmRoleHeadline: 'Product Strategy, Product Definition, Roadmap & Cross-Functional Delivery',
      pmRoleIntro:
        'Contributed to defining and structuring DATAALIGN from a broad enterprise data migration concept into a structured product with clear positioning, capabilities, architecture and delivery priorities.',
      pmContributions: [
        {
          code: 'A',
          title: 'Product Strategy & Vision',
          points: [
            'Defined the product vision, positioning and value proposition.',
            'Established the any-to-any data migration and harmonization direction.',
            'Identified customer problems, target segments, personas and business use cases.',
            'Defined product differentiation around data trust, reconciliation and governed AI.',
          ],
        },
        {
          code: 'B',
          title: 'Product Discovery & Definition',
          points: [
            'Translated business requirements into product capabilities, epics and features.',
            'Structured the product hierarchy and functional scope.',
            'Defined customer journeys and end-to-end workflows.',
            'Identified product gaps, non-goals, dependencies and capability priorities.',
            'Established the relationship between migration, data quality, harmonization and unified data lake capabilities.',
          ],
        },
        {
          code: 'C',
          title: 'Product Roadmap & Prioritization',
          points: [
            'Developed the product roadmap across 11 epics and 77 features.',
            'Introduced prioritization using P0, P1, P2 and P3 classifications.',
            'Evaluated existing capabilities against product requirements.',
            'Identified built, partially built, new and missing capabilities.',
            'Aligned product priorities with customer value and enterprise readiness.',
          ],
        },
        {
          code: 'D',
          title: 'Architecture & Technical Alignment',
          points: [
            'Worked with engineering teams to define the high-level solution architecture.',
            'Aligned frontend, backend, AI, storage, connectivity and governance components.',
            'Translated technical capabilities into business-oriented product requirements.',
            'Focused on scalability, interoperability, security, deployment and data traceability.',
            'Established the principle of AI-assisted processing with deterministic validation and human oversight.',
          ],
        },
        {
          code: 'E',
          title: 'Product Governance & Documentation',
          points: [
            'Developed product briefs, PRDs, feature definitions and product documentation.',
            'Structured product capabilities and requirements for engineering and stakeholder alignment.',
            'Defined success metrics, business outcomes and product acceptance expectations.',
            'Established a common understanding of product scope, dependencies and priorities.',
          ],
        },
        {
          code: 'F',
          title: 'Cross-Functional Leadership',
          points: [
            'Bridged business stakeholders, engineering, AI/ML, data and delivery teams.',
            'Aligned product requirements with technical feasibility and delivery priorities.',
            'Facilitated discussions around product direction, feature scope and implementation.',
            'Connected product development with business positioning and customer value.',
          ],
        },
      ],
      pmImpactTable: [
        { area: 'Product Direction', impact: 'Established a clear any-to-any enterprise data platform vision.' },
        { area: 'Product Definition', impact: 'Structured capabilities into 11 epics and 77 features.' },
        { area: 'Prioritization', impact: 'Created a P0–P3 framework for roadmap decisions.' },
        { area: 'Product Clarity', impact: 'Connected customer problems with features and business outcomes.' },
        { area: 'Architecture Alignment', impact: 'Established a common understanding of the platform architecture.' },
        { area: 'Governance', impact: 'Defined proof, reconciliation, traceability and controlled publishing as core product principles.' },
        { area: 'Stakeholder Alignment', impact: 'Bridged business, engineering and delivery requirements.' },
        { area: 'Enterprise Positioning', impact: 'Positioned the platform around migration, harmonization, data assurance and AI readiness.' },
      ],
      successMetrics: [
        { category: 'Migration', detail: 'Time, effort and successful migration rate.' },
        { category: 'Data Quality', detail: 'Completeness, accuracy and reconciliation differences.' },
        { category: 'Trust', detail: 'Certified builds, traceability and audit readiness.' },
        { category: 'Operations', detail: 'Pipeline reliability, recovery and data freshness.' },
        { category: 'Business', detail: 'Cost savings, reduced rework and time to first value.' },
        { category: 'AI', detail: 'Mapping accuracy, confidence and human approval rates.' },
      ],
      overallSummaryHeadline:
        'Defined and structured DATAALIGN as an AI-powered, any-to-any enterprise data platform.',
      overallSummaryBody:
        'Translated enterprise data challenges into product strategy, 7-layer solution architecture, 11 epics, and 77 prioritized features—connecting product vision, customer requirements, technical capabilities, and delivery priorities for migration, harmonization, governance, and AI-ready data operations.',
    },
  },
  {
    slug: 'visioninc',
    name: 'VisionInc',
    tagline: 'Turn Every Camera Into Operational Intelligence',
    category: 'AI Computer Vision & Video Analytics',
    ownershipRole: 'Led',
    roleEditableHint: 'Verified Product Brief · CoreOps.AI (Engineering Name: Sentinel AI)',
    shortSummary:
      'AI-powered computer-vision platform that transforms existing surveillance cameras into real-time operational intelligence—detecting safety, security, access, and operational events with visual evidence alerts and a unified dashboard.',
    vision:
      'From Cameras That Record to Cameras That Understand. Move organisations from watching video to understanding video and taking proactive action—See More, Respond Faster, Operate Smarter.',
    problemStatement:
      'Your cameras see everything; your teams can watch almost none of it. Organisations generate vast surveillance footage yet rely on manual monitoring—resulting in delayed detection, alert fatigue, unnoticed camera outages, compliance evidence gaps, and rising monitoring costs per location.',
    features: [
      '5 AI Detection Categories: Safety (PPE & zones), Security (access & restricted items), Operations (crowd & occupancy), Asset & Object tracking, and Custom Vision rules',
      'Intelligent Monitoring & Real-Time Alerts: Automated periodic image analysis with dashboard, email, and SMS notifications accompanied by visual evidence snapshots',
      'Smart Alert Filtering & Camera Health: Duplicate detection suppression to eliminate alert fatigue plus automated notifications when connected cameras go offline',
      'No-Code Configuration & Unified Dashboard: Configure monitoring zones, detection rules, and alert recipients without engineering effort across multiple sites',
      'Existing CCTV Compatibility & Multi-Tenant Trust: Adds intelligence to existing compatible cameras with RBAC permissions, customer data isolation, and predictable per-camera subscription pricing (no per-token AI charges)',
    ],
    architectureLayers: [
      { layer: 'Unified Dashboard & Alerts', nodes: ['Live Monitoring Console', 'Historical Event & Evidence Review', 'Dashboard / Email / SMS Alerts', 'No-Code Zone & Rule Config'] },
      { layer: 'Computer Vision Engine', nodes: ['Periodic Image Analysis', 'Safety & PPE Models', 'Security / Ops / Asset Models', 'Duplicate Alert Filtering'] },
      { layer: 'Camera Ingestion & Health', nodes: ['Existing Compatible CCTV', 'Visual Evidence Snapshots', 'Camera-Offline Alerts'] },
      { layer: 'Multi-Tenant Platform & Trust', nodes: ['RBAC Permissions', 'Customer Data Isolation', 'Event History & Audit Evidence'] },
    ],
    techStack: [
      'Computer Vision & Image Recognition',
      'Existing CCTV Compatibility',
      'No-Code Zone & Rule Config',
      'Dashboard / Email / SMS Alerts',
      'Smart Duplicate Filtering',
      'Camera Health Monitoring',
      'Multi-Tenant RBAC Isolation',
      'No Per-Token AI Pricing',
    ],
    contributions: [
      'Product Strategy & Definition: Defined product vision, positioning, five detection categories, and clear separation of current capabilities vs future roadmap.',
      'Market & Competitive Intelligence: Evaluated AI video analytics, VMS, and Indian market competitors to establish India MSME and mid-market differentiation.',
      'Product Commercialisation: Structured Starter, Mid-Market, and Enterprise packages using a transparent platform + per-camera subscription pricing model.',
      'Business Value, ROI & Governance: Defined pilot KPIs, before-and-after measurement frameworks, and pre-release validation priorities.',
    ],
    businessImpact: [
      { metric: 'Clearer Product & Market Direction', label: 'Strategy & Positioning' },
      { metric: 'Starter / Mid-Market / Enterprise Pricing', label: 'Commercialisation & Sales Readiness' },
      { metric: 'Pilot KPI & Validation Governance', label: 'Value-Based Customer Conversations' },
    ],
    visionIncBrief: {
      attributes: [
        { label: 'Product', value: 'VisionInc (Engineering Name: Sentinel AI)' },
        { label: 'Company', value: 'CoreOps.AI' },
        { label: 'Category', value: 'AI Computer Vision / Video Analytics' },
        { label: 'Target Market', value: 'Indian MSMEs, Mid-Market & Enterprise' },
        { label: 'Commercial Model', value: 'Subscription + Per-Camera Fee + Optional Modules' },
        { label: 'Target Audience', value: 'CXOs, Business Leaders, Sales & Customers' },
      ],
      promise: 'Move from watching video to understanding video — See More, Respond Faster, Operate Smarter.',
      evidenceNote:
        'Evidence note: Product capabilities are based on available design documentation. Accuracy, ROI and customer business outcomes require validation through pilots.',
      notList: [
        'Not a chatbot or generative AI platform.',
        'Not a camera or hardware product.',
        'Not a replacement for existing CCTV infrastructure—it adds intelligence to the cameras customers already own.',
      ],
      coreProblemQuote: '“Your cameras see everything. Your teams can watch almost none of it.”',
      challenges: [
        { title: 'Manual Monitoring', detail: 'Too many camera feeds for available personnel.' },
        { title: 'Delayed Detection', detail: 'Safety and security incidents are often identified late.' },
        { title: 'Alert Fatigue', detail: 'Repeated and false alarms hide important events.' },
        { title: 'Operational Blind Spots', detail: 'Camera outages and monitoring gaps go unnoticed.' },
        { title: 'Compliance Challenges', detail: 'Difficulties maintaining evidence and audit trails.' },
        { title: 'Scalability', detail: 'Monitoring costs increase with every camera and location.' },
      ],
      businessConsequence:
        'Missed events, delayed response, increased operational risk and inefficient utilisation of surveillance infrastructure.',
      detectionCategories: [
        { category: 'Safety', capabilities: 'Helmet, vest, mask and glove detection; safety-zone violations', application: 'Workplace safety and compliance' },
        { category: 'Security', capabilities: 'Authorised/unauthorised access, person and restricted-item detection', application: 'Facility protection' },
        { category: 'Operations', capabilities: 'Crowd counting, density, occupancy and headcount', application: 'Operational visibility' },
        { category: 'Asset & Object', capabilities: 'Person of interest, electronics detection and object tracking', application: 'Asset protection and investigation' },
        { category: 'Custom Vision', capabilities: 'Customer-specific detection and configurable rules', application: 'Business-specific requirements' },
      ],
      detectionNote: 'Individual detection capabilities and production readiness require confirmation.',
      corePlatformFeatures: [
        { title: 'Intelligent Monitoring', detail: 'Automated analysis of connected camera feeds.' },
        { title: 'Real-Time Alerts', detail: 'Dashboard, email and SMS notifications.' },
        { title: 'Visual Evidence', detail: 'Captured images accompanying alerts.' },
        { title: 'Smart Filtering', detail: 'Duplicate detection filtering to reduce alert fatigue.' },
        { title: 'Camera Health', detail: 'Notifications when connected cameras go offline.' },
        { title: 'Unified Dashboard', detail: 'Live monitoring, historical events and evidence review.' },
        { title: 'No-Code Configuration', detail: 'Configure zones, detection rules and alert recipients.' },
        { title: 'Access Management', detail: 'Role-based permissions and customer data isolation.' },
      ],
      workflowSteps: [
        { step: '01', title: 'Connect', detail: 'Integrate existing compatible surveillance cameras.' },
        { step: '02', title: 'Configure', detail: 'Define monitoring zones, detection categories and alert rules.' },
        { step: '03', title: 'Analyse', detail: 'AI computer-vision models analyse camera images and identify predefined events.' },
        { step: '04', title: 'Alert', detail: 'Generate notifications with visual evidence and filter duplicate detections.' },
        { step: '05', title: 'Respond', detail: 'Teams acknowledge alerts, take action and review historical events.' },
      ],
      practicalExample: {
        title: 'Practical Example: Manufacturing Safety',
        scenario: 'A worker enters a designated area without a helmet:',
        steps: [
          'Camera captures the scene.',
          'AI identifies the missing safety equipment.',
          'A visual snapshot is generated.',
          'Supervisor receives an alert.',
          'Corrective action can be initiated.',
        ],
        techNote:
          'Technology: Computer vision and image recognition, not conversational GenAI. Analysis is periodic rather than necessarily frame-by-frame. The stated pricing model has no per-token AI charges.',
      },
      valueDrivers: [
        { driver: 'Cost Optimisation', value: 'Leverage existing cameras without additional hardware investment' },
        { driver: 'Operational Efficiency', value: 'Reduce dependence on manual monitoring' },
        { driver: 'Risk Reduction', value: 'Identify safety and security events earlier' },
        { driver: 'Centralised Visibility', value: 'Monitor multiple cameras and locations through one platform' },
        { driver: 'Compliance', value: 'Maintain visual evidence and event history' },
        { driver: 'Scalability', value: 'Expand monitoring through additional cameras, locations and modules' },
      ],
      beforeAfter: [
        { current: 'Manual video monitoring', withVisionInc: 'Automated video analysis' },
        { current: 'Delayed incident identification', withVisionInc: 'Faster event detection and response' },
        { current: 'Reactive safety management', withVisionInc: 'Proactive safety monitoring' },
        { current: 'Unused surveillance footage', withVisionInc: 'Actionable visual intelligence' },
        { current: 'Multiple monitoring tools', withVisionInc: 'Unified video intelligence platform' },
        { current: 'Unnoticed camera failures', withVisionInc: 'Camera-offline alerts' },
      ],
      pilotKpis: [
        'Detection and response time.',
        'Manual monitoring hours.',
        'Detection accuracy and false alerts.',
        'Safety and security incidents identified.',
        'Camera uptime.',
        'Compliance and audit efficiency.',
      ],
      pilotApproach:
        'Establish baseline performance, deploy across 2–3 camera areas and compare measurable outcomes after implementation. These are intended outcomes, not yet proven customer results.',
      differentiators: [
        { differentiator: 'Existing Camera Compatibility', advantage: 'No hardware replacement or lock-in' },
        { differentiator: 'Unified Intelligence Platform', advantage: 'Safety, security and operations together' },
        { differentiator: 'Configurable Detection', advantage: 'Adaptable to customer requirements' },
        { differentiator: 'No-Code Configuration', advantage: 'Reduced engineering dependency' },
        { differentiator: 'Smart Alert Filtering', advantage: 'Reduced repetitive notifications' },
        { differentiator: 'Multi-Tenant Architecture', advantage: 'Isolated customer data on shared infrastructure' },
        { differentiator: 'Camera Health Monitoring', advantage: 'Improved monitoring visibility' },
        { differentiator: 'Transparent Pricing', advantage: 'Predictable subscription economics' },
        { differentiator: 'India Mid-Market Focus', advantage: 'Enterprise-style capabilities at accessible price points' },
      ],
      competitors: [
        { group: 'AI Video Analytics', names: 'Intenseye, Protex AI, Voxel, Spot AI' },
        { group: 'Video Security Platforms', names: 'Verkada, Videonetics' },
        { group: 'Indian Providers', names: 'Staqu (JARVIS)' },
        { group: 'Traditional Video Management', names: 'Milestone, Genetec' },
      ],
      intendedDifferentiation:
        'Flexible, business-specific video intelligence using existing cameras, with straightforward per-camera subscription pricing. Independent competitor benchmarking is required before making comparative performance or pricing claims.',
      positioningStatement:
        'For organisations operating multiple surveillance cameras but unable to monitor every feed continuously, VisionInc is an AI-powered video-intelligence platform that transforms existing cameras into real-time operational intelligence.',
      targetIndustries: [
        { industry: 'Manufacturing', applications: 'PPE compliance and safety violations' },
        { industry: 'Warehousing & Logistics', applications: 'Access monitoring and asset tracking' },
        { industry: 'Retail', applications: 'Crowd density and occupancy' },
        { industry: 'Corporate', applications: 'Access and restricted-area monitoring' },
        { industry: 'Education', applications: 'Campus and facility security' },
        { industry: 'Transportation', applications: 'Crowd and facility monitoring' },
        { industry: 'Healthcare', applications: 'Restricted-area monitoring' },
        { industry: 'Public Sector', applications: 'Surveillance and security' },
      ],
      primaryMarketFocus:
        'Indian MSMEs and mid-market organisations, initially targeting manufacturing, warehousing and retail.',
      pricingFormula: 'Monthly Subscription = Platform Fee + (Number of Cameras × Per-Camera Fee) + Optional Add-ons',
      pricingRows: [
        { param: 'Platform Fee', starter: '₹4,999', midMarket: '₹14,999', enterprise: '₹39,999' },
        { param: 'Per-Camera Fee', starter: '₹1,499', midMarket: '₹1,199', enterprise: '₹999' },
        { param: 'Camera Range', starter: 'Up to 10', midMarket: '10–50', enterprise: '50–200, then custom' },
        { param: 'Modules', starter: '1', midMarket: '2', enterprise: 'All released modules' },
        { param: 'Support', starter: 'Email', midMarket: 'Priority', enterprise: 'Dedicated CSM' },
        { param: 'Billing', starter: 'Monthly', midMarket: 'Annual', enterprise: 'Custom' },
      ],
      pricingNote:
        'Prices per month, before taxes. SLA, hosting options, billing period and package boundaries require confirmation.',
      commercialStrategy: [
        { phase: 'Land', detail: 'Demonstrate the product using customer footage and initiate paid pilots.' },
        { phase: 'Prove', detail: 'Establish measurable business outcomes through pilot scorecards.' },
        { phase: 'Expand', detail: 'Increase cameras, locations and detection modules.' },
      ],
      currentFoundation: [
        'Camera integration.',
        'AI-powered visual detection.',
        'Configurable rules.',
        'Real-time alerts.',
        'Evidence management.',
        'Unified dashboard.',
      ],
      futureOpportunities: [
        'Advanced customer-specific detection models.',
        'Cross-camera event correlation.',
        'Predictive operational insights.',
        'Intelligent incident investigation.',
        'Self-improving detection.',
        'Controlled autonomous actions and workflows.',
      ],
      roadmapNote: 'Future capabilities are roadmap opportunities, not confirmed production features.',
      pmRoleHeadline: 'Product Strategy, Positioning & Commercialisation',
      pmRoleIntro:
        'Contributed to shaping VisionInc’s product strategy and commercial proposition by translating technical capabilities into a clearly defined enterprise video-intelligence product.',
      pmContributions: [
        {
          title: 'Product Strategy & Definition',
          points: [
            'Defined product vision, positioning and value proposition.',
            'Structured product capabilities into five detection categories.',
            'Connected technical features with customer problems and business outcomes.',
            'Distinguished current capabilities from future roadmap opportunities.',
          ],
        },
        {
          title: 'Market & Competitive Intelligence',
          points: [
            'Evaluated relevant competitors and market positioning.',
            'Identified differentiation opportunities and product gaps.',
            'Established focus on India’s MSME and mid-market segments.',
          ],
        },
        {
          title: 'Product Commercialisation',
          points: [
            'Structured Starter, Mid-Market and Enterprise packages.',
            'Developed the platform-plus-per-camera pricing proposition.',
            'Connected product capabilities with customer segments and commercial opportunities.',
          ],
        },
        {
          title: 'Business Value & ROI Framework',
          points: [
            'Translated product features into measurable business benefits.',
            'Defined pilot KPIs and before-and-after measurement frameworks.',
            'Established a value narrative around safety, security, productivity and operational efficiency.',
          ],
        },
        {
          title: 'Product Roadmap & Strategic Direction',
          points: [
            'Identified opportunities for advanced visual intelligence and autonomous monitoring.',
            'Highlighted validation requirements around accuracy, scalability, privacy and enterprise readiness.',
          ],
        },
      ],
      businessImpactMatrix: [
        { dimension: 'Product Strategy', contribution: 'Structured product vision and capabilities', impact: 'Clearer product direction' },
        { dimension: 'Market Positioning', contribution: 'Competitive analysis and differentiation', impact: 'Stronger market proposition' },
        { dimension: 'Commercialisation', contribution: 'Pricing and packaging framework', impact: 'Improved sales readiness' },
        { dimension: 'Customer Value', contribution: 'ROI framework and pilot KPIs', impact: 'Value-based customer conversations' },
        { dimension: 'Product Governance', contribution: 'Identified gaps and validation requirements', impact: 'Better prioritisation and reduced overpromising' },
      ],
      impactNote:
        'Overall Impact: Helped establish the foundation for transitioning VisionInc from a technical computer-vision solution into a structured, commercially positioned enterprise product. Revenue growth, customer acquisition, adoption and realised ROI have not been attributed without supporting business data.',
      preReleasePriorities: [
        { area: 'Product Capabilities', priority: 'Confirm production readiness of all detection categories' },
        { area: 'AI Performance', priority: 'Establish accuracy and false-positive benchmarks' },
        { area: 'Scalability', priority: 'Validate camera capacity and processing performance' },
        { area: 'Commercial Model', priority: 'Finalise pricing, modules and package boundaries' },
        { area: 'Enterprise Readiness', priority: 'Confirm SLA, cloud, hybrid and on-premises options' },
        { area: 'Privacy & Security', priority: 'Finalise face-recognition consent and security documentation' },
        { area: 'Product Roadmap', priority: 'Separate production capabilities from future commitments' },
      ],
      executivePrinciples: [
        { title: 'Leverage Existing Infrastructure', detail: 'Add intelligence without replacing cameras.' },
        { title: 'Automate Monitoring', detail: 'Reduce dependence on continuous manual observation.' },
        { title: 'Respond Faster', detail: 'Deliver actionable alerts with visual evidence.' },
        { title: 'Unify Operations', detail: 'Bring safety, security, compliance and operations together.' },
        { title: 'Scale Economically', detail: 'Expand through a flexible subscription model.' },
      ],
      strategicVisionHeadline: 'From Cameras That Record to Cameras That Understand.',
      strategicVisionSubline: 'See More. Respond Faster. Operate Smarter. — VisionInc | CoreOps.AI',
    },
  },
  {
    slug: 'orchestrationai',
    name: 'OrchestrationAI',
    tagline: 'Modular, Cloud-Agnostic Enterprise Agentic AI Platform',
    category: 'Enterprise Agentic AI · Banking & Regulated Enterprises',
    ownershipRole: 'Led',
    roleEditableHint: 'Verified Product Brief · Owner: Gagandeep (AI Product Manager)',
    shortSummary:
      'Modular, cloud-agnostic Agentic AI platform that automates complex enterprise workflows through intelligent, rule-driven AI agents with built-in governance, security, and auditability across 6 Epics, 18 Features, and 63 Components.',
    vision:
      'Enable enterprises to automate complex business journeys through governed, scalable and business-controlled Agentic AI—combining controlled autonomy, business ownership of rules, trust by design, and multi-use-case scalability.',
    problemStatement:
      'Banks and regulated enterprises struggle with manual disconnected workflows, unpredictable AI behaviour in regulated environments, repetitive sequential data capture, business rules hardcoded in engineering silos, inconsistent compliance/auditability, and high enterprise integration effort.',
    features: [
      'Enterprise SDK: Standardized authentication, security, encryption, governance, and observability reducing engineering duplication',
      'Agentic Orchestration: Multi-agent coordination, deterministic playbooks, KillSwitch controls, and governed task execution',
      'Conversational Data Capture: Intake Agent and Update Agent enabling non-sequential multi-field capture in a single interaction',
      'Dynamic UI Rendering: Declarative JSON UI generating consistent, rule-driven screens without hardcoded frontend changes',
      'Business Rule Governance: Business-owned rules, evidence-based validation, and complete audit traceability',
      'Exception & Error Management: Centralized error registry and standardized diagnostics across omnichannel enterprise journeys',
    ],
    architectureLayers: [
      { layer: 'Interaction & Orchestration', nodes: ['Omnichannel (Web / WhatsApp / Mobile)', 'Multi-Agent Playbooks', 'Intake & Update Agents'] },
      { layer: 'AI, Rules & Knowledge', nodes: ['Agentic RAG', 'Business-Owned Rules', 'KillSwitch & Governance Agent', 'LLM Gateway & Guardrails'] },
      { layer: 'Cognitive & Model Ops', nodes: ['Bedrock / Azure OpenAI / Vertex AI', 'Throttling & FinOps', 'Ontology & Features'] },
      { layer: 'Data, Integration & Process', nodes: ['Enterprise APIs & Pipelines', 'DevSecOps / MLOps / FinOps', 'OpenTelemetry & Opik'] },
      { layer: 'Multi-Cloud & Security', nodes: ['AWS / Azure / GCP', 'Cognito / Entra ID / OPA', 'RBAC / ABAC & PII Masking'] },
      { layer: 'Systems of Record & External', nodes: ['Core Banking / LMS / CBS', 'UIDAI / NSDL / CKYC', 'NPCI eNACH / Credit Bureaus'] },
    ],
    techStack: [
      'AWS Bedrock / Azure OpenAI / Vertex AI',
      'AWS Cognito & Entra ID',
      'RBAC / ABAC & OPA',
      'OpenTelemetry & Opik',
      'KillSwitch & Governance Agent',
      'Docker & Kubernetes',
      'Prometheus & Grafana',
      'UIDAI / NSDL / CKYC / eNACH',
    ],
    contributions: [
      'Product Ownership (AI Product Manager): Owned strategy, architecture alignment, governance framework, and enterprise roadmap across 6 Epics, 18 Features, and 63 Components.',
      'Regulated BFSI Delivery: Shaped rule-driven multi-agent orchestration for Gold Loan Origination, Digital Onboarding, KYC, Account Opening, and Compliance Validation.',
      'Enterprise Governance & Trust: Embedded KillSwitch, Open Policy Agent (RBAC/ABAC), PII masking, OpenTelemetry/Opik observability, and GDPR/CCPA/HIPAA/DORA/Basel III alignment.',
    ],
    businessImpact: [
      { metric: '~18× Faster Turnaround (Measured)', label: 'AU Small Finance Bank — Gold Loan' },
      { metric: '9 AI Agents · 8 State Machines', label: 'Production Agentic Scale' },
      { metric: '100% Audit Trace & SDK Review', label: 'Governance Policy Target' },
    ],
    orchestrationBrief: {
      owner: 'Gagandeep — AI Product Manager',
      industry: 'Banking, Financial Services & Regulated Enterprises',
      audience: 'Leadership, Business, Product, Sales, Delivery & Compliance',
      coreArchChain: ['Use Cases', 'Agents', 'Tools'],
      stats: [
        { value: '6', label: 'Core Epics' },
        { value: '18', label: 'Features' },
        { value: '63', label: 'Components' },
        { value: '12', label: 'Architecture Layers' },
      ],
      problems: [
        { title: 'Operational Inefficiency', detail: 'Manual processes and disconnected systems.' },
        { title: 'Unpredictable AI', detail: 'Uncontrolled AI behaviour in regulated environments.' },
        { title: 'Repetitive Conversations', detail: 'Sequential and fragmented data capture.' },
        { title: 'Limited Business Control', detail: 'Business rules embedded in code.' },
        { title: 'Governance Gaps', detail: 'Inconsistent security, compliance and auditability.' },
        { title: 'Integration Complexity', detail: 'High engineering effort for enterprise integrations.' },
      ],
      visionPillars: [
        { title: 'Controlled Autonomy', detail: 'AI agents operate within predefined boundaries.' },
        { title: 'Business Ownership', detail: 'Business teams govern workflow rules.' },
        { title: 'Trust by Design', detail: 'Every action is observable and auditable.' },
        { title: 'Scalability', detail: 'Reusable capabilities across enterprise use cases.' },
      ],
      targetUsers: [
        { user: 'Banks & Financial Institutions', requirement: 'Compliant workflow automation' },
        { user: 'Business & Product Owners', requirement: 'Business-controlled rules' },
        { user: 'Compliance & Risk Teams', requirement: 'Governance and auditability' },
        { user: 'AI & Platform Engineers', requirement: 'Reusable SDK and integrations' },
        { user: 'Operations Teams', requirement: 'Reduced manual intervention' },
        { user: 'CXOs & Leadership', requirement: 'Business efficiency and visibility' },
        { user: 'End Customers', requirement: 'Faster, simpler journeys' },
      ],
      priorityUseCases: [
        'Gold Loan Origination',
        'Digital Onboarding',
        'KYC',
        'Account Opening',
        'Loan Origination',
        'Compliance Validation',
      ],
      coreEpics: [
        { epic: '1. Enterprise SDK', capabilities: 'Authentication, security, encryption, governance and observability' },
        { epic: '2. Agentic Orchestration', capabilities: 'Multi-agent coordination, playbooks and task execution' },
        { epic: '3. Conversational Data Capture', capabilities: 'Intake Agent, Update Agent and non-sequential capture' },
        { epic: '4. Dynamic UI Rendering', capabilities: 'Declarative JSON UI and rule-driven screens' },
        { epic: '5. Business Rule Governance', capabilities: 'Business-owned rules, validation and audit traceability' },
        { epic: '6. Exception & Error Management', capabilities: 'Centralized error registry and standardized diagnostics' },
      ],
      howItWorks: [
        { step: '01', actor: 'Customer / Employee', detail: 'Web · WhatsApp · Mobile omnichannel entry via the Interaction Layer.' },
        { step: '02', actor: 'Intake Agent', detail: 'Reads business rules and requests required information.' },
        { step: '03', actor: 'Update Agent', detail: 'Extracts, validates and maps customer inputs non-sequentially.' },
        { step: '04', actor: 'Governance & Confirmation', detail: 'Enforces policy rules and sensitive data validation.' },
        { step: '05', actor: 'Tools & Enterprise Systems', detail: 'Executes approved actions and updates enterprise records.' },
        { step: '06', actor: 'Orchestrator', detail: 'Progresses deterministically to the next business rule.' },
      ],
      howItWorksFooter: 'Continuous Control Plane: Governance · KillSwitch · Observability · Audit Trail',
      platformArchitecture: [
        { layer: 'Interaction', capabilities: 'Multimodal and omnichannel experience' },
        { layer: 'Multi-Agent Collaboration', capabilities: 'Orchestration, playbooks and dispatch' },
        { layer: 'AI & Agent Services', capabilities: 'Agents, tools and KillSwitch' },
        { layer: 'Knowledge & Rules', capabilities: 'Agentic RAG, enterprise knowledge and business rules' },
        { layer: 'Model Operations', capabilities: 'LLM endpoints, throttling and capacity' },
        { layer: 'Data Intelligence', capabilities: 'Ontology, features and training' },
        { layer: 'Cognitive', capabilities: 'LLMs and ML models' },
        { layer: 'Data Integration', capabilities: 'APIs, pipelines and data quality' },
        { layer: 'Process Services', capabilities: 'DevSecOps, MLOps, FinOps and testing' },
        { layer: 'Multi-Cloud Platform', capabilities: 'Security, hosting and observability' },
        { layer: 'Systems of Record', capabilities: 'Operational and analytical data' },
        { layer: 'External Sources', capabilities: 'Credit bureaus, regulators and market feeds' },
      ],
      governanceControls: [
        { area: 'Authentication', detail: 'AWS Cognito, Microsoft Entra ID, JWT and API keys.' },
        { area: 'Authorization', detail: 'RBAC, ABAC and Open Policy Agent.' },
        { area: 'AI Governance', detail: 'LLM Gateway, PII masking and guardrails.' },
        { area: 'Risk Management', detail: 'KillSwitch and Governance Agent.' },
        { area: 'Observability', detail: 'OpenTelemetry and Opik.' },
        { area: 'Data Security', detail: 'Encryption and malware scanning.' },
        { area: 'Regulatory Alignment', detail: 'GDPR, CCPA, HIPAA, DORA and Basel III.' },
      ],
      nineGovernancePillars: [
        'Transparency',
        'Accountability',
        'Fairness',
        'Privacy',
        'Compliance',
        'Explainability',
        'Reliability',
        'Risk Management',
        'Human Oversight',
      ],
      deploymentOptions: [
        { infra: 'Cloud', platforms: 'AWS, Azure, GCP' },
        { infra: 'LLM Providers', platforms: 'Bedrock, Azure OpenAI, Vertex AI' },
        { infra: 'Containerization', platforms: 'Docker, Kubernetes' },
        { infra: 'Storage', platforms: 'S3, Azure Blob, Cloud Storage, MinIO' },
        { infra: 'Monitoring', platforms: 'Prometheus, Grafana, OpenTelemetry' },
        { infra: 'Hosting', platforms: 'Cloud, Hybrid, On-Premises' },
      ],
      differentiators: [
        { title: 'Governance by Design', detail: 'Security and compliance embedded within the platform.' },
        { title: 'Rule-Driven Agents', detail: 'Predictable and auditable AI execution.' },
        { title: 'Non-Sequential Capture', detail: 'Multiple data fields in a single interaction.' },
        { title: 'Business-Owned Rules', detail: 'Configurable business logic without unnecessary code releases.' },
        { title: 'Declarative UI', detail: 'Consistent, rule-driven screen rendering.' },
        { title: 'Reusable SDK', detail: 'Reduced engineering duplication.' },
        { title: 'Cloud & Model Agnostic', detail: 'Reduced vendor dependency.' },
      ],
      customerSuccess: {
        client: 'AU Small Finance Bank',
        useCase: 'Gold Loan Origination',
        metrics: [
          { value: '~18×', label: 'Faster turnaround' },
          { value: '9', label: 'AI agents' },
          { value: '8', label: 'State machines' },
        ],
        integrations: ['UIDAI', 'NSDL', 'CKYC', 'NPCI eNACH', 'Aadhaar eSign', 'RBI KFS'],
        outcome: 'Approximately 18× improvement in turnaround time at the reference client.',
      },
      businessValue: [
        { driver: 'Efficiency', impact: 'Faster processing' },
        { driver: 'Customer Experience', impact: 'Fewer repetitive questions' },
        { driver: 'Compliance', impact: 'Auditable, policy-driven workflows' },
        { driver: 'Productivity', impact: 'Reusable agents, tools and SDK' },
        { driver: 'Security', impact: 'Protected data and controlled access' },
        { driver: 'Scalability', impact: 'Multi-use-case deployment' },
        { driver: 'Cost Optimization', impact: 'Reduced duplication and AI cost visibility' },
        { driver: 'Business Agility', impact: 'Configurable business rules' },
      ],
      successMetrics: [
        { kpi: 'Turnaround Time', status: '~18× improvement — Measured' },
        { kpi: 'Journey Completion Rate', status: 'TBD' },
        { kpi: 'Repeat Question Rate', status: 'TBD' },
        { kpi: 'Autonomous Task Completion', status: 'TBD' },
        { kpi: 'Human Escalation Rate', status: 'TBD' },
        { kpi: 'Audit Trace Coverage', status: '100% policy target' },
        { kpi: 'SDK Production Review', status: '100% policy target' },
        { kpi: 'Mean Time to Diagnose', status: 'TBD' },
        { kpi: 'Cost per Interaction', status: 'TBD' },
      ],
      risksAndMitigation: [
        { risk: 'AI Hallucination', mitigation: 'Evidence-based extraction' },
        { risk: 'Incorrect Data Updates', mitigation: 'Confirmation policies' },
        { risk: 'Sensitive Data Exposure', mitigation: 'PII masking and encryption' },
        { risk: 'Agent Scope Violation', mitigation: 'RBAC, ABAC and KillSwitch' },
        { risk: 'Uncontrolled AI Costs', mitigation: 'Throttling and FinOps' },
        { risk: 'Ambiguous Business Rules', mitigation: 'Standardized authoring guidelines' },
      ],
      knownGaps: [
        'Business rule data-source definitions.',
        'Field-level validation framework.',
        'Declaration Form structure.',
        'Generalized identity management.',
        'Intake and Update Agent coordination.',
        'Confidence thresholds for automatic updates.',
      ],
      roadmapOpportunities: [
        'Enterprise identity management.',
        'Public error documentation portal.',
        'Enhanced observability.',
        'Advanced business rule governance.',
        'Improved multi-agent coordination.',
      ],
      productSummary: [
        { label: 'What', detail: 'Enterprise Agentic AI Orchestration Platform.' },
        { label: 'Who', detail: 'Banks and regulated enterprises.' },
        { label: 'Why', detail: 'Automate complex, compliance-intensive workflows.' },
        { label: 'How', detail: 'Business rules, specialized AI agents and enterprise tools.' },
        { label: 'Differentiation', detail: 'Governed, deterministic and cloud-agnostic AI.' },
        { label: 'Proven Impact', detail: '~18× faster turnaround at AU Small Finance Bank.' },
      ],
    },
  },
  {
    slug: 'code-renew',
    name: 'Code Renew',
    tagline: 'Vendor-Neutral Evidence & Verification Platform for Legacy Modernization',
    category: 'AI Code Modernization & Legacy Verification',
    ownershipRole: 'Led',
    roleEditableHint: 'Verified Product Overview & Leadership Ownership',
    shortSummary:
      'Vendor-neutral evidence and verification platform that discovers legacy application behaviour, establishes a verified baseline, and proves whether modernized applications behave equivalently. Evidence before conversion. Verification before go-live.',
    vision:
      'Evidence before conversion. Verification before go-live. Compete on evidence quality, independent verification, speed to proof, and enterprise trust—rather than commodity code conversion.',
    problemStatement:
      'Legacy modernization programmes struggle with unknown application behaviour buried in aging code, assumption-driven estimates, hard-to-revive runtimes, blind code conversions without a verified behavioural baseline, security/data exposure risks, uncontrolled AI, stale evidence, and fragmented validation across disconnected tools.',
    features: [
      'Code Discovery & Behavioural Intelligence: Ingest repositories, map languages/dependencies, and extract business rules, workflows, screens, and data usage',
      'Evidence-Based Estimation & Planning: Generate calibrated modernization estimates refined using actual delivery data',
      'Isolated Legacy Revival & Governed Data Access: Safely execute legacy applications in isolated environments with masked, read-only data access',
      'UI Reconstruction & Behavioural Validation: Rebuild legacy screens and record, test, replay, and compare old-versus-new application behaviour',
      'Controlled AI Orchestration & Ecosystem Integration: Enforce human approvals, output limits, optional no-external-LLM mode, and portable signed evidence bundles via MCP and APIs',
      'Evidence-Backed Transformation Engine (Future Capability): Generate replacement modules grounded in verified behavioural baselines',
    ],
    architectureLayers: [
      { layer: '1. Intake & Understanding', nodes: ['E-01 Discovery', 'E-02 Behavioural Intelligence', 'E-03 Estimation'] },
      { layer: '2. Runtime Proof', nodes: ['E-04 Legacy Revival', 'E-05 Data Governance', 'E-06 UI Reconstruction'] },
      { layer: '3. Verification & Generation', nodes: ['E-07 Validation & Testing', 'E-09 Transformation'] },
      { layer: '4. Intelligence & Ecosystem', nodes: ['E-08 AI & Orchestration', 'E-10 Integration (MCP & APIs)'] },
      { layer: '5. Trust, Platform & Adoption', nodes: ['E-11 Security', 'E-12 Reliability', 'E-13 Commercial Packaging'] },
    ],
    techStack: [
      'Repository & Dependency Analysis',
      'Behavioural Intelligence',
      'Isolated Legacy Revival',
      'Masked Read-Only Data Access',
      'Record & Replay Validation',
      'Signed Evidence Bundles',
      'MCP & REST APIs',
      'Controlled / No-External-LLM AI',
    ],
    contributions: [
      'Product Strategy & Positioning: Shaped Code Renew as an evidence-first modernization platform, differentiating it from conventional code-conversion tools.',
      'Product Definition & Architecture: Translated legacy modernization problems into a 5-layer, 13-epic capability framework covering discovery, behavioural intelligence, estimation, revival, governance, UI reconstruction, and validation.',
      'AI Governance, Security & Competitive Strategy: Embedded controlled AI execution, human approvals, isolated environments, read-only data access, and competitive positioning around independent verification and enterprise trust.',
      'Product Roadmap & Prioritization: Identified capability gaps, future enhancements, and clear scope boundaries between current functionality and planned transformation capabilities.',
    ],
    businessImpact: [
      { metric: 'Cost Predictability & Lower Rework', label: 'Modernization Cost' },
      { metric: 'Accelerated Discovery & Planning', label: 'Delivery Efficiency' },
      { metric: 'Pre-Go-Live Behavioural Equivalence', label: 'Quality Assurance & Risk Reduction' },
    ],
    codeRenewBrief: {
      oneLiner:
        'Code Renew is a vendor-neutral evidence and verification platform that discovers legacy application behaviour, establishes a verified baseline, and proves whether modernized applications behave equivalently.',
      positioning: 'Evidence before conversion. Verification before go-live.',
      stats: [
        { value: '5', label: 'Architecture Layers' },
        { value: '13', label: 'Product Epics' },
        { value: '10', label: 'Core Capabilities' },
        { value: '8', label: 'Stakeholder Groups' },
      ],
      problems: [
        { title: 'Unknown Application Behaviour', detail: 'Business rules and workflows are buried in legacy code.' },
        { title: 'Unreliable Estimates', detail: 'Modernization effort is based on assumptions rather than evidence.' },
        { title: 'Legacy Runtime Challenges', detail: 'Existing applications are difficult to revive and execute safely.' },
        { title: 'Lack of Equivalence Proof', detail: 'No reliable evidence that replacement applications behave like the original.' },
        { title: 'Blind Code Conversion', detail: 'Conversion tools lack a verified behavioural baseline.' },
        { title: 'Security Risks', detail: 'Executing client code and accessing sensitive data create security concerns.' },
        { title: 'Uncontrolled AI', detail: 'Insufficient transparency, governance and execution controls.' },
        { title: 'Evidence Staleness', detail: 'Evidence becomes outdated during long modernization programmes.' },
        { title: 'Fragmented Validation', detail: 'Testing, decisions and approvals are scattered across multiple tools.' },
      ],
      customerSegments: [
        { segment: 'Large Enterprises', detail: 'Banking, insurance, financial services, public sector, healthcare and telecom.' },
        { segment: 'System Integrators', detail: 'IT consulting and modernization service providers.' },
        { segment: 'Technology Partners', detail: 'Modernization platforms, AI agents and technology ecosystems.' },
      ],
      keyUsers: [
        'Executive Sponsors',
        'Enterprise and Solution Architects',
        'Project and Delivery Managers',
        'Software Engineers',
        'QA and Validation Leads',
        'Security and Compliance Officers',
        'Bid Managers',
        'Business SMEs',
        'Platform Administrators',
        'Auditors and Partner Integrators',
      ],
      valuePropositionTable: [
        { stakeholder: 'Executive Sponsors', value: 'Evidence-based modernization decisions with cost and risk visibility.' },
        { stakeholder: 'Architects', value: 'Traceable business rules, workflows and dependencies.' },
        { stakeholder: 'Engineering Teams', value: 'Source-linked specifications and reduced discovery effort.' },
        { stakeholder: 'QA Teams', value: 'Record, replay and compare application behaviour.' },
        { stakeholder: 'Security Teams', value: 'Isolation, masking, audit and deployment controls.' },
        { stakeholder: 'System Integrators', value: 'Repeatable assessments, estimates and evidence-backed proposals.' },
        { stakeholder: 'Auditors', value: 'Signed, tamper-evident verification reports.' },
        { stakeholder: 'Technology Partners', value: 'Portable evidence through MCP and APIs.' },
      ],
      solutionCapabilities: [
        { capability: 'Code Discovery', functionality: 'Ingest repositories and identify languages, frameworks and dependencies.' },
        { capability: 'Behavioural Intelligence', functionality: 'Extract business rules, workflows, screens and data usage.' },
        { capability: 'Estimation & Planning', functionality: 'Generate evidence-based modernization estimates.' },
        { capability: 'Legacy Revival', functionality: 'Execute applications in isolated environments.' },
        { capability: 'Governed Data Access', functionality: 'Provide masked, read-only access to legacy data.' },
        { capability: 'UI Reconstruction', functionality: 'Rebuild legacy screens using modern components.' },
        { capability: 'Behavioural Validation', functionality: 'Record, test, replay and compare old-versus-new behaviour.' },
        { capability: 'AI Orchestration', functionality: 'Enable controlled AI assistance with human approvals.' },
        { capability: 'Integration & Ecosystem', functionality: 'Share evidence through signed bundles, MCP and APIs.' },
        { capability: 'Transformation Engine', functionality: 'Generate replacement modules using verified evidence (future capability).' },
      ],
      architectureTable: [
        {
          layer: 'Intake & Understanding',
          epics: 'E-01 Discovery, E-02 Behavioural Intelligence, E-03 Estimation',
          purpose: 'Understand application structure, behaviour and effort.',
        },
        {
          layer: 'Runtime Proof',
          epics: 'E-04 Legacy Revival, E-05 Data Governance, E-06 UI Reconstruction',
          purpose: 'Revive applications and establish runtime proof.',
        },
        {
          layer: 'Verification & Generation',
          epics: 'E-07 Validation & Testing, E-09 Transformation',
          purpose: 'Verify equivalence and enable transformation.',
        },
        {
          layer: 'Intelligence & Ecosystem',
          epics: 'E-08 AI & Orchestration, E-10 Integration',
          purpose: 'Enable governed AI and ecosystem connectivity.',
        },
        {
          layer: 'Trust, Platform & Adoption',
          epics: 'E-11 Security, E-12 Reliability, E-13 Commercial Packaging',
          purpose: 'Ensure enterprise readiness and scalability.',
        },
      ],
      differentiators: [
        { title: 'Evidence Before Conversion', detail: 'Establish a verified baseline before modernization.' },
        { title: 'Legacy Revival', detail: 'Safely execute legacy applications in isolated environments.' },
        { title: 'Governed Data Access', detail: 'Access real application data with masking and controls.' },
        { title: 'Calibrated Estimation', detail: 'Generate estimates refined using actual delivery data.' },
        { title: 'Independent Verification', detail: 'Separate validation from code conversion.' },
        { title: 'Signed Evidence', detail: 'Produce traceable, tamper-evident verification reports.' },
        { title: 'Controlled AI', detail: 'Enforce output limits, human approvals and no-external-LLM mode.' },
      ],
      competitors: [
        { competitor: 'AWS Transform', capabilities: 'Agentic modernization, assessment and transformation.' },
        { competitor: 'Google Cloud', capabilities: 'Mainframe modernization, code transformation and Dual Run.' },
        { competitor: 'Mechanical Orchard', capabilities: 'Behaviour-first modernization and equivalence checking.' },
        { competitor: 'IBM watsonx Code Assistant', capabilities: 'Mainframe understanding, refactoring and validation.' },
        { competitor: 'CAST', capabilities: 'Application intelligence and dependency analysis.' },
        { competitor: 'vFunction', capabilities: 'Architectural observability and AI-guided refactoring.' },
        { competitor: 'Moderne / OpenRewrite', capabilities: 'Automated code refactoring and modernization.' },
        { competitor: 'TCS, Infosys, HCLTech, Wipro', capabilities: 'Enterprise modernization services and AI platforms.' },
      ],
      strategicPositioning:
        'Code Renew competes on evidence quality, independent verification, speed to proof and enterprise trust—not commodity code conversion.',
      myContributions: [
        {
          title: 'Product Strategy & Positioning',
          detail: 'Shaped Code Renew as an evidence-first modernization platform, differentiating it from conventional code-conversion tools.',
        },
        {
          title: 'Product Definition',
          detail: 'Translated the modernization problem into a structured product vision, capabilities, target users and value propositions.',
        },
        {
          title: 'Product Architecture',
          detail: 'Organized the solution into five functional layers and 13 epics, establishing a clear capability framework.',
        },
        {
          title: 'Requirements & Scope',
          detail: 'Structured functional capabilities across code discovery, behavioural intelligence, estimation, legacy revival, data governance, UI reconstruction and validation.',
        },
        {
          title: 'AI Governance & Security',
          detail: 'Incorporated controlled AI execution, human approvals, isolated environments, read-only data access and enterprise security considerations.',
        },
        {
          title: 'Competitive Strategy',
          detail: 'Evaluated the competitive landscape and identified differentiation opportunities around independent verification, evidence quality and enterprise trust.',
        },
        {
          title: 'Product Roadmap & Prioritization',
          detail: 'Identified capability gaps, future enhancements and the distinction between current functionality and planned transformation capabilities.',
        },
      ],
      strategicBusinessImpact: [
        { dimension: 'Modernization Cost', impact: 'Reduce estimation uncertainty, avoid unnecessary rework and improve cost predictability.' },
        { dimension: 'Delivery Efficiency', impact: 'Accelerate application discovery, assessment and modernization planning.' },
        { dimension: 'Quality Assurance', impact: 'Establish behavioural baselines to identify functional gaps before go-live.' },
        { dimension: 'Risk Reduction', impact: 'Protect legacy systems through isolated execution, read-only data access and governed AI.' },
        { dimension: 'Stakeholder Alignment', impact: 'Enable decisions through working application previews and traceable evidence.' },
        { dimension: 'Commercial Effectiveness', impact: 'Support more defensible project estimates, proposals and modernization bids.' },
        { dimension: 'Enterprise Readiness', impact: 'Strengthen security, governance, auditability and integration capabilities.' },
      ],
      measurementFramework: [
        'Estimation accuracy and variance against actual delivery effort.',
        'Reduction in manual discovery and analysis hours.',
        'Reduction in rework caused by missed business rules.',
        'Time taken to reach an approved modernization scope.',
        'Behavioural test coverage and equivalence validation.',
        'Reduction in post-modernization defects.',
        'Proposal conversion rate and modernization project profitability.',
      ],
    },
  },
  {
    slug: 'machineops',
    name: 'MachineOps',
    tagline: 'Cloud-Neutral Enterprise MLOps Platform',
    category: 'Enterprise MLOps & Production AI Lifecycle',
    ownershipRole: 'Led',
    roleEditableHint: 'Verified Product Brief & Leadership Ownership',
    shortSummary:
      'Enterprise MLOps platform that enables organisations to build, deploy, manage, monitor and govern machine learning models across AWS, GCP and Azure—while keeping data and compute within the customer’s own cloud infrastructure.',
    vision:
      'Make every enterprise ML model reproducible, governed, monitored and cost-visible. Mission: Enable organisations to operationalise ML models securely and efficiently on infrastructure they own.',
    problemStatement:
      'Enterprise ML teams struggle with fragmented workflows across disconnected tools, cloud-specific operational complexity, limited model lineage and auditability, silent model degradation without proactive drift alerts, security/isolation concerns, and poor cost visibility across teams and projects.',
    features: [
      'Multi-Cloud Infrastructure & Customer-Owned Compute: Unified ML lifecycle management across AWS, GCP and Azure with data and compute staying in customer cloud accounts',
      'Data & Feature Management: Dataset ingestion, profiling, validation, masking, versioning, and reusable ML features',
      'Experiment Management & Model Registry: Reproducible training runs, metric tracking, versioned registry, lineage, and approval gates',
      'Deployment, Serving & CI/CD Pipelines: Automated ML pipelines, controlled environment promotion, endpoint serving, and rapid rollback (target ≤5 minutes)',
      'Closed-Loop Monitoring & ModelOps: Proactive drift detection (target ≥90% recall, ≤5% false alarms), quality monitoring, alerts, and approved retraining',
      'Governance, Audit & FinOps: Tenant isolation, SSO/RBAC, 100% audit evidence coverage, and granular cost attribution across teams, projects, and experiments',
    ],
    architectureLayers: [
      { layer: 'Experience Layer', nodes: ['Web UI', 'REST APIs', 'SDK / CLI Roadmap'] },
      { layer: 'Control Plane', nodes: ['Tenancy & SSO Identity', 'Experiments', 'Model Registry', 'Governance & Approvals'] },
      { layer: 'Orchestration Layer', nodes: ['Apache Airflow', 'Apache Pulsar', 'ML Pipelines', 'Event Management'] },
      { layer: 'Execution Plane (Customer Cloud)', nodes: ['Compute Agents', 'Docker', 'GPU Workloads', 'Apache Spark'] },
      { layer: 'Data Layer', nodes: ['Customer-Owned Storage', 'Dataset Versioning', 'Masking & Validation'] },
      { layer: 'Monitoring Layer', nodes: ['Drift Detection', 'Quality Telemetry', 'Audit Evidence', 'Observability & FinOps'] },
    ],
    techStack: [
      'AWS / GCP / Azure',
      'Apache Airflow',
      'Apache Pulsar',
      'Docker & GPU Workloads',
      'Apache Spark',
      'SSO & Tenant Isolation',
      'Drift & Quality Monitoring',
      'ML FinOps & Cost Attribution',
    ],
    contributions: [
      'Product Strategy & Discovery: Defined vision, cloud-neutral positioning, target personas (regulated enterprises & BFSI lead segment), and competitive differentiation.',
      'Product Roadmap & Prioritisation: Structured 15 epics and prioritised 125 backlog items across P0–P3 classifications.',
      'Requirements, Governance & GTM: Authored requirements, acceptance criteria, release gates, maturity assessments, and sales/solution engineering enablement narratives.',
    ],
    businessImpact: [
      { metric: 'Under 30 Minutes (Proposed Target)', label: 'Time to First Experiment' },
      { metric: '100% Audit · 0 Cross-Tenant Leaks (Target)', label: 'Governance & Isolation' },
      { metric: '≥90% Drift Recall · ≤5 Min Rollback (Target)', label: 'Operational Reliability' },
    ],
    machineOpsBrief: {
      corePromise: 'Simplify enterprise ML operations through security, governance, automation and cost transparency.',
      vision: 'Make every enterprise ML model reproducible, governed, monitored and cost-visible.',
      mission: 'Enable organisations to operationalise ML models securely and efficiently on infrastructure they own.',
      positioning: 'A cloud-neutral, enterprise-grade MLOps platform for managing the complete ML lifecycle.',
      stats: [
        { value: '15', label: 'Product Epics' },
        { value: '125', label: 'Prioritised Items (P0–P3)' },
        { value: '3', label: 'Major Clouds (AWS/GCP/Azure)' },
        { value: '10', label: 'Core Capabilities' },
      ],
      problems: [
        { title: 'Fragmented Workflows', detail: 'Disconnected tools across data, training, deployment and monitoring.' },
        { title: 'Cloud Complexity', detail: 'Different workflows across cloud providers.' },
        { title: 'Governance Gaps', detail: 'Limited model lineage, approvals and auditability.' },
        { title: 'Model Degradation', detail: 'Lack of proactive drift detection and monitoring.' },
        { title: 'Security Risks', detail: 'Concerns around data isolation, access and reliability.' },
        { title: 'Cost Visibility', detail: 'Limited expenditure tracking across teams and projects.' },
      ],
      targetCustomers:
        'Enterprise ML teams across industries, with regulated enterprises and BFSI as the proposed lead segment.',
      personas: [
        { persona: 'Data Scientist / ML Engineer', need: 'Experimentation and model management' },
        { persona: 'MLOps / Platform Engineer', need: 'Deployment, monitoring and rollback' },
        { persona: 'Cloud / DevOps Engineer', need: 'Secure multi-cloud infrastructure' },
        { persona: 'Security / Compliance Officer', need: 'Governance and audit evidence' },
        { persona: 'Head of AI / ML Platform Owner', need: 'Enterprise ML visibility' },
        { persona: 'FinOps Manager', need: 'Cost optimisation' },
        { persona: 'CISO / Enterprise Buyer', need: 'Security and operational assurance' },
      ],
      capabilities: [
        { capability: 'Multi-Cloud Infrastructure', functionality: 'AWS, GCP and Azure management' },
        { capability: 'Data Management', functionality: 'Data ingestion, validation and versioning' },
        { capability: 'Experiment Management', functionality: 'Training, tracking and reproducibility' },
        { capability: 'Model Registry & Lineage', functionality: 'Model versioning, traceability and approvals' },
        { capability: 'Deployment & Serving', functionality: 'Model deployment, endpoints and rollback' },
        { capability: 'Monitoring & ModelOps', functionality: 'Drift detection, quality monitoring and alerts' },
        { capability: 'Governance & Audit', functionality: 'Access controls, approvals and audit trails' },
        { capability: 'Cost Management & FinOps', functionality: 'Cost attribution, budgets and utilisation' },
        { capability: 'Pipelines & CI/CD', functionality: 'ML workflow automation' },
        { capability: 'Feature Management', functionality: 'Reusable ML features' },
      ],
      differentiators: [
        { title: 'Customer-Owned Infrastructure', detail: 'Data and compute remain in customer cloud accounts.' },
        { title: 'Trust by Design', detail: 'Tenant isolation, least-privilege access and secure execution.' },
        { title: 'Governance by Default', detail: 'Model lineage, approvals and audit-ready evidence.' },
        { title: 'Cloud-Neutral Operations', detail: 'Consistent workflows across cloud providers.' },
        { title: 'Closed-Loop ModelOps', detail: 'Monitoring, alerts, approved retraining and rollback.' },
        { title: 'Cost Transparency', detail: 'Visibility across projects, teams and experiments.' },
      ],
      differentiatorNote: 'Differentiators are hypotheses until independently validated.',
      userJourney: [
        { step: '01', title: 'Access & Onboarding', detail: 'SSO, organisation, projects and cloud connectivity.' },
        { step: '02', title: 'Data Management', detail: 'Ingest, profile, validate, mask and version datasets.' },
        { step: '03', title: 'Experiment & Training', detail: 'Execute experiments, track metrics and reproduce results.' },
        { step: '04', title: 'Model Registry & Governance', detail: 'Register, validate, approve and track models.' },
        { step: '05', title: 'Deployment & Serving', detail: 'Deploy models through controlled environments.' },
        { step: '06', title: 'Monitoring & Operations', detail: 'Detect drift, monitor quality and generate alerts.' },
        { step: '07', title: 'Audit & Cost Management', detail: 'Generate governance evidence and track expenditure.' },
      ],
      architectureModel: 'Control Plane + Customer-Cloud Execution Plane',
      architectureDetailLayers: [
        { layer: 'Experience Layer', detail: 'Web UI, REST APIs and SDK/CLI roadmap.' },
        { layer: 'Control Plane', detail: 'Tenancy, identity, experiments, registry and governance.' },
        { layer: 'Orchestration Layer', detail: 'Airflow, Pulsar, pipelines and event management.' },
        { layer: 'Execution Plane', detail: 'Compute agents, Docker, GPU workloads and Spark.' },
        { layer: 'Data Layer', detail: 'Customer-owned storage and dataset versions.' },
        { layer: 'Monitoring Layer', detail: 'Drift, quality, audit and observability.' },
      ],
      deploymentNote:
        'AWS, GCP and Azure, with a hosted control plane and customer-owned compute. Private, on-premises and air-gapped deployments are future options.',
      competitors: [
        { category: 'Cloud-native MLOps', competitors: 'AWS SageMaker, Google Vertex AI, Azure ML' },
        { category: 'Data & AI Platforms', competitors: 'Databricks' },
        { category: 'AI Governance', competitors: 'DataRobot' },
        { category: 'Cloud-neutral MLOps', competitors: 'TrueFoundry' },
        { category: 'Open Source', competitors: 'MLflow, Kubeflow' },
      ],
      competitivePositioning:
        'Differentiate through independently verified security, governance, lifecycle completeness and cost transparency—not multi-cloud capability alone.',
      pmContributions: [
        { title: 'Product Strategy', detail: 'Defined product vision, positioning, value proposition and target personas.' },
        { title: 'Product Discovery', detail: 'Evaluated customer problems, market opportunities and competitor capabilities.' },
        { title: 'Product Roadmap & Prioritisation', detail: 'Structured 15 epics and prioritised 125 backlog items across P0–P3.' },
        { title: 'Requirements Engineering', detail: 'Translated business needs into product requirements, user stories and acceptance criteria.' },
        { title: 'Stakeholder Management', detail: 'Aligned Engineering, AI/ML, DevOps, Security, Compliance and Business teams.' },
        { title: 'Product Governance', detail: 'Established release gates, success metrics, maturity assessments and priorities.' },
        { title: 'GTM Enablement', detail: 'Developed product messaging, differentiation and competitive positioning.' },
      ],
      expectedOutcomes: [
        { title: 'Operational Efficiency', detail: 'Consolidated ML lifecycle and reduced fragmented workflows.' },
        { title: 'Faster Time-to-Value', detail: 'Target first experiment execution in under 30 minutes.' },
        { title: 'Cloud Flexibility', detail: 'Reduced dependency on cloud-specific ML workflows.' },
        { title: 'Risk Reduction', detail: 'Improved security, traceability and governance.' },
        { title: 'Operational Reliability', detail: 'Proactive monitoring, alerts and controlled rollback.' },
        { title: 'Cost Optimisation', detail: 'Improved expenditure visibility and attribution.' },
        { title: 'Enterprise Scalability', detail: 'Foundation for governed enterprise-wide ML adoption.' },
      ],
      successMetrics: [
        { metric: 'Governed Production Models', target: 'Baseline 0; target TBD' },
        { metric: 'Audit Coverage', target: '100%' },
        { metric: 'Cross-Tenant Data Leaks', target: '0' },
        { metric: 'Drift Detector Recall', target: '≥90%' },
        { metric: 'False Alarms', target: '≤5%' },
        { metric: 'Rollback Time', target: '≤5 minutes' },
        { metric: 'Time to First Experiment', target: 'Under 30 minutes' },
        { metric: 'Pilot-to-Paid Conversion', target: 'TBD' },
        { metric: 'Recurring Revenue', target: 'TBD' },
      ],
      metricsNote: 'All targets are proposed; no measured results have been established.',
    },
  },
  {
    slug: 'sapsuite',
    name: 'SAPSUITE',
    tagline: 'AI-Native SAP S/4HANA Transformation Platform',
    category: 'SAP S/4HANA & Enterprise Transformation',
    ownershipRole: 'Led',
    roleEditableHint: 'Editable: Set to Led, Managed, or Contributed',
    shortSummary:
      'AI-native enterprise transformation platform designed to accelerate SAP S/4HANA transformation through intelligent discovery, process optimization, data migration, automated testing, AI-powered operations, and enterprise intelligence under one unified ecosystem.',
    vision:
      'SAPSUITE — The AI-Native Enterprise Platform for SAP Transformation. Discover smarter. Transform faster. Operate intelligently. Bring together 12 specialized products under one unified ecosystem supported by IntelliCore, a shared AI, governance, security, audit, and integration foundation.',
    problemStatement:
      'Enterprise SAP S/4HANA transformations are fragmented across disconnected discovery tools, manual custom-code reviews, risky data migrations, brittle regression testing, and reactive post-go-live operations—leading to cost overruns, delayed cutovers, and under-realized business value.',
    features: [
      'Discover (Stratify): Gain complete visibility into SAP landscapes, as-is processes, custom code, and technical risks',
      'Optimize (OptiFlow): Simplify business processes, score ABAP clean-core readiness, and eliminate unnecessary custom code',
      'Migrate (DataAlign): Accelerate data migration with AI field mapping, cleansing, orchestration, and predictive cutover risk',
      'Validate (QualiTest): Automate test generation, self-healing execution, and risk-based prioritization for SAP release cycles',
      'Operate (AegisOps): Maintain stable, compliant SAP operations via predictive monitoring, AI triage, auto-remediation, and hypercare optimization',
      'Innovate (Cerebra, Autonomix, UnifyX, HireSphere, AccessOne, ResolveX, AskSphere): Extend SAP value through decision intelligence, AI agents, unified data, and ready-to-deploy BTP applications on IntelliCore',
    ],
    architectureLayers: [
      { layer: '01. Discovery & Intelligence', nodes: ['Stratify (SAP Discovery)', 'OptiFlow (Process Intelligence)'] },
      { layer: '02. Migration & Quality', nodes: ['DataAlign (Data Migration)', 'QualiTest (AI Testing)'] },
      { layer: '03. Operations & Compliance', nodes: ['AegisOps (AI Operations & Compliance)'] },
      {
        layer: '04. Enterprise Intelligence & Extensions',
        nodes: ['Cerebra', 'Autonomix', 'UnifyX', 'HireSphere', 'AccessOne', 'ResolveX', 'AskSphere'],
      },
      {
        layer: 'IntelliCore — Shared Platform Foundation',
        nodes: ['Shared AI Layer', 'Governance', 'Security & Human Oversight', 'Unified Audit Log', 'Integration Layer'],
      },
    ],
    techStack: [
      'SAP S/4HANA & BTP',
      'AI Process Mining',
      'ABAP Clean-Core Analysis',
      'AI Data Migration',
      'Self-Healing Test Automation',
      'AIOps & Auto-Remediation',
      'Enterprise AI Agents',
      'SAP Fiori & Conversational AI',
      'IntelliCore Governance & Audit',
    ],
    contributions: [
      '[Editable: Define your product vision, ecosystem architecture, and portfolio strategy ownership for SAPSUITE]',
      '[Editable: Specify how you structured the 12-product hierarchy, epics, roadmap waves, and IntelliCore platform foundation]',
      '[Editable: Highlight enterprise SAP S/4HANA transformation engagements, GTM positioning, or C-suite alignment]',
    ],
    businessImpact: [
      { metric: '[Editable: e.g., X% Faster SAP S/4HANA Discovery-to-Go-Live]', label: 'Transformation Velocity' },
      { metric: '[Editable: e.g., X% Reduction in Custom-Code & Testing Effort]', label: 'Delivery Efficiency' },
      { metric: '[Editable: e.g., X% Improvement in Post-Go-Live Stability & Compliance]', label: 'Operational Resilience' },
    ],
    suiteDetails: {
      hierarchyChain: ['SAPSUITE', 'Products', 'Epics', 'Features', 'Capabilities'],
      hierarchyDefinitions: [
        { level: 'SAPSUITE', description: 'Overall enterprise transformation platform.' },
        { level: 'Products', description: 'Specialized solutions addressing specific business needs.' },
        { level: 'Epics', description: 'Major functional areas or business outcomes within products.' },
        { level: 'Features', description: 'Specific functionalities delivered within each epic.' },
        { level: 'Capabilities', description: 'Detailed technical and functional abilities enabling each feature (not listed here).' },
      ],
      portfolioStats: [
        { value: '1', label: 'Main Product' },
        { value: '12', label: 'Specialized Products' },
        { value: '7', label: 'Epics' },
        { value: '32', label: 'Features' },
        { value: '1', label: 'Shared Foundation' },
      ],
      coreProducts: [
        { num: '01', name: 'Stratify', focus: 'SAP Discovery & Landscape Assessment' },
        { num: '02', name: 'OptiFlow', focus: 'Process Intelligence & Code Analysis' },
        { num: '03', name: 'DataAlign', focus: 'Data Migration & Cutover Orchestration' },
        { num: '04', name: 'QualiTest', focus: 'AI-Powered Test Automation' },
        { num: '05', name: 'AegisOps', focus: 'AI Operations & Compliance' },
      ],
      extensionProducts: [
        { num: '06', name: 'Cerebra', focus: 'Enterprise Decision Intelligence' },
        { num: '07', name: 'Autonomix', focus: 'AI Agent-Based Process Automation' },
        { num: '08', name: 'UnifyX', focus: 'Enterprise Data Integration & Foundation' },
        { num: '09', name: 'HireSphere', focus: 'AI-Powered Talent Acquisition' },
        { num: '10', name: 'AccessOne', focus: 'Digital Gate Entry & Exit Management' },
        { num: '11', name: 'ResolveX', focus: 'Enterprise Service Request Management' },
        { num: '12', name: 'AskSphere', focus: 'Conversational AI for SAP S/4HANA' },
      ],
      sharedFoundation: {
        name: 'IntelliCore',
        focus: 'Shared AI, Governance, Security, Audit & Integration',
      },
      categories: [
        {
          id: 'A',
          code: 'Category A',
          title: 'Discovery & Intelligence',
          keywords: ['Discovery', 'Process Mining', 'Code Analysis', 'Optimization'],
          epics: [
            {
              epicNumber: 'EPIC 1',
              title: 'SAP Discovery & Landscape Assessment',
              productTag: 'Product 01 · Stratify',
              summary:
                'Provides a fact-based understanding of the SAP landscape, business processes and technical risks to establish a reliable transformation roadmap.',
              features: [
                { id: '1.1', name: 'Landscape & Custom-Code Scanning', definition: 'Automatically scans the SAP estate and custom code to accelerate landscape discovery.' },
                { id: '1.2', name: 'AI Process Mining (As-Is)', definition: 'Reconstructs actual business processes to enable evidence-based transformation decisions.' },
                { id: '1.3', name: 'Technical-Debt & Interface Inventory', definition: 'Identifies and scores technical debt and interfaces to expose risks early.' },
                { id: '1.4', name: 'Fit-to-Standard Blueprint & Risk Register', definition: 'Converts discovery findings into a transformation blueprint and prioritized risk register.' },
                { id: '1.5', name: 'Live Dashboard', definition: 'Provides a centralized interactive view of discovery findings and transformation status.' },
              ],
            },
            {
              epicNumber: 'EPIC 2',
              title: 'Process Intelligence & Code Analysis',
              productTag: 'Product 02 · OptiFlow',
              summary:
                'Transforms process and code intelligence into actionable optimization opportunities, helping organizations simplify processes and minimize unnecessary custom code.',
              features: [
                { id: '2.1', name: 'Process Mining from System Logs', definition: 'Analyzes system logs to reconstruct actual process execution and identify inefficiencies.' },
                { id: '2.2', name: 'ABAP Code Quality & Clean-Core Scoring', definition: 'Evaluates code quality and clean-core compliance to prioritize remediation.' },
                { id: '2.3', name: 'Custom-Code Usage Analytics', definition: 'Identifies frequently used and unused custom code to reduce migration effort.' },
                { id: '2.4', name: 'Simplification & Standardization Backlog', definition: 'Generates a prioritized backlog of process and code optimization opportunities.' },
              ],
            },
          ],
        },
        {
          id: 'B',
          code: 'Category B',
          title: 'Migration & Quality',
          keywords: ['Data Migration', 'Transformation', 'Cutover', 'Testing', 'Automation'],
          epics: [
            {
              epicNumber: 'EPIC 3',
              title: 'Data Migration & Cutover Orchestration',
              productTag: 'Product 03 · DataAlign',
              summary:
                'Orchestrates end-to-end data migration using AI-driven mapping, cleansing, validation and execution to minimize migration risks and accelerate SAP transformation.',
              features: [
                { id: '3.1', name: 'AI Field Mapping', definition: 'Automatically recommends mappings between legacy and target SAP data structures.' },
                { id: '3.2', name: 'Data-Quality Profiling & Cleansing', definition: 'Identifies, validates and cleans data defects before migration and go-live.' },
                { id: '3.3', name: 'Migration Orchestration', definition: 'Coordinates migration workflows, dependencies and execution across systems.' },
                { id: '3.4', name: 'Predictive Cutover Risk', definition: 'Predicts cutover duration and potential risks to support informed go/no-go decisions.' },
              ],
            },
            {
              epicNumber: 'EPIC 4',
              title: 'AI-Powered Test Automation',
              productTag: 'Product 04 · QualiTest',
              summary:
                'Automates test creation, prioritization and execution using AI to improve test coverage, reduce manual effort and accelerate SAP release cycles.',
              features: [
                { id: '4.1', name: 'AI Test Generation', definition: 'Automatically generates test scripts using real business process data.' },
                { id: '4.2', name: 'Self-Healing Automation', definition: 'Automatically adapts test automation when application screens or workflows change.' },
                { id: '4.3', name: 'Risk-Based Prioritization', definition: 'Prioritizes test cases based on business criticality, usage and risk.' },
                { id: '4.4', name: 'Test Execution Integration', definition: 'Integrates with existing enterprise testing tools and execution pipelines.' },
              ],
            },
          ],
        },
        {
          id: 'C',
          code: 'Category C',
          title: 'Operations & Compliance',
          keywords: ['Predictive Monitoring', 'AI Triage', 'Auto-Remediation', 'Compliance', 'Hypercare'],
          epics: [
            {
              epicNumber: 'EPIC 5',
              title: 'Post-Go-Live AI Operations & Compliance',
              productTag: 'Product 05 · AegisOps',
              summary:
                'Provides intelligent monitoring, incident management and compliance automation to maintain SAP stability and operational continuity after go-live.',
              features: [
                { id: '5.1', name: 'Predictive Monitoring', definition: 'Detects abnormal system behaviour and potential failures before they impact business operations.' },
                { id: '5.2', name: 'AI Incident Triage & Auto-Remediation', definition: 'Automatically classifies incidents, recommends actions and executes approved fixes.' },
                { id: '5.3', name: 'Automated Compliance Evidence', definition: 'Continuously collects and maintains audit evidence for regulatory and compliance requirements.' },
                { id: '5.4', name: 'Hypercare Optimization', definition: 'Optimizes post-go-live support and accelerates the transition to steady-state operations.' },
              ],
            },
          ],
        },
        {
          id: 'D',
          code: 'Category D',
          title: 'Enterprise Intelligence & Extensions',
          keywords: ['Decision Intelligence', 'AI Agents', 'Data Foundation', 'Enterprise Automation', 'BTP'],
          epics: [
            {
              epicNumber: 'EPIC 6',
              title: 'Enterprise Intelligence & BTP Accelerators',
              productTag: 'Products 06–12 · BTP & Enterprise Extensions',
              summary:
                'Extends SAP transformation value through decision intelligence, AI agents, enterprise data integration and ready-to-deploy business applications.',
              subProducts: [
                {
                  productNumber: 'Product 06',
                  name: 'Cerebra',
                  subtitle: 'Enterprise Decision Intelligence',
                  description: 'Transforms SAP and enterprise data into actionable insights to support faster and better-informed business decisions.',
                  feature: { id: '6.1', name: 'Enterprise Decision Intelligence', definition: 'Provides actionable insights and business intelligence from SAP data.' },
                },
                {
                  productNumber: 'Product 07',
                  name: 'Autonomix',
                  subtitle: 'AI Agent-Based Process Automation',
                  description: 'Uses intelligent AI agents to automate business workflows, execute tasks and reduce manual operational effort.',
                  feature: { id: '6.2', name: 'AI Agent Process Automation', definition: 'Automates routine business processes using AI agents and integrated enterprise tools.' },
                },
                {
                  productNumber: 'Product 08',
                  name: 'UnifyX',
                  subtitle: 'Enterprise Data Integration & Foundation',
                  description: 'Unifies data from multiple enterprise systems into a consistent foundation for analytics, AI agents and decision intelligence.',
                  feature: { id: '6.3', name: 'Enterprise Data Integration & Foundation', definition: 'Connects and harmonizes data from multiple systems to support enterprise analytics and AI applications.' },
                },
                {
                  productNumber: 'Product 09',
                  name: 'HireSphere',
                  subtitle: 'AI Talent Acquisition',
                  description: 'Applies AI to recruitment workflows to accelerate candidate screening, matching and hiring.',
                  feature: { id: '6.4', name: 'AI-Powered Talent Acquisition', definition: 'Automates recruitment activities and improves candidate-job matching.' },
                },
                {
                  productNumber: 'Product 10',
                  name: 'AccessOne',
                  subtitle: 'Digital Gate Entry & Exit Management',
                  description: 'Digitizes vehicle, visitor and material gate movements to improve operational visibility, tracking and control.',
                  feature: { id: '6.5', name: 'Fiori-Based Gate Entry & Exit', definition: 'Digitizes gate entry and exit processes through SAP Fiori applications.' },
                },
                {
                  productNumber: 'Product 11',
                  name: 'ResolveX',
                  subtitle: 'Enterprise Service Request Management',
                  description: 'Centralizes service requests and workflows to improve tracking, accountability and service delivery.',
                  feature: { id: '6.6', name: 'Service Request Management', definition: 'Enables users to raise, manage and track service requests through a unified platform.' },
                },
                {
                  productNumber: 'Product 12',
                  name: 'AskSphere',
                  subtitle: 'Conversational AI for SAP',
                  description: 'Enables natural-language interaction with SAP S/4HANA data and business functions to simplify enterprise operations.',
                  feature: { id: '6.7', name: 'BTP Conversational AI Co-Pilot', definition: 'Allows users to interact with SAP S/4HANA using natural-language queries and conversations.' },
                },
              ],
            },
          ],
        },
        {
          id: 'E',
          code: 'Category E',
          title: 'Platform Foundation',
          keywords: ['Shared AI', 'Governance', 'Security', 'Auditability', 'Integration'],
          epics: [
            {
              epicNumber: 'EPIC 7',
              title: 'Shared AI Platform, Governance & Security',
              productTag: 'Shared Platform · IntelliCore',
              summary:
                'Provides a common enterprise AI foundation across all SAPSUITE products, ensuring reusable intelligence, secure integrations, governance and traceability.',
              features: [
                { id: '7.1', name: 'Shared AI Layer', definition: 'Provides reusable AI capabilities and services across the product portfolio.' },
                { id: '7.2', name: 'Unified Audit & Decision Log', definition: 'Records AI decisions, actions and execution history for end-to-end traceability.' },
                { id: '7.3', name: 'Security, Access Control & Human Oversight', definition: 'Enforces enterprise security, role-based access and human approval mechanisms.' },
                { id: '7.4', name: 'Integration Layer', definition: 'Connects products with SAP, enterprise applications, APIs and external systems.' },
              ],
            },
          ],
        },
      ],
      consolidatedPortfolio: [
        { num: 1, name: 'Stratify', category: 'Discovery', outcome: 'Understand SAP landscape' },
        { num: 2, name: 'OptiFlow', category: 'Intelligence', outcome: 'Optimize processes and code' },
        { num: 3, name: 'DataAlign', category: 'Migration', outcome: 'Migrate and orchestrate data' },
        { num: 4, name: 'QualiTest', category: 'Quality', outcome: 'Automate SAP testing' },
        { num: 5, name: 'AegisOps', category: 'Operations', outcome: 'Stabilize and govern SAP' },
        { num: 6, name: 'Cerebra', category: 'Intelligence', outcome: 'Enable better business decisions' },
        { num: 7, name: 'Autonomix', category: 'Automation', outcome: 'Automate business processes' },
        { num: 8, name: 'UnifyX', category: 'Data Foundation', outcome: 'Unify enterprise data' },
        { num: 9, name: 'HireSphere', category: 'HR', outcome: 'Improve talent acquisition' },
        { num: 10, name: 'AccessOne', category: 'Operations', outcome: 'Digitize gate management' },
        { num: 11, name: 'ResolveX', category: 'Service Management', outcome: 'Streamline service requests' },
        { num: 12, name: 'AskSphere', category: 'AI Co-Pilot', outcome: 'Simplify SAP interactions' },
      ],
      positioningStatement: 'SAPSUITE — The AI-Native Enterprise Platform for SAP Transformation.',
      positioningSubline: 'Discover smarter. Transform faster. Operate intelligently.',
      valuePillars: [
        { verb: 'Discover', detail: 'Gain complete visibility into SAP landscapes, processes and technical risks.' },
        { verb: 'Optimize', detail: 'Simplify business processes and reduce unnecessary custom code.' },
        { verb: 'Migrate', detail: 'Accelerate data migration with intelligent mapping and orchestration.' },
        { verb: 'Validate', detail: 'Automate testing and improve transformation quality.' },
        { verb: 'Operate', detail: 'Maintain stable, secure and compliant SAP operations.' },
        { verb: 'Innovate', detail: 'Extend enterprise value through AI agents, decision intelligence and intelligent applications.' },
      ],
      brandingNote:
        'Note: Product names are proposed branding and should be validated for trademark and domain availability before external launch.',
    },
  },
];

export const PROJECTS = [
  {
    slug: 'agentic-ai-business-banking-onboarding',
    title: 'Agentic AI Business Banking Onboarding',
    domain: 'BFSI',
    ownershipRole: 'Led',
    statusBadge: 'Live Deployment · 2 Months',
    clientContext: 'Banking Sector · Live Web-Based Conversational Onboarding for Sole Traders (2-Month Delivery)',
    summary:
      'Live web-based, conversational Agentic AI onboarding journey for sole-trader business bank accounts delivered in 2 months—where AI agents manage conversation and document extraction while deterministic no-code business rules make explainable, auditable decisions.',
    businessChallenge:
      'Opening a business bank account was slow, rigid, and manual with repeated document checks and limited traceability—risking customer drop-off, high operations cost, and regulatory auditability gaps.',
    solution:
      'Delivered a 7-step intent-led onboarding journey powered by reusable AI agents, identity/financial document extraction, real-time verification across 5 banking services, no-code business rules, exception referrals, PII masking, encryption, and 100% audit-trail coverage.',
    technologies: [
      'Agentic AI Orchestration',
      'Document Data Extraction',
      'No-Code Business Rules',
      'Identity & Company Registry APIs',
      'Tax & Address Verification',
      'PII Masking & Encryption',
      'RBAC & Audit Trail',
    ],
    responsibilities: [
      'Delivered live sole-trader onboarding journey end-to-end within a fixed 2-month timeline using parallel workstreams and phased demos',
      'Architected clean separation where AI agents drive conversation and extraction while deterministic no-code business rules govern decisions',
      'Established trust controls (zero PII exposure to AI agents, encryption, consent management, 100% audit trail) and reusable agent/UI components',
    ],
    outcomes: [
      'Live deployment delivered in 2 months with reusable AI agents, UI components, business rules catalogue, and operational dashboards',
      'Success targets: 50% reduction in journey completion time, >90% document extraction accuracy, and <3 second API response time',
      'Trust & compliance targets: Zero personal data exposure to AI agents and 100% audit trail coverage',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Sector', value: 'Banking (Business Account Origination)' },
        { label: 'Deployment Status', value: 'Live Deployment' },
        { label: 'Delivery Duration', value: '2 Months' },
        { label: 'Customer Segment', value: 'Sole Traders (New & Existing Customers)' },
        { label: 'Operating Principle', value: 'AI agents manage conversation & documents; business rules make decisions' },
        { label: 'Core Integrations', value: 'Identity Verification · Company Registry · Tax Validation · Address Lookup · Account Creation' },
      ],
      journeyLabel: '7-Step Conversational Onboarding Flow',
      journeyTitle: 'Intent-Led Business Bank Account Origination',
      journeyStates: [
        '1. Understand Intent & Recommend Account',
        '2. Capture Contact & Consent',
        '3. Verify Identity & Address',
        '4. Extract Financials & Business Details',
        '5. Policy, Tax & Regulatory Checks',
        '6. Refer Exceptions for Review',
        '7. Review, Agree & Complete',
      ],
      problemStatement: [
        'Opening a business bank account was slow, rigid, and manual, requiring repeated document checks with limited end-to-end traceability.',
        'Revenue impact: slow, high-friction onboarding increased customer drop-off risk.',
        'Cost impact: manual document verification consumed significant banking operations capacity.',
        'Risk impact: regulated account-opening decisions required full explainability and statutory auditability.',
      ],
      projectScope: [
        'In scope: Web-based, conversational onboarding journey for sole traders covering both new and existing bank customers.',
        'Key features: Intent-led onboarding, identity and financial document data extraction, real-time verification and exception referrals, no-code business rules management, and audit trail with role-based access.',
        'Deliverables: Live onboarding journey, reusable AI agents and UI components, business rules catalogue, operational dashboards, and documentation.',
        'Core integrations: Identity verification, company registry, tax number validation, address lookup, and account creation services.',
      ],
      solutionApproach: [
        'Core design principle: AI agents manage the conversation and document extraction; deterministic business rules make every regulated decision.',
        'Guided 7-step flow: understand intent & recommend account → capture contact & consent → verify identity & address → extract financials & collect business details → run policy, tax & regulatory checks → refer exceptions for human review → customer review, agreement & completion.',
        'Built-in trust controls: personal data masking (zero PII exposure to AI agents), encryption, explicit consent management, 100% audit trail, and human-in-the-loop oversight on referrals.',
      ],
      businessValueStatus:
        'Live Deployment — Delivered in 2 months with reusable agentic and no-code rule capabilities built for expansion across additional banking journeys.',
      businessValueHighlights: [
        { label: 'Journey Completion Time (Target)', value: '50% Reduction · <3s API Response' },
        { label: 'Extraction Accuracy (Target)', value: 'Above 90%' },
        { label: 'Privacy & Auditability (Target)', value: 'Zero PII to AI · 100% Audit Coverage' },
      ],
      businessValueTables: [
        {
          title: 'Success Measures & Targets',
          columns: ['Success Measure', 'Target'],
          rows: [
            ['Journey completion time', '50% reduction'],
            ['Document extraction accuracy', 'Above 90%'],
            ['API response time', 'Under 3 seconds'],
            ['Personal data exposure to AI agents', 'Zero'],
            ['Audit trail coverage', '100%'],
          ],
        },
      ],
      businessValueDetails: [
        'Simpler customer experience through guided, self-service conversational onboarding.',
        'Reduced manual operations effort across document verification and data capture.',
        'Consistent, explainable regulated decisions governed by no-code business rules.',
        'Reusable AI agents, UI components, and rule catalogues ready for other banking products.',
      ],
      risksTable: [
        { risk: 'Integration and test data dependencies', mitigation: 'Early technical alignment and parallel test data' },
        { risk: 'Conversational tone and brand fit', mitigation: 'Brand guidelines and iterative reviews' },
        { risk: 'Scope creep', mitigation: 'Clear boundaries and deferral of extra requests' },
        { risk: 'Growing referral complexity', mitigation: 'Early escalation and prioritisation' },
        { risk: 'Unvalidated journey assumptions', mitigation: 'Documented and flagged to stakeholders' },
        { risk: 'Changing business rules', mitigation: 'Iterative review cycles' },
        { risk: 'External service dependency', mitigation: 'Mock services and fallback handling' },
        { risk: 'Fixed delivery deadline', mitigation: 'Parallel workstreams and phased demonstrations' },
      ],
      risksAndMitigation: [],
      governanceNote:
        'Risk Identification & Governance: Risks were proactively surfaced and managed through stakeholder reviews, dependency tracking, and iterative testing.',
      objective: {
        headline:
          'Deliver a live, governed, conversational Agentic AI onboarding experience for business banking that cuts onboarding time while preserving explainable, auditable rule-based decisions.',
      },
    },
  },
  {
    slug: 'ai-powered-compliance-file-checking',
    title: 'AI-Powered Compliance File Checking',
    domain: 'BFSI',
    ownershipRole: 'Led',
    statusBadge: 'Live Deployment · Financial Advisory',
    clientContext: 'Financial Advisory Sector · Live Automated Compliance Document Extraction, Rule Checking & File Grading',
    summary:
      'Live AI-powered compliance review platform for financial advisory teams—automating multi-document data extraction, consistency/suitability/cost/AML rule validation, 3-tier file grading (Suitable, Likely Suitable, Unclear), and structured advisor feedback with full audit traceability.',
    businessChallenge:
      'Compliance teams manually cross-checked multiple documents per client—creating slow review backlogs that delayed advice delivery, risked overlooked mismatches or missing disclosures, fragmented audit records, and strained data protection controls.',
    solution:
      'Delivered a live 5-step compliance checking workflow combining AI structured extraction, document pre-checks, versioned business rules for consistency/suitability/cost/AML validation (including joint clients and multi-product files), automated 3-tier grading, review reports, and advisor correction loops.',
    technologies: [
      'Large Language Models (LLMs)',
      'AI Document Extraction',
      'Business Rules Engine',
      'Suitability & AML Validation',
      'Cloud Storage & Document Repository',
      'Single Sign-On (SSO)',
      'PII Masking & Audit Trail',
    ],
    responsibilities: [
      'Delivered live compliance extraction, validation, and 3-tier file grading platform serving compliance officers, financial advisors, and administrators',
      'Structured deterministic suitability, cost, consistency, and AML checks with joint-client/multi-product handling and pre-release rule testing',
      'Embedded source-comparison confidence scoring, PII protection, versioned rules, and phased parallel rollout controls',
    ],
    outcomes: [
      'Live deployment automating multi-document compliance cross-checking, review report generation, and advisor correction notifications',
      'Consistent 3-tier file grading (Suitable, Likely Suitable, Unclear) backed by complete audit traceability',
      'Tracked across 5 operational KPIs: extraction accuracy, repeat-run consistency, review efficiency per case, report speed, and user adoption',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Sector', value: 'Financial Advisory (Compliance & Risk)' },
        { label: 'Deployment Status', value: 'Live Deployment' },
        { label: 'Primary Users', value: 'Compliance Officers · Financial Advisors · Compliance Administrators' },
        { label: 'Validation Scope', value: 'Consistency · Suitability · Cost · Anti-Money Laundering (AML) · Joint & Multi-Product' },
        { label: 'Grading Model', value: 'Suitable · Likely Suitable · Unclear' },
        { label: 'Integrations', value: 'Large Language Models · Cloud Storage · Document Repository · SSO · Email' },
      ],
      journeyLabel: '5-Step Automated Compliance Review Flow',
      journeyTitle: 'End-to-End File Checking, Grading & Advisor Remediation',
      journeyStates: [
        '1. Upload & Pre-Checks',
        '2. AI Structured Extraction',
        '3. Business Rule Validation',
        '4. Automated File Grading & Report',
        '5. Officer Review & Advisor Corrections',
      ],
      problemStatement: [
        'Compliance teams manually cross-checked multiple documents for every client, creating a slow, error-prone process that could not scale with case volume.',
        'Regulatory risk: manual review risked overlooking cross-document mismatches or missing statutory disclosures.',
        'Advice delay: growing compliance backlogs held up timely financial advice delivery to clients.',
        'Accountability & data protection: scattered review records weakened audit trails while sensitive client data required strict safeguarding.',
      ],
      projectScope: [
        'Target users: Compliance officers, financial advisors, and compliance administrators.',
        'Key features: AI data extraction from client documents, document pre-checks, consistency/suitability/cost/AML checks, automated file grading and audit trail, joint-client and multi-product handling, business rule management with pre-release testing, and personal data protection.',
        'Deliverables: AI extraction and rule validation engines, compliance dashboard, structured review report, automated advisor notifications, and testing framework.',
        'Integrations: Large language models, cloud storage, document repository, single sign-on (SSO), and email notifications.',
      ],
      solutionApproach: [
        'Step 1 — Upload & Pre-Checks: Ingest client document bundles and run automated completeness and format pre-checks.',
        'Step 2 — AI Structured Extraction: LLMs read varied client documents and convert key disclosures and figures into structured data.',
        'Step 3 — Business Rule Validation: Deterministic business rules verify cross-document consistency, suitability, costs, and AML requirements—independently per client and product for joint files.',
        'Step 4 — File Grading & Reporting: Automatically grade each file (Suitable, Likely Suitable, or Unclear) and generate an auditable review report.',
        'Step 5 — Officer Review & Advisor Corrections: Compliance officers review flagged findings and route clear correction requests to financial advisors.',
      ],
      businessValueStatus:
        'Live Deployment — Scaling consistent, auditable compliance file reviews across financial advisory teams with structured feedback loops.',
      businessValueHighlights: [
        { label: '3-Tier Automated Grading', value: 'Suitable · Likely Suitable · Unclear' },
        { label: 'Case Complexity Handled', value: 'Joint Clients & Multi-Product Files' },
        { label: 'Governance & Scale', value: 'Versioned Rules · Pre-Release Testing · Full Audit Trail' },
      ],
      businessValueTables: [
        {
          title: 'Automated File Grading Conditions',
          columns: ['Grade', 'Condition'],
          rows: [
            ['Suitable', 'All checks pass'],
            ['Likely Suitable', 'Only low-importance issues'],
            ['Unclear', 'Any high-importance issue'],
          ],
        },
        {
          title: 'Success Measures & Operational Tracking',
          columns: ['Success Measure', 'What It Tracks'],
          rows: [
            ['Accuracy', 'Extracted values matching source documents'],
            ['Consistency', 'Same results across repeated runs'],
            ['Efficiency', 'Review time per case'],
            ['Speed', 'Report generation time'],
            ['Adoption', 'User satisfaction'],
          ],
        },
      ],
      businessValueDetails: [
        'Reduced manual effort in data entry and cross-document compliance checking.',
        'Faster, clearer, evidence-backed feedback returned to financial advisors.',
        'Consistent review quality and stronger regulatory compliance traceability as case volumes scale.',
      ],
      risksTable: [
        { risk: 'AI extraction errors', mitigation: 'Source comparison and confidence scores' },
        { risk: 'Varying document layouts', mitigation: 'Format-specific instructions and testing' },
        { risk: 'Personal data exposure', mitigation: 'Masking, encryption and access controls' },
        { risk: 'Changing rules', mitigation: 'Version history and testing before release' },
        { risk: 'Joint client complexity', mitigation: 'Separate validation per client and product' },
        { risk: 'Software defects', mitigation: 'Prioritised fixes and quality checks' },
        { risk: 'Platform transition', mitigation: 'Phased rollout and parallel running' },
        { risk: 'Processing failures', mitigation: 'Retries and duplicate prevention' },
      ],
      risksAndMitigation: [],
      governanceNote:
        'Quality & Risk Assurance: Risks are continuously identified and controlled through source comparison, repeat-run consistency testing, user acceptance testing, and production monitoring.',
      objective: {
        headline:
          'Automate multi-document compliance file checking for financial advisory teams—combining AI extraction, deterministic rule validation, 3-tier grading, and audit-ready reporting to accelerate advice delivery without sacrificing regulatory rigor.',
      },
    },
  },
  {
    slug: 'panasonic-apin-sap-ecc-migration-plsind',
    title: 'Panasonic: APIN SAP ECC 6.0 Migration to PLSIND',
    domain: 'SAP Transformation',
    ownershipRole: 'Led',
    statusBadge: 'Migration Blueprint',
    clientContext: 'Panasonic (APIN, Gurgaon, India — English, All Plants & Business Units)',
    summary:
      'End-to-end SAP ECC 6.0 migration from Singapore-hosted infrastructure to PLSIND in India across 8 core SAP modules, enterprise integrations, and an 11-step conversion model to achieve Indian data residency, statutory compliance, and Panasonic Group IT governance alignment.',
    businessChallenge:
      'APIN’s SAP ECC 6.0 ran in a Singapore-hosted environment that did not satisfy Indian data residency or statutory compliance requirements, while constraining PMIN integration and Panasonic Group IT governance alignment.',
    solution:
      'Structured a six-phase SAP ECC migration program across 8 core modules (MM, WM, SD-LE, PP, QM, SD, FI, CO) plus Basis, ABAP (RICEF), and PI/PO—backed by a parallel Dev/QA landscape, an 11-step LSMW conversion flow, two mock cycles, final cutover mock, and three months of hypercare before AMS handover.',
    technologies: [
      'SAP ECC 6.0',
      'MM / WM / SD-LE / PP / QM / SD / FI / CO',
      'ABAP (RICEF / RICEFW)',
      'SAP PI/PO',
      'LSMW Data Conversion',
      'SAP Solution Manager',
      'GSTN & IRN',
      'SuccessFactors & Concur',
    ],
    responsibilities: [
      'Structured six-phase migration governance spanning Preparation, Explore, Realization, Integration Testing & Training, Cutover & Go-Live, and Hypercare',
      'Aligned cross-functional scope across 8 SAP functional modules, RICEF development baseline, enterprise integrations, and master/cutover data migration',
      'Managed cutover readiness, dual-mock testing (SIT Mock 1, UAT Mock 2), trial loads, change control (PCR), and AMS handover planning',
    ],
    outcomes: [
      'Target compliance: Indian data residency and statutory compliance with strengthened PMIN integration and Panasonic Group IT governance',
      'Planned deliverables: Fit-GAP Blueprint, Change Impact Assessment, RICEFW objects, validated master/cutover data migration, training, cutover plan, and 3 months hypercare',
      'Commercial & gate structure: Fixed-fee milestone billing across M1–M13 (85% by go-live, 5% per hypercare month) gated by UT, SIT, UAT, data validation, and go-live sign-offs',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'Panasonic (APIN → PLSIND)' },
        { label: 'Geography & Scope', value: 'Gurgaon, India · English · All Plants & Business Units' },
        { label: 'Engagement Type', value: 'SAP ECC 6.0 Landscape Migration & Compliance' },
        { label: 'SAP Modules (8)', value: 'MM, WM, SD-LE, PP, QM, SD, FI, CO + Basis, ABAP, PI/PO' },
        { label: 'Planned Timeline', value: 'Start 01-Nov-2025 · Go-Live 01-Jul-2026 · Hypercare through Q3/Q4 2026' },
        { label: 'Program Status', value: 'Proposal & Rollout Plan Baseline (Pre-Delivery)' },
      ],
      problemStatement: [
        'APIN’s SAP ECC 6.0 ran in a Singapore-hosted environment that did not meet Indian data residency and statutory compliance requirements.',
        'The legacy landscape restricted PMIN integration and weakened alignment with Panasonic Group IT governance standards.',
        'Business impact: continued non-compliance exposed operations to regulatory risk while fragmented integration limited group-level control and consolidated reporting.',
      ],
      projectScope: [
        'In scope: APIN, Gurgaon (India), English language rollout covering all plants and all business units.',
        'SAP Modules (8): MM, WM, SD-LE, PP, QM, SD, FI, and CO—supported by Basis, ABAP (RICEF), PI/PO, and a parallel Dev and QA landscape.',
        'Development scope: 40 RICEF objects (10 high/complex, 15 medium, 15 low) with a 150 RICEFW harmonization assumption validated and baselined during Explore.',
        'Enterprise integrations: GSTN, IRN, SuccessFactors, Concur, DMS, H2H banking, global interfaces, PDM, EDI/E-Procurement, barcode scanning, and outputs to WING and BUENA VISTA.',
        'Data scope: Master data and cutover data only (masters, open items, balances) without historical transaction migration.',
        'Out of scope: Core SAP modifications, Help Desk, network and infrastructure, OS and hardware, software installation, and APIN legacy changes; enhancement-based automation is deferred to a Phase 2 change request.',
      ],
      solutionApproach: [
        'Six-phase delivery methodology: Preparation & Mobilization → Explore → Realization & Configuration → Integration Testing & User Training → Cutover & Go-Live → Hypercare & Handover.',
        '11-step conversion model: extraction and cleansing → mapping (LSMW) → trial loads in QAS → validation → final load (delivery partner builds and executes uploads; Panasonic executes downloads, mapping, cleansing, and sign-offs).',
        'Structured quality & testing gates: Unit Testing (UT), System Integration Testing (SIT — Mock 1), User Acceptance Testing (UAT — Mock 2), trial loads, and a final cutover dress rehearsal.',
        'Landscape provisioning: Dev-PLSIND (M1) and QA-PLSIND (M2) with APIN QAS access, SAP Solution Manager, and VPN connectivity provided by Panasonic.',
        'Schedule baseline: Planned start 01-Nov-2025, target go-live 01-Jul-2026, and three months of hypercare through 30-Sep-2026 (aligned to a unified schedule baseline across proposal and week-wise rollout plans).',
      ],
      businessValueStatus:
        'Planned Deliverables & Value Drivers — Based on contractual proposal and rollout plan baseline; delivery outcomes are tracked against formal phase gates.',
      businessValueHighlights: [
        { label: 'Core Value Drivers', value: 'Indian Data Residency & Statutory Compliance' },
        { label: 'Governance Alignment', value: 'PMIN Integration & Group IT Control' },
        { label: 'Milestone Structure', value: '85% by Go-Live · 3 Months Hypercare' },
      ],
      businessValueDetails: [
        'Committed deliverables: Blueprint, GAP & Change Impact Assessment, RICEFW objects, validated data migration, end-user training, cutover plan, low-disruption go-live, three months of hypercare, and AMS handover.',
        'Quality and acceptance gates: Formal sign-off required across UT, SIT, UAT, data reconciliation, and go-live completion criteria.',
        'Commercial alignment: Fixed-fee engagement billed across M1–M13 (85% tied to go-live completion and 5% per hypercare month), with charter-level KPIs and exit criteria formalized at mobilization.',
      ],
      risksAndMitigation: [
        'Baseline alignment risk: Reconciling plan date variations (11-month vs M13 schedule) and RICEF scope assumptions (40 vs 150) — mitigated by locking a single approved written scope and schedule baseline in Explore.',
        'Environment & data readiness risk: Potential delays in Dev/QA provisioning, APIN QAS access, test data, or client-led cleansing and sign-offs — mitigated via an owner-assigned dependency log and formal change control (PCR) with dated evidence.',
        'Technical & cutover risk: Third-party ECC compatibility, multi-interface complexity, and business disruption at cutover — mitigated via Fit-GAP analysis, two full mock cycles, trial loads, final cutover mock, cutover checklist, and 3-month hypercare.',
        'Governance clarity: Establishing named executive sponsor, Steering Committee charter, change approver, escalation path, and exit KPIs upfront in the Project Charter.',
      ],
    },
  },
  {
    slug: 'honeywell-secure-connection-ai-analytics-supply-chain',
    title: 'Honeywell Secure Connection: Data & Analytics, Supply Chain Planning & AI Revenue Agents',
    domain: 'Retail & Consumer',
    ownershipRole: 'Led',
    statusBadge: 'In UAT · Go-Live Jan 2027',
    clientContext: 'Secure Connections Limited (Honeywell & Ozoyo Brands · $50M Retail & Consumer Business across 4 Countries & 8+ Marketplaces)',
    summary:
      'Three-stage enterprise AI program combining trusted data analytics (CoreSight), AI supply chain planning (TranslytiX), and autonomous AI revenue agents (AgentCORE) on AWS Mumbai to transform a $50M omnichannel consumer business spanning 321 SKUs, 4 countries, and 8+ marketplaces.',
    businessChallenge:
      'Manual Excel-driven planning across ~321 SKUs, multi-country warehouses, and 8+ marketplaces created blind spots in real-time inventory visibility, Amazon FBA reconciliation, forecast accuracy, MIS tagging, and AMS advertising spend.',
    solution:
      'Architected a sequenced three-step transformation on the customer’s AWS Mumbai account—trusted data first (CoreSight), AI supply chain planning (TranslytiX with MySQL/Redis in Docker), and action-taking AI revenue agents (AgentCORE) powered by Amazon Bedrock with dedicated API keys and 16-hour cost-optimized compute scheduling.',
    technologies: [
      'CoreSight',
      'AgentCORE',
      'TranslytiX',
      'Amazon Bedrock',
      'AWS EC2 / EBS (gp3)',
      'CloudWatch & CloudTrail',
      'Dynamics 365 Business Central',
      'Docker (MySQL & Redis)',
      'Amazon FBA / AMS',
    ],
    responsibilities: [
      'Led four cross-functional discovery workshops covering supply chain, operations & analytics, product, and marketing',
      'Defined three-step platform sequencing—trusted data foundation first, followed by AI demand/inventory planning and autonomous marketplace revenue agents',
      'Governed AWS Mumbai UAT/production architecture sizing, cost-control scheduling, CloudTrail auditability, and pre-go-live KPI baseline capture',
    ],
    outcomes: [
      'Expected target: Executive query turnaround reduced from 48 hours to 1 minute via plain-English CoreSight analytics',
      'Expected target: 5–20% inventory reduction through AI demand forecasting, transfer recommendations, and Amazon FBA reconciliation',
      'Expected target: +3–5% improvement in return on ad spend (ROAS) via AgentCORE marketplace campaign and pricing intelligence',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'Honeywell Secure Connection (Secure Connections Limited, Hong Kong HQ · Brands: Honeywell & Ozoyo)' },
        { label: 'Industry', value: 'Retail & Consumer (Online & Offline Omnichannel)' },
        { label: 'Solutions (3)', value: 'Data & Analytics · Supply Chain Planning · AI Revenue Agents' },
        { label: 'Platforms', value: 'CoreSight · AgentCORE · TranslytiX' },
        { label: 'Deployment & Cloud', value: 'Currently in UAT · AWS Asia Pacific (Mumbai) · Customer AWS Account' },
        { label: 'Target Go-Live', value: 'January 2027' },
      ],
      problemStatement: [
        'Manual, Excel-driven planning across ~321 SKUs and multiple global warehouses left teams without real-time inventory visibility, forecast accuracy tracking, or reconciled Amazon FBA stock.',
        'Data was fragmented across warehouse systems, emails, and spreadsheets with no central analytics platform—while manual tagging errors produced inaccurate MIS reports.',
        'Online and offline operations (AMS campaign optimization, sales/spend reporting, marketplace hygiene checks, and dealer scheme validation) relied heavily on manual effort.',
        'Why it mattered: a $50M business operating across 4 countries and 8+ marketplaces could not reliably plan stock, allocate ad spend, or answer executive questions from spreadsheets.',
      ],
      projectScope: [
        'Three-step sequenced rollout: (1) Trusted Data & Analytics → (2) AI Supply Chain Planning → (3) Action-Taking AI Revenue Agents.',
        'Step 1 — Data & Analytics: Centralized data foundation, real-time executive dashboards, inventory KPIs, and exception alerts.',
        'Step 2 — Supply Chain Planning: AI demand forecasting, inventory optimization, inter-warehouse transfer recommendations, and Amazon inventory reconciliation.',
        'Step 3 — AI Revenue Agents: Automated AMS campaign optimization, marketplace pricing intelligence, and product health monitoring.',
        'Enterprise ecosystem: Microsoft Dynamics 365 Business Central (rolling out in parallel with Tally); warehouses across Dubai, China, US, and India (with VRP Telematics); marketplaces including Amazon (FBA/AMS), Flipkart, Blinkit, Zepto, and Swiggy Instamart; analytics/market tools including Power BI (under evaluation), Helium10, Keepa, Grand View Research, and Excel.',
        'Data & deployment scope: ~2 years of historical demand data ready for modeling; phased ERP/warehouse/Amazon feed evaluation reusing existing Excel sources where practical; UAT-first deployment inside the customer’s own AWS account.',
      ],
      solutionApproach: [
        'Discovery foundation: Four structured discovery sessions across supply chain, operations & analytics, product, and marketing (14–19 Aug 2026).',
        'Platform architecture: CoreSight for plain-English executive analytics and dashboards; AgentCORE for autonomous marketplace actions; TranslytiX running dedicated application, job, and database servers (MySQL and Redis in Docker).',
        'AWS architecture (Mumbai): Hosted on Amazon EC2 (Ubuntu LTS) with Amazon EBS (gp3) storage and isolated UAT servers, accessible over VPN or secure internet inside Secure Connections’ AWS account.',
        'AI & observability stack: Amazon Bedrock powering CoreSight and AgentCORE with separate API keys per platform, backed by Amazon CloudWatch monitoring/alerts, AWS CloudTrail audit logging, and Git-based CI/CD.',
        'Infrastructure sizing & FinOps: Planned production compute on c6i.8xlarge (32 vCPU, 64 GB RAM, 500 GB gp3) for CoreSight and AgentCORE (c6i.2xlarge in UAT), and c6i.2xlarge / m6i.2xlarge for TranslytiX—with 16-hour daily scheduling for CoreSight/AgentCORE and 24x7 operation for TranslytiX.',
      ],
      businessValueStatus:
        'Expected Target Outcomes (Currently in UAT) — All figures represent program targets validated during UAT ahead of the January 2027 go-live.',
      businessValueHighlights: [
        { label: 'Executive Query Speed (Target)', value: '48 Hours → 1 Minute' },
        { label: 'Inventory Optimization (Target)', value: '5–20% Reduction' },
        { label: 'Advertising Efficiency (Target)', value: '+3–5% ROAS Improvement' },
      ],
      businessValueDetails: [
        'Trusted data foundation uniting 4 countries and 8+ marketplaces for real-time operational visibility.',
        'Faster leadership decision-making through plain-English executive Q&A rather than multi-day manual MIS cycles.',
        'Smarter supply chain planning reducing excess stock while catching Amazon FBA stock discrepancies early.',
        'Pre-go-live KPI baselines (executive query turnaround, inventory units/value, and ROAS) tracked to validate post-launch value realization.',
      ],
      risksAndMitigation: [
        'Integrations under evaluation (Business Central, warehouse feeds, Amazon): Mitigated via UAT-first validation, immediate reuse of 2 years of historical demand data and Excel feeds, and explicit integration decision gates.',
        'Parallel ERP transition (Business Central + Tally): Mitigated by trusted-data-first sequencing and defined cross-ERP reconciliation controls.',
        'Data quality & FBA mismatches: Mitigated via automated Amazon inventory reconciliation, exception alerts, and inventory KPI tracking in Steps 1–2.',
        'Autonomous marketplace actions: Mitigated through staged rollout (data → planning → agents), isolated UAT validation, human approval governance, separate Bedrock API keys, and CloudTrail audit logging.',
        'Cloud compute cost & scope clarity: Mitigated via 16-hour daily scheduling on c6i.8xlarge instances, formal Power BI scope sign-off, and clear UAT exit criteria and defect thresholds ahead of January 2027 go-live.',
      ],
    },
  },
  {
    slug: 'esme-consumer-decision-intelligence-coresight',
    title: 'Esme Consumer: Decision Intelligence (CORESight Platform)',
    domain: 'Retail & Consumer',
    ownershipRole: 'Led',
    statusBadge: 'Delivered · Jul 2026',
    clientContext: 'Esme Consumer (Omnichannel Retail & Consumer Brand · 240+ SKUs)',
    summary:
      'Delivered greenfield Decision Intelligence platform on CORESight and AWS Mumbai unifying SAP ERP, field-sales CRM, Amazon, POS, and e-commerce into a single real-time data backbone with plain-language executive chat powered by Claude Sonnet 5.5.',
    businessChallenge:
      'Rapid omnichannel growth across 240+ SKUs outpaced legacy data infrastructure, leaving sales and operations fragmented across SAP, field-sales CRM, Amazon, and POS—forcing leaders to wait days for manual Excel reports and react late to stockouts and discount deviations.',
    solution:
      'Delivered a greenfield, governed real-time data backbone replacing legacy reporting and layered CORESight (powered by Claude Sonnet 5.5) on top so leadership can view daily sales reports and ask plain-language questions to receive decision-ready answers and recommended actions in seconds.',
    technologies: [
      'CORESight',
      'Claude Sonnet 5.5',
      'Unified Data Lake',
      'SAP ERP Integration',
      'Field-Sales CRM',
      'Amazon & POS Feeds',
      'AWS EC2 & Elastic IP',
      'Git & Jenkins CI/CD',
    ],
    responsibilities: [
      'Defined greenfield Decision Intelligence product blueprint unifying daily sales reporting with conversational natural-language analytics',
      'Aligned real-time data ingestion across SAP ERP, field-sales CRM, Amazon, POS, and e-commerce into a single governed source of truth',
      'Delivered early-warning demand forecasting, SKU stockout risk flagging, and discount-deviation alerts through automated Git/Jenkins releases',
    ],
    outcomes: [
      'Delivered: 2X more decisions made per leadership meeting using real-time unified insights',
      'Delivered: 30% faster SKU stockout risk flagging before revenue loss occurs',
      'Delivered: Leadership query turnaround compressed from 24 hours to 1 minute with plain-language chat',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'Esme Consumer' },
        { label: 'Industry', value: 'Retail & Consumer (240+ SKUs Omnichannel)' },
        { label: 'Engagement Type', value: 'Greenfield + AI + Data' },
        { label: 'Solution / Platform', value: 'Decision Intelligence on CORESight (Claude Sonnet 5.5)' },
        { label: 'Deployment Status', value: 'Delivered' },
        { label: 'AWS Region & Go-Live', value: 'AWS Mumbai (ap-south-1) · Go-Live 8 July 2026' },
      ],
      problemStatement: [
        'Fast omnichannel expansion across 240+ SKUs outpaced Esme Consumer’s legacy data infrastructure.',
        'Fragmented, siloed data across SAP ERP, field-sales CRM, Amazon, and POS created conflicting versions of the truth.',
        'Leadership waited days for manual Excel reports, forcing reactive decisions that risked lost revenue from unnoticed SKU stockouts and discount deviations.',
        'Core objective: unify daily sales reporting across all channels while enabling executives to interrogate business performance directly through plain-language chat.',
      ],
      projectScope: [
        'Conversational intelligence: Plain-language executive queries returning decision-ready answers and recommended actions in seconds alongside daily sales reports.',
        'Commercial & supply intelligence: Demand forecasting, demand signals, and one trusted sales view sliced by distributor, SKU, and region.',
        'Proactive risk alerts: Early automated flagging of SKU stockout risk and commercial discount deviations.',
        'Multi-source integrations: Real-time ingestion across SAP ERP, field-sales CRM, Amazon, POS, and e-commerce into a unified, governed data backbone replacing legacy reporting.',
        'Cloud & delivery stack: Browser-accessible deployment on AWS Mumbai (EC2 + Elastic IP) with repeatable release automation via Git and Jenkins.',
      ],
      solutionApproach: [
        'Greenfield data backbone: Built a unified, governed data lake and real-time ingestion layer connecting ERP, CRM, POS, and e-commerce into a single enterprise truth.',
        'CORESight intelligence layer: Layered natural-language KPI querying, automated daily reporting, and demand forecasting directly on top of governed data.',
        'AI reasoning: Powered plain-English analysis, narrative explanations, and recommended next-best actions using Claude Sonnet 5.5.',
        'Deployment & CI/CD: Hosted browser-ready web application on AWS Mumbai (ap-south-1) with EC2 and Elastic IP, managed via automated Git and Jenkins deployment pipelines.',
      ],
      businessValueStatus:
        'Delivered Production Outcomes (Go-Live: 8 July 2026) — Quantified executive impact confirmed in production.',
      businessValueHighlights: [
        { label: 'Leadership Decisions', value: '2X More per Meeting' },
        { label: 'Stockout Risk Flagging', value: '30% Faster Detection' },
        { label: 'Executive Query Speed', value: '24 Hours → 1 Minute' },
      ],
      businessValueDetails: [
        'Shifted leadership from reactive weekly spreadsheets to real-time action on live sales, inventory, and pricing dynamics.',
        'Established a single source of truth across distributor, SKU, and regional performance.',
        'Flagged SKU stockout risks and discount deviations early before margin erosion or lost sales occurred.',
        'Customer voice (Head, Enterprise Data): connected enterprise data now reads as a single story—compressing analysis that previously took weeks into minutes and seconds.',
      ],
      risksAndMitigation: [
        'Conflicting truth across SAP, CRM, Amazon, and POS: Mitigated through a unified, governed data backbone enforcing a single canonical sales model.',
        'Reactive management cycles: Mitigated via real-time ingestion, proactive stockout/discount deviation flags, and recommended actions embedded in every answer.',
        'Release consistency & operational continuity: Mitigated through repeatable Git + Jenkins CI/CD release pipelines, with formal backup, monitoring, and resilience hardening documented for single-instance EC2 hosting.',
      ],
    },
  },
  {
    slug: 'ey-ai-tax-hub-agentic-transformation',
    title: 'EY AI Tax Hub: Agentic Tax Transformation Program',
    domain: 'Enterprise AI',
    ownershipRole: 'Led',
    statusBadge: '4-Phase Program · 18 Months',
    clientContext: 'EY & CoreOps.ai · Next-Generation Agentic AI Tax Operating System (8 Modules · AWS AgentCore & Anthropic)',
    summary:
      'Multi-phase Agentic AI Tax Operating System co-built by EY and CoreOps.ai uniting 8 tax modules, a Tax Orchestrator Agent, and a Common Tax Knowledge Graph across an 18-month transformation roadmap powered by AWS AgentCore and Anthropic.',
    businessChallenge:
      'Enterprise tax operations were fragmented across ERPs, spreadsheets, emails, and litigation repositories with critical expertise concentrated in a few specialists—resulting in ITC leakage, missed RCM liabilities, slow notice/litigation responses, long Transfer Pricing cycles, and elevated audit exposure.',
    solution:
      'Designed an Agentic Tax OS across 4 overlapping phases (~18 months) featuring a Tax Orchestrator Agent, Common Tax Knowledge Graph, modernized Python microservices on AWS AgentCore, HITL governance, golden-dataset evaluation, and 24+ specialized DigiLiM+ agents.',
    technologies: [
      'AWS AgentCore',
      'Anthropic LLMs',
      'Multi-Agent Orchestration',
      'Tax Knowledge Graph',
      'Python Microservices',
      'DigiGST & DigiLiM+',
      'HITL Governance',
      'AMS & Observability',
    ],
    responsibilities: [
      'Drove cross-module prioritization, sequencing, capacity allocation (including tax SME bandwidth), and phase-gate go/no-go governance across 8 tax modules',
      'Co-owned architecture trade-offs, LLM token/cost tiering, HITL accuracy gates, and PI-level re-baselining alongside EY leadership, client CFO/CIO sponsors, and platform architects',
      'Instituted golden-dataset testing on real tax documents, RAG program dashboards, GST filing-window release freezes, and 48-hour risk escalation governance',
    ],
    outcomes: [
      'Program target: 50–70% reduction in GST compliance and Transfer Pricing documentation effort; 70–90% invoice reconciliation automation',
      'Program target: Litigation first drafts in hours instead of days (~80% less manual assessment review effort) and month-end reconciliation cut from weeks to days',
      'Strategic impact: Compounding Common Tax Knowledge Graph turning expert tax knowledge into a reusable, audit-ready multi-client agentic platform',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer / Program', value: 'EY — AI Tax Hub (Agentic Tax Transformation Program)' },
        { label: 'Delivery Partnership', value: 'Co-built by EY and CoreOps.ai' },
        { label: 'Core Solution', value: 'Next-Generation Agentic AI Tax Operating System' },
        { label: 'Modules (8)', value: 'DigiGST · GST Issue Extraction & Risk · AMS · Invoice Reconciliation · RCM Automation · DigiLiM+ · Transfer Pricing AI · Benchmarking Intelligence' },
        { label: 'Roadmap & Budget', value: '4 Overlapping Phases (~18 Months) · Planning Estimate ₹4–6 Cr' },
        { label: 'Platform Partners', value: 'AWS (AgentCore) & Anthropic' },
      ],
      problemStatement: [
        'Enterprise tax workflows were fragmented across ERPs, spreadsheets, emails, and litigation repositories, with critical domain interpretation concentrated among a small number of experts.',
        'Direct financial and compliance exposure: Input Tax Credit (ITC) leakage, missed Reverse Charge Mechanism (RCM) liabilities, slow notice/litigation turnaround, protracted Transfer Pricing documentation cycles, and heightened GST/Income Tax audit risk.',
        'Manual headcount scaling could not keep pace with regulatory complexity—requiring a unified agentic architecture with a Tax Orchestrator Agent, Common Tax Knowledge Graph, and Human-in-the-Loop (HITL) governance.',
      ],
      projectScope: [
        '8 Tax Modules: DigiGST, GST Issue Extraction & Risk Intelligence, AMS, Invoice Reconciliation, RCM Automation, DigiLiM+, Transfer Pricing AI, and Benchmarking Intelligence.',
        'Shared Platform Layers: Tax Orchestrator Agent, Common Tax Knowledge Graph, Messaging backbone, AMS observability, Enterprise Data Layer, and Tax Copilot.',
        'Phase 1 (Months 1–4): Re-engineer DigiGST from a legacy Java monolith to Python microservices on AWS AgentCore.',
        'Phase 2 (Months 3–6): Extract Messaging backbone and introduce AMS production monitoring.',
        'Phase 3 (Months 5–9): Deliver Invoice Reconciliation and RCM Automation agents with validated ROI.',
        'Phase 4 (Months 8–18): Rebuild DigiLiM+ with 24+ specialized agents (intake, research, drafting, strategy) connected via the Orchestrator and Knowledge Graph.',
        'Explicit non-goals (deferred): Direct-tax extensions and fully autonomous statutory filing. Resource model: dedicated module squads (lead, 2 AI/Python engineers, 1 tax SME, 1 QA) backed by shared ERP, data, change, Knowledge Graph, and DevOps/MLOps leads.',
      ],
      solutionApproach: [
        'Agentic Tax OS architecture: A central Tax Orchestrator Agent coordinates domain module agents over a shared Common Tax Knowledge Graph that compounds institutional tax expertise.',
        'Agile execution cadence: 2-week sprints per module, single shared program backlog, PI planning every 6 sprints, bi-weekly Architecture Review Board, and embedded tax SMEs managed via a skills × modules × sprints capacity matrix.',
        'AI Quality Assurance: Strict Definition of Done covering accuracy, hallucination rate, latency, HITL checkpoints, and AMS telemetry—validated on a golden dataset of real tax documents with SME sprint-demo sign-off.',
        'Release & stakeholder governance: Release freezes around GST filing windows, blue-green/canary deployments, monthly Steering Committee, weekly operational RAG reviews, and transparent expectation-setting that probabilistic AI augments—rather than replaces—tax experts.',
      ],
      businessValueStatus:
        'Program-Level Planning Targets & Early Results — Figures represent 18-month program targets validated through evidence-based phase gates (accuracy, adoption, finance-verified ROI).',
      businessValueHighlights: [
        { label: 'GST & TP Effort (Target)', value: '50–70% Effort Reduction' },
        { label: 'Reconciliation (Target)', value: '70–90% Automation' },
        { label: 'Litigation & Review (Target)', value: 'Hours vs Days (~80% Less Effort)' },
      ],
      businessValueDetails: [
        'Speed gains (target): Litigation first drafts in hours instead of days, month-end reconciliation shortened from weeks to days, and Transfer Pricing benchmarking studies compressed from months to days.',
        'Financial & risk protection: Early detection of leaked ITC and missed RCM liabilities, consistent issue classification, and complete audit-ready citation trails reducing interest and penalty exposure.',
        'Compounding strategic asset: Captures specialist tax judgment inside a shared Common Tax Knowledge Graph, reducing key-person dependency and giving EY a reusable reference architecture across service lines.',
      ],
      risksAndMitigation: [
        'LLM accuracy & hallucination: Mitigated via HITL approval gates for high-stakes outputs, mandatory citation verification, golden datasets of real tax documents, shadow-mode launches, and holding accuracy gates over arbitrary dates.',
        'ERP integration & regulatory churn: Mitigated via flat-file fallbacks, living dependency maps with named owners, and a Regulatory Update Agent validated by tax SMEs.',
        'LLM & infrastructure cost overrun: Mitigated through bottom-up agent-complexity budgeting, token budgets, model tiering, and monthly forecast-vs-actuals tracking.',
        'DigiLiM+ document/precedent complexity & key-person risk: Mitigated via phased multi-squad agent delivery, ring-fenced SME and Knowledge Graph capacity, cross-skilled backups, and formal RACI/change-control governance.',
      ],
      lessonsLearned: [
        'Build the golden dataset in Sprint 1 using real tax documents so every accuracy discussion is grounded in evidence rather than synthetic benchmarks.',
        'Front-load governance: begin Knowledge Graph curation, HITL workflow design, Definition of Done, and AMS observability in Phase 1.',
        'Engage client ERP and IT owners at kick-off to lock interface specifications, fallback paths, and 48-hour escalation rules early.',
        'Protect quality gates even near deadlines, escalate with quantified options (e.g., ITC leakage per week of delay), and earn sponsor confidence through real-document demos and verified business outcomes.',
      ],
    },
  },
  {
    slug: 'au-small-finance-bank-gold-loan-broccoli',
    title: 'AU Small Finance Bank: Assisted Gold Loan Journey (Broccoli Agentic AI Platform)',
    domain: 'BFSI',
    ownershipRole: 'Led',
    statusBadge: 'Agentic BFSI Blueprint',
    clientContext: 'AU Small Finance Bank · Assisted Gold Loan Origination on Broccoli Modular Agentic AI Platform (Dailoqa)',
    summary:
      'Agentic, assisted gold-loan origination journey for AU Small Finance Bank built on the 12-layer cloud-agnostic Broccoli platform—orchestrating 8 specialist agents from intake through KYC, valuation, underwriting, eNACH/eSign, and disbursal with AWS Bedrock Guardrails and Maker/Checker/Valuator HITL controls.',
    businessChallenge:
      'Gold loan origination is document- and compliance-heavy (KYC, jewellery valuation, RBI policy limits, eNACH mandates)—making manual branch workflows slow and inconsistent, while unguarded AI bots risk hallucinated regulatory citations, mis-valuations, or incorrect APR offers.',
    solution:
      'Architected a stateful Assisted Journey Orchestrator driving 8 bounded specialist agents over deterministic JSON business rules, dynamic rule-driven UI rendering, non-sequential data capture, AWS Bedrock Contextual Grounding & Automated Reasoning checks, checksum-pinned policy versioning, and Maker-Checker-Valuator HITL governance.',
    technologies: [
      'Broccoli Agentic AI Platform',
      'AWS Bedrock Guardrails',
      'Automated Reasoning',
      'Multi-Agent Orchestrator',
      'UIDAI / NSDL / CKYC',
      'NPCI eNACH & eSign',
      'CIBIL & LMS / CBS',
      'SQL / Redis & SHAP / LIME',
    ],
    responsibilities: [
      'Defined end-to-end stateful assisted origination blueprint spanning 8 specialist agents and Maker/Checker/Valuator HITL controls',
      'Established deterministic financial calculation rules, checksum-pinned policy governance, and stage-wise AWS Bedrock grounding thresholds',
      'Structured executive KPI framework (cycle time, STP rate, first-time-right, guardrail intervention, audit pass rate) and pilot readiness governance',
    ],
    outcomes: [
      'Enforced stage-wise AWS Bedrock grounding thresholds (≥0.90 underwriting, ≥0.88 asset valuation, ≥0.85 Maker/Checker review) blocking ungrounded outputs before display',
      'Eliminated LLM calculation errors by binding loan amount, APR, and valuation strictly to verified JSON fields while reserving LLMs for compliant explanation',
      'Delivered reusable 12-layer cloud-agnostic architecture (Agentic Farm, Brain, Governance Tower) amortizable across Gold Loan, Account Opening, and Loan Origination',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'AU Small Finance Bank (ETB & NTB Gold Loan Applicants)' },
        { label: 'Industry', value: 'BFSI (Regulated Banking & Lending)' },
        { label: 'Platform', value: 'Broccoli — Modular, Cloud-Agnostic Agentic AI Platform (Dailoqa · 12-Layer Architecture)' },
        { label: 'Agent Architecture', value: 'Assisted Journey Orchestrator + 8 Specialist Agents' },
        { label: 'AI Safety & Cloud', value: 'AWS Bedrock (LLM + Contextual Grounding Check + Automated Reasoning)' },
        { label: 'Channels & Core Systems', value: 'Web / Chat / WhatsApp · UIDAI/NSDL/CKYC · CIBIL · NPCI eNACH · eSign · LMS/CBS' },
      ],
      journeyStates: [
        'INITIATED',
        'KYC_PENDING',
        'KYC_IN_PROGRESS',
        'ASSET_ASSESSMENT_PENDING',
        'ASSET_ASSESSMENT_IN_PROGRESS',
        'CHECKER_REVIEW',
        'DISBURSAL_READY',
        'LOAN_DISBURSED',
        'CLOSED',
      ],
      problemStatement: [
        'Gold loan origination is heavily regulated and document-intensive—spanning KYC, jewellery purity/weight valuation, RBI policy limits, and eNACH mandates—making manual branch workflows slow, branch-dependent, and inconsistent.',
        'Traditional siloed banking bots are difficult to govern and introduce hallucination risk in regulated decisions (fabricated regulatory citations, mis-valuations, incorrect APRs, or unsupported approval reasons).',
        'AU Small Finance Bank required an assisted (human + AI) origination journey that accelerates lead-to-disbursal speed while guaranteeing deterministic numeric accuracy, policy compliance, and statutory-grade auditability.',
      ],
      projectScope: [
        '8 Bounded Specialist Agents coordinated by the Assisted Journey Orchestrator: Intake & Eligibility, Document Extraction, KYC, Risk & Compliance, Asset Assessment, Underwriting, Agreement & Mandate, and Loan Disbursal.',
        'Declarative rule-driven Use Cases with dynamic UI rendering generated strictly from business-rule JSON metadata (agents never invent UI) and non-sequential data capture (parsing multiple entities such as PAN, mobile, and address from one message).',
        'Typed, versioned data & integrations: Lead payloads, uploaded ID/income docs, jewellery images and purity/pricing tables, CIBIL/bureau data, KFS policy tables, UIDAI/NSDL/CKYC, face-match/watchlist vendors, NPCI eNACH, eSign, penny-drop payment rails, and LMS/CBS.',
        'Key stakeholders served: Loan applicants (web/chat/WhatsApp), branch staff (Maker, Checker, Valuator HITL roles), Business/Compliance/Risk rule authors, and Product/Engineering/AI Governance teams.',
      ],
      solutionApproach: [
        '12-layer cloud-agnostic Broccoli architecture (Agentic Farm, Brain, Governance Tower) structured as Use Case → Agent → Tool so governance, integrations, and observability reuse seamlessly across Gold Loan, Account Opening, and Loan Origination.',
        'Deterministic financial computation: Loan amount, APR, and jewellery valuation are computed exclusively from verified JSON fields (e.g., gross_weight, net_weight), restricting LLMs strictly to compliant explanation rather than calculation.',
        'Native AWS Bedrock Guardrails (Contextual Grounding Check + Automated Reasoning): blocks and regenerates underwriting/offer explanations if grounding < 0.90 or relevance < 0.85; asset valuation if grounding < 0.88 or relevance < 0.80; and Checker/Maker review if grounding < 0.85 or relevance < 0.80.',
        'Version/checksum-pinned policy enforcement: Orchestrator cross-validates rule_id and checksum before every state transition (e.g., KYC_IN_PROGRESS → ASSET_ASSESSMENT_PENDING) and logs grounding scores, policy versions, and checksums for full audit lineage.',
        'Resilience & Governance Stack: Standardized error codes, SQL-backed exception registry with Redis caching, exponential backoff (max 3 retries) on API timeouts, Maker-Checker-Valuator RBAC/ABAC with immutable comment storage, SHAP/LIME explainability, and model monitoring.',
      ],
      businessValueStatus:
        'Design-Level Blueprint & Case Study Analysis — Controls, grounding thresholds, and KPI framework are engineered for validation in a baselined pilot.',
      businessValueHighlights: [
        { label: 'Grounding Thresholds', value: '≥0.90 Underwriting · ≥0.88 Valuation · ≥0.85 Review' },
        { label: 'Numeric Integrity', value: '100% Deterministic JSON Computation' },
        { label: 'Platform Reusability', value: '12-Layer Cloud-Agnostic Multi-Journey Stack' },
      ],
      businessValueDetails: [
        'Assisted end-to-end origination: Applicants move from lead creation to funded gold loan through a largely automated, continuously guardrail-checked journey—reserving branch human sign-off strictly for genuine deviations, ambiguity, or guardrail failures.',
        'Executive KPIs tracked in pilot & scale: Cycle-time reduction (lead-to-disbursal), stage-wise Straight-Through Processing (STP) rate, First-Time-Right rate accepted by Checker without rework, and Guardrail intervention rate as a drift indicator.',
        'Operational & compliance KPIs: Deviation/escalation volume and reason mix, cost per loan originated (branch hours saved), stage-level customer drop-off rate, and Compliance audit pass rate (% of disbursed loans with complete checksum-verified decision lineage).',
      ],
      risksAndMitigation: [
        'Hallucinated approvals, mis-valuations, or fake regulatory citations: Mitigated by hard stage-wise AWS Bedrock Contextual Grounding & Automated Reasoning blocks plus deterministic JSON-only computation for APR, loan amount, and valuation.',
        'Outdated or altered policy applied mid-journey: Mitigated by cross-validating version- and checksum-pinned rule sets (rule_id + checksum) before every state-machine transition.',
        'Regulatory accountability & audit trail gaps: Mitigated by Maker-Checker-Valuator RBAC separation, immutable comment storage, automatic HITL escalation on exceptions/low confidence, and checksum-verified audit logs.',
        'Transient external API timeouts (KYC, eNACH, LMS): Mitigated by exponential backoff (up to 3 retries), structured error codes, and a SQL/Redis-backed exception registry.',
        'Pilot governance prerequisites: Confirming auto-decided vs mandatory human paths, formal risk/compliance authority limits, named HITL owners/SLAs, and pre-pilot cycle-time/cost/error baselines prior to scale-out.',
      ],
    },
  },
  {
    slug: 'cdil-ai-powered-crm-transformation-salesforce',
    title: 'CDIL: AI-Powered CRM Transformation (Salesforce)',
    domain: 'Enterprise AI',
    ownershipRole: 'Led',
    statusBadge: 'CRM & ERP AI Case Study',
    clientContext: 'CDIL (Continental Device India Ltd.) · AI-Powered Salesforce & ERP Transformation (CoreOps.AI)',
    summary:
      'Transformed legacy CRM operations into an AI-powered, ERP-integrated Salesforce ecosystem featuring intelligent lead management, dynamic opportunity scoring, Claude Sonnet 5.5 order validation, and predictive analytics to compress order processing from 28 days to 2 days.',
    businessChallenge:
      'Disconnected legacy CRM and ERP systems created 28-day order processing cycles, fragmented domestic and global customer data, manual pipeline tracking, and limited cross-selling visibility.',
    solution:
      'Integrated Salesforce with ERP through AI-validated data migration, automated lead management and customer engagement workflows, dynamic AI opportunity scoring, Claude Sonnet 5.5 order validation & cross-sell insights, and predictive reporting.',
    technologies: [
      'Salesforce CRM',
      'ERP Integration',
      'Claude Sonnet 5.5',
      'AI Opportunity Scoring',
      'AI-Validated Data Migration',
      'Workflow Automation',
      'Predictive Analytics',
    ],
    responsibilities: [
      'Led AI-assisted CRM process assessment and crafted the business-aligned Salesforce transformation roadmap',
      'Defined CRM–ERP integration, AI-validated data migration, dynamic opportunity scoring, and intelligent order validation requirements',
      'Established reconciliation monitoring, scoring-model validation, and commercial KPI tracking',
    ],
    outcomes: [
      'Reported/Target: Order processing time reduced from 28 days to 2 days (~93% reduction)',
      'Reported/Target: +25% lead conversion, +10–15% lead-to-order conversion, +35% forecast accuracy, and -20% inventory carrying costs',
      'Reported/Target: ₹4–6 Cr incremental annual revenue potential',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'CDIL (Domestic & Global Operations)' },
        { label: 'Engagement Type', value: 'AI-Powered CRM & ERP Transformation' },
        { label: 'Core Platforms', value: 'Salesforce CRM · Enterprise ERP · Claude Sonnet 5.5' },
        { label: 'Key Focus', value: 'Lead-to-Order Automation · Dynamic Opportunity Scoring · Cross-Selling' },
        { label: 'Delivery Partner', value: 'CoreOps.AI (Product Manager)' },
        { label: 'Outcome Framing', value: 'Reported & Brochure Target KPIs' },
      ],
      problemStatement: [
        'Legacy System Limitations: Existing legacy systems required modernisation through AI-enabled digital foundations to improve operational efficiency and business agility.',
        'Data Utilisation Challenges: The organisation needed to transform enterprise data into actionable business insights to support domestic and global operations.',
        'CRM–ERP Integration Gaps: Lack of integration between CRM and ERP systems limited end-to-end visibility across sales and order management.',
        'Slow Order Processing: Order creation took approximately 28 days, resulting in delays and operational inefficiencies.',
        'Limited Cross-Selling Visibility: Lack of consolidated customer and sales insights restricted identification of cross-selling opportunities.',
      ],
      projectScope: [
        'AI-Assisted Assessment: Identification of automation opportunities across existing CRM processes.',
        'Salesforce Transformation Roadmap: Development of a business-aligned roadmap for Salesforce modernisation.',
        'Intelligent Workflow Automation: Automation of lead management, customer engagement and sales workflows.',
        'AI-Validated Data Migration: Migration of enterprise data with AI-driven validation to maintain data integrity and contextual accuracy.',
        'ERP Integration and Reporting: Integration of Salesforce with ERP systems, supported by custom reports and predictive analytics.',
      ],
      solutionApproach: [
        'Salesforce–ERP Integration: Connected Salesforce with the ERP system to streamline the lead-to-order process and improve cross-selling visibility.',
        'AI-Driven Opportunity Scoring: Replaced static sales pipelines with dynamic, AI-powered opportunity scoring to improve lead prioritisation.',
        'Intelligent Order Processing: Leveraged AI capabilities to accelerate order validation and creation.',
        'Predictive Cross-Sell Intelligence: Enabled better identification of cross-selling opportunities through integrated customer and business data.',
        'Claude-Powered Intelligence: Leveraged Claude Sonnet 5.5 for order validation and cross-selling insights.',
      ],
      businessValueStatus:
        'Transformation Outcomes (Case Study) & AI-Powered CRM Outcomes (Solution Brochure) tracked separately for clarity.',
      businessValueHighlights: [
        { label: 'Order Processing Efficiency', value: '28 Days → 2 Days (~93% Faster)' },
        { label: 'Case Study Transformation', value: '↑ 25% Lead Conv · ↑ 35% Forecast · ↓ 20% Carrying Cost' },
        { label: 'Solution Brochure Impact', value: '₹4–6 Cr Incremental Annual Revenue · ↑ 10–15% Lead-to-Order' },
      ],
      businessValueTables: [
        {
          title: 'A. Transformation Outcomes — Case Study',
          columns: ['Business Outcome', 'Impact'],
          rows: [
            ['Lead Conversion', '25% increase'],
            ['Inventory Carrying Costs', '20% reduction'],
            ['Forecast Accuracy', '35% improvement'],
          ],
        },
        {
          title: 'B. AI-Powered CRM Outcomes — Solution Brochure',
          columns: ['Business Outcome', 'Impact'],
          rows: [
            ['Order Creation Time', 'Reduced from 28 days to 2 days'],
            ['Order Processing Efficiency', 'Approximately 93% faster'],
            ['Incremental Annual Revenue', '₹4–6 Cr'],
            ['Lead-to-Order Conversion', '10–15% improvement'],
          ],
        },
      ],
      businessValueDetails: [],
      risksTable: [
        { risk: 'Legacy system limitations', mitigation: 'AI-enabled Salesforce modernisation and ERP integration' },
        { risk: 'Underutilisation of enterprise data', mitigation: 'AI-powered analytics and predictive insights' },
        { risk: 'CRM–ERP integration gaps', mitigation: 'Integrated Salesforce and ERP ecosystem' },
        { risk: 'Data integrity during migration', mitigation: 'AI-validated data migration to preserve data quality and context' },
        { risk: 'Limited cross-selling visibility', mitigation: 'AI-driven opportunity scoring and cross-sell intelligence' },
        { risk: 'Inefficient order processing', mitigation: 'Intelligent order validation and automated workflows' },
      ],
      risksAndMitigation: [],
      objective: {
        headline:
          'Transform legacy CRM operations into an AI-powered, ERP-integrated Salesforce ecosystem that accelerates order processing, improves sales conversion, strengthens forecasting, enhances customer engagement and unlocks incremental revenue.',
      },
    },
  },
  {
    slug: 'hp-scheme-fraud-detection',
    title: 'HP: AI-Powered Scheme Fraud Detection',
    domain: 'Retail & Consumer',
    ownershipRole: 'Led',
    statusBadge: 'AI Risk & Fraud Detection',
    clientContext: 'HP · EMI, Cashback & Exchange Scheme Fraud Detection Across Retail Partner Network',
    summary:
      'AI-powered fraud detection platform consolidating retail sales, claims, and partner operations to risk-score 100% of EMI, cashback, and exchange claims before payout—delivering 3x fraud signal detection, >60% faster investigations, and ₹75 L–1.2 Cr prevented annual leakage.',
    businessChallenge:
      'Rapidly scaling EMI, cashback, and exchange affordability programs lacked real-time oversight; manual sample-based audits missed hidden misuse across thousands of retail points, allowing fraudulent claims to be paid before verification.',
    solution:
      'Consolidated retail sales, claims, and partner data into a unified intelligence layer applying pre-payout AI risk scoring, automated anomaly/partner red-flag detection, explainable risk flags, and Human-in-the-Loop (HITL) hold-and-review workflows.',
    technologies: [
      'Unified Data Intelligence',
      'Pre-Payout AI Risk Scoring',
      'Anomaly & Fraud Detection',
      'Explainable AI (Risk Flags)',
      'Human-in-the-Loop Validation',
      'Real-Time Alerting',
    ],
    responsibilities: [
      'Defined unified scheme-fraud monitoring product scope across sales, claims, and retail operations data',
      'Designed pre-payout risk-scoring workflow combining automated red-flag detection with explainable HITL review queues',
      'Aligned compliance and frontline investigation teams around fraud-detection velocity, zero manual overhead, and leakage prevention KPIs',
    ],
    outcomes: [
      '3x increase in fraud signal detection with >60% reduction in investigation time and zero additional manual overhead',
      '₹75 L–1.2 Cr annual scheme leakage prevented with 40–50% reduction in manual audit effort',
      '100% of scheme claims targeted for pre-payout AI risk scoring',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'HP (Retail EMI & Affordability Programs)' },
        { label: 'Industry', value: 'Retail & Consumer Electronics' },
        { label: 'Solution', value: 'AI-Powered Pre-Payout Scheme Fraud Detection' },
        { label: 'Programs Covered', value: 'Cashback, EMI & Exchange Affordability Schemes' },
        { label: 'Core Controls', value: 'Pre-Payout Risk Scoring · Explainable AI · HITL Hold & Review' },
        { label: 'Coverage Target', value: '100% Claims Risk-Scored Before Payout' },
      ],
      problemStatement: [
        'EMI and affordability programs were scaling rapidly across thousands of retail points without real-time oversight.',
        'Manual, sample-based audits failed to detect hidden scheme misuse across distributed partner networks.',
        'Fraudulent cashback, EMI, and exchange claims were being paid out before verification occurred.',
        'Limited monitoring exposed the business to direct financial leakage, margin pressure, and compliance risks.',
      ],
      projectScope: [
        'Data Integration: Consolidate sales, claims, and retail operations data into one unified analytical view.',
        'Fraud Detection: Identify unusual usage patterns and suspicious claim clusters automatically.',
        'Early-Warning Signals: Detect claim anomalies and partner-level red flags before settlement.',
        'Real-Time Monitoring: Generate real-time alerts for suspicious activities across retail locations.',
        'Investigation Support: Deliver explainable risk insights directly to frontline and compliance investigation teams.',
      ],
      solutionApproach: [
        'Unified Data Intelligence: Consolidate cross-channel sales, claims, and partner data for complete fraud visibility.',
        'AI-Powered Risk Scoring: Evaluate every individual scheme claim prior to payout.',
        'Automated Fraud Detection: Surface anomalous transactions, repeat patterns, and partner-level misuse.',
        'Human-in-the-Loop Validation: Hold high-risk suspicious claims for human investigation and final approval.',
        'Explainable AI: Attach clear, human-readable explanations to every risk flag to accelerate investigation decisions.',
      ],
      businessValueStatus:
        'Reported & Targeted Program Outcomes — Pre-payout risk scoring targeting 100% claim coverage with explainable HITL governance.',
      businessValueHighlights: [
        { label: 'Fraud Signal Detection', value: '3× Increase · >60% Faster Investigation' },
        { label: 'Annual Leakage Prevented', value: '₹75 L – 1.2 Cr' },
        { label: 'Audit Efficiency', value: '40–50% Less Audit Effort · Zero Added Overhead' },
      ],
      businessValueTables: [
        {
          title: 'Reported & Targeted Business KPIs',
          columns: ['Business KPI', 'Improvement'],
          rows: [
            ['Fraud Signal Detection', '3x increase'],
            ['Investigation Time', '>60% reduction'],
            ['Additional Manual Overhead', 'Zero'],
            ['Annual Scheme Leakage Prevented', '₹75 L–1.2 Cr'],
            ['Manual Audit Effort', '40–50% reduction'],
            ['Claims Risk-Scored Before Payout', '100% (target)'],
          ],
        },
      ],
      businessValueDetails: [],
      risksTable: [
        { risk: 'Hidden fraudulent claims', mitigation: 'AI-powered risk scoring across all claims.' },
        { risk: 'Monitoring gaps across retail locations', mitigation: 'Unified data intelligence and real-time monitoring.' },
        { risk: 'False-positive fraud alerts', mitigation: 'Human review and validation of suspicious claims.' },
        { risk: 'Lack of transparency in AI decisions', mitigation: 'Provide explainable risk flags for every suspicious claim.' },
        { risk: 'Delayed fraud detection', mitigation: 'Real-time alerts to frontline and compliance teams.' },
      ],
      risksAndMitigation: [],
      objective: {
        headline:
          'Build an AI-powered fraud detection system that identifies suspicious scheme claims before payout, reduces financial leakage, strengthens compliance and minimises manual audit effort.',
      },
    },
  },
  {
    slug: 'iffco-inventory-optimisation-oci-ebs',
    title: 'IFFCO: AI-Powered Inventory Optimisation (OCI & Oracle EBS)',
    domain: 'Enterprise AI',
    ownershipRole: 'Led',
    statusBadge: 'OCI & Oracle EBS Analytics',
    clientContext: 'IFFCO · Plant & Spares Inventory Intelligence on Oracle Cloud Infrastructure (OCI) & Oracle EBS',
    summary:
      'Deployed AI-powered natural-language inventory intelligence on Oracle Cloud Infrastructure (OCI) natively integrated with Oracle E-Business Suite (EBS)—eliminating IT SQL bottlenecks and driving 25% lower carrying costs, 20% lower spares inventory, and ₹50 Cr inventory savings.',
    businessChallenge:
      'Substantial working capital was tied up in slow-moving and obsolete stock across plants, while outdated SQL-based reports restricted real-time visibility to technical IT teams and slowed procurement and planning decisions.',
    solution:
      'Deployed a secure self-service AI analytics platform on Oracle Cloud Infrastructure with real-time native Oracle EBS integration, enabling procurement, planning, and operations teams to query inventory in plain language without writing SQL.',
    technologies: [
      'Oracle Cloud Infrastructure (OCI)',
      'Oracle E-Business Suite (EBS)',
      'Natural-Language Querying (NLQ)',
      'AI Inventory Intelligence',
      'Self-Service Analytics',
      'Enterprise Cloud Security',
    ],
    responsibilities: [
      'Defined self-service inventory intelligence scope connecting Oracle EBS plant/spares data with plain-language AI querying on OCI',
      'Aligned procurement, planning, and operations stakeholders to eliminate IT reporting bottlenecks while maintaining enterprise security',
      'Established data-quality, inventory-metric, and AI-recommendation validation controls',
    ],
    outcomes: [
      '₹50 Cr inventory savings with 25% reduction in inventory carrying costs and 20% reduction in spares inventory',
      '100% elimination of technical SQL/IT reporting dependencies and bottlenecks',
      'Secure, scalable business self-service analytics across procurement, planning, and plant operations',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'IFFCO (Multi-Plant Manufacturing & Procurement Operations)' },
        { label: 'Cloud Platform', value: 'Oracle Cloud Infrastructure (OCI)' },
        { label: 'ERP Integration', value: 'Native Oracle E-Business Suite (EBS)' },
        { label: 'Core Capability', value: 'Natural-Language Inventory Intelligence & Self-Service Analytics' },
        { label: 'Business Teams', value: 'Procurement, Planning & Plant Operations' },
        { label: 'Headline Impact', value: '₹50 Cr Inventory Savings · ↓ 25% Carrying Costs' },
      ],
      problemStatement: [
        'High working capital was tied up in slow-moving and obsolete inventory across multiple plants.',
        'Outdated SQL-based reporting limited real-time visibility into plant and spares inventory performance.',
        'Enterprise data access was restricted to technical teams, creating IT bottlenecks for routine business insights.',
        'Fragmented visibility across procurement, planning, and operations hindered inventory optimisation and timely decision-making.',
      ],
      projectScope: [
        'Cloud Deployment: Deploy the analytics solution securely on Oracle Cloud Infrastructure (OCI).',
        'ERP Integration: Integrate natively with Oracle E-Business Suite (EBS) for real-time enterprise data access.',
        'Natural-Language Data Access: Enable business users to retrieve insights through plain-language queries.',
        'Inventory Intelligence: Generate AI-driven insights across procurement, planning, and plant operations.',
        'Business Self-Service Analytics: Remove reliance on technical teams for ad-hoc reports and inventory analysis.',
      ],
      solutionApproach: [
        'Secure Cloud Architecture: Deploy within the enterprise Oracle Cloud Infrastructure security perimeter.',
        'Real-Time Data Integration: Connect directly to Oracle EBS to surface up-to-date inventory and procurement data.',
        'Natural-Language Queries: Allow business stakeholders to ask questions in plain language instead of writing SQL.',
        'AI-Powered Insights: Surface slow-moving/obsolete stock flags and actionable inventory optimization recommendations.',
        'Self-Service Analytics: Empower non-technical business users with governed direct access to enterprise data.',
      ],
      businessValueStatus:
        'Reported & Targeted Business Outcomes — Working-capital release and full elimination of IT reporting bottlenecks.',
      businessValueHighlights: [
        { label: 'Inventory Savings', value: '₹50 Cr' },
        { label: 'Carrying & Spares Reduction', value: '↓ 25% Carrying Costs · ↓ 20% Spares' },
        { label: 'Reporting Agility', value: '100% Elimination of SQL / IT Bottlenecks' },
      ],
      businessValueTables: [
        {
          title: 'Reported & Targeted Business KPIs',
          columns: ['Business KPI', 'Improvement'],
          rows: [
            ['Inventory Carrying Costs', '↓ 25%'],
            ['Technical Dependencies / Bottlenecks', '100% elimination'],
            ['Spares Inventory', '↓ 20%'],
            ['Inventory Savings', '₹50 Cr'],
            ['Data Accessibility', 'Improved business self-service'],
            ['Cloud Infrastructure', 'Secure and scalable performance'],
          ],
        },
      ],
      businessValueDetails: [],
      risksTable: [
        { risk: 'Excess working capital locked in inventory', mitigation: 'AI-driven inventory insights to identify slow-moving and obsolete stock.' },
        { risk: 'Limited access to enterprise data', mitigation: 'Enable natural-language data access for business users.' },
        { risk: 'ERP integration challenges', mitigation: 'Establish native Oracle EBS integration.' },
        { risk: 'Data security and confidentiality risks', mitigation: 'Deploy within secure Oracle Cloud Infrastructure.' },
        { risk: 'Dependence on technical teams', mitigation: 'Implement self-service analytics and natural-language querying.' },
        { risk: 'Inaccurate inventory insights', mitigation: 'Validate data quality, inventory metrics and AI-generated recommendations.' },
      ],
      risksAndMitigation: [],
      objective: {
        headline:
          'Transform inventory management through AI-powered analytics and secure cloud integration, enabling business teams to access real-time insights, optimise inventory levels, reduce working capital and improve operational decision-making.',
      },
    },
  },
  {
    slug: 'dell-ai-powered-shopping-assistant-pc-gaming',
    title: 'Dell: AI-Powered Shopping Assistant (PC & Gaming)',
    domain: 'Retail & Consumer',
    ownershipRole: 'Led',
    statusBadge: 'Multilingual Conversational Commerce',
    clientContext: 'Dell & Alienware · Conversational PC & Gaming Shopping Assistant (English, Hindi & Hinglish)',
    summary:
      'Multilingual conversational AI shopping assistant for Dell and Alienware matching preferred games to verified PC specifications with live store catalog pricing, Steam requirements intelligence, Redis caching, promotional offers, accessory attach recommendations, and guided checkout.',
    businessChallenge:
      'Gamers struggled to map preferred games and technical specs to the right Dell or Alienware laptop, resulting in 15–20 minute search friction, lost conversions, missed promotional offers, lower accessory attach rates, and unmet demand for English, Hindi, and Hinglish shopping support.',
    solution:
      'Built an intent-aware conversational AI assistant combining LLM tool orchestration, live Dell store catalog APIs, Steam Store and web-search game requirement lookup, Redis caching, multilingual English/Hindi/Hinglish interaction, and guided selection-to-checkout flows.',
    technologies: [
      'Conversational AI & Tool Orchestration',
      'Dell Store Catalog API',
      'Steam Store & Web Search',
      'Redis Caching',
      'English / Hindi / Hinglish NLP',
      'Offer & Accessory Engine',
      'Conversation Safety Guardrails',
    ],
    responsibilities: [
      'Defined conversational commerce journey spanning game-to-PC matching, live stock/pricing, offer application, accessory recommendations, and guided checkout',
      'Specified multilingual English, Hindi, and Hinglish support alongside verified Steam/catalog grounding to prevent recommendation hallucinations',
      'Designed Redis caching, API retry/fallback resilience, and expected conversion/attach-rate validation KPIs',
    ],
    outcomes: [
      'Expected: +1–2% online conversion (₹1–2 Cr revenue impact per ₹100 Cr online sales) and +5–8% accessory attach rate',
      'Estimated: Shopper search time reduced from 15–20 minutes to 2–3 minutes (~80–85% faster discovery)',
      'Enhanced multilingual shopping experience across English, Hindi, and Hinglish from discovery through checkout',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer / Brands', value: 'Dell & Alienware (PC & Gaming Commerce)' },
        { label: 'Industry', value: 'Retail & Consumer Electronics (E-Commerce)' },
        { label: 'Core Solution', value: 'Multilingual AI-Powered Conversational Shopping Assistant' },
        { label: 'Languages Supported', value: 'English, Hindi & Hinglish' },
        { label: 'Live Integrations', value: 'Dell Store Catalog API · Steam Store · Web Search · Redis Cache' },
        { label: 'Outcome Framing', value: 'Expected Business Impact & Discovery-Time Estimates' },
      ],
      problemStatement: [
        'Gamers struggled to identify the right Dell or Alienware laptop for their preferred games and performance expectations.',
        'Shoppers found technical hardware specifications difficult to interpret when verifying game compatibility.',
        'High discovery friction caused lost sales, missed promotional offers, and lower gaming accessory attach rates.',
        'Customers lacked real-time visibility into live product availability, store inventory, pricing, and offers.',
        'Shoppers needed natural, personalised assistance across English, Hindi, and Hinglish.',
      ],
      projectScope: [
        'AI Shopping Assistant: Conversational assistant tailored for Dell and Alienware shoppers.',
        'Game-to-PC Matching: Recommend laptops matched to specific games, use cases, and verified system requirements.',
        'Live Product Discovery: Retrieve real-time product availability, pricing, and store inventory.',
        'Offer Application: Automatically surface and apply relevant promotional offers.',
        'Accessory Recommendations: Suggest compatible gaming accessories aligned to selected laptops.',
        'Multilingual Support: Seamless shopper conversations in English, Hindi, and Hinglish.',
        'Guided Checkout: Assist customers end-to-end from product discovery through checkout.',
      ],
      solutionApproach: [
        'Conversational AI: Intent-detection and natural-language product consultation across English, Hindi, and Hinglish.',
        'Intelligent Recommendations: Grounded game-to-laptop matching backed by verified hardware and game specifications.',
        'Live Data Integration: Direct connection to Dell’s store catalog API for real-time availability, SKUs, and pricing.',
        'Game Requirements Intelligence: Steam Store and web-search integrations pulling authoritative game requirements.',
        'AI Orchestration & Caching: LLM tool execution paired with Redis caching for low-latency repeat lookups.',
        'Guided Shopping: Smooth conversational handoff from discovery and accessory bundling into checkout.',
      ],
      businessValueStatus:
        'Note: Search-time savings are assumption-based estimates requiring validation with Dell customer data; conversion and revenue figures represent expected business impact rather than independently verified realised results.',
      businessValueHighlights: [
        { label: 'Online Conversion & Revenue (Expected)', value: '↑ 1–2% · ₹1–2 Cr per ₹100 Cr Sales' },
        { label: 'Accessory Attach Rate (Expected)', value: '↑ 5–8%' },
        { label: 'Shopper Search Time (Estimated)', value: '15–20 Min → 2–3 Min (~80–85% Faster)' },
      ],
      businessValueTables: [
        {
          title: 'Expected Business KPIs',
          columns: ['Business KPI', 'Expected Improvement'],
          rows: [
            ['Online Conversion', '↑ 1–2%'],
            ['Revenue Impact', '₹1–2 Cr per ₹100 Cr online sales'],
            ['Accessory Attach Rate', '↑ 5–8%'],
            ['Shopper Search Time', '15–20 minutes → 2–3 minutes'],
            ['Search Time Reduction', '~80–85%'],
          ],
        },
      ],
      businessValueDetails: [
        'Faster product discovery and personalised gaming recommendations.',
        'Higher conversion and accessory attach revenue via relevant add-on suggestions.',
        'Lower shopper cognitive load verifying game compatibility and technical specs.',
        'Streamlined conversational shopping journey from discovery to checkout.',
      ],
      risksTable: [
        { risk: 'Incorrect laptop recommendations', mitigation: 'Validate recommendations against verified game system requirements.' },
        { risk: 'Outdated pricing or stock information', mitigation: 'Retrieve live product data from Dell’s catalog API.' },
        { risk: 'Incorrect game compatibility information', mitigation: 'Integrate trusted game requirement sources such as Steam.' },
        { risk: 'AI hallucinations', mitigation: 'Ground recommendations in verified product and game data.' },
        { risk: 'API failures or external dependencies', mitigation: 'Implement error handling, retries and fallback mechanisms.' },
        { risk: 'Slow response times', mitigation: 'Use Redis caching for frequently accessed game and search results.' },
        { risk: 'Unsafe or inappropriate AI responses', mitigation: 'Implement conversation safety checks.' },
        { risk: 'Customer data and API security', mitigation: 'Secure API credentials and manage configurations through environment variables.' },
      ],
      risksAndMitigation: [],
      objective: {
        headline:
          'Build an AI-powered conversational shopping assistant that simplifies gaming laptop discovery, matches games with suitable Dell and Alienware PCs, provides real-time pricing and offers, recommends relevant accessories and guides customers through checkout.',
        strategicGoal:
          'Improve online conversion, increase accessory revenue and deliver a faster, personalised and intelligent customer shopping experience.',
      },
    },
  },
  {
    slug: 'panasonic-dynamics-ax-2012-modernization-cf-pbms',
    title: 'Panasonic: Dynamics AX 2012 Modernization (CF & PBMS)',
    domain: 'Automation',
    ownershipRole: 'Led',
    statusBadge: 'Legacy Modernization · 80–98% Faster',
    clientContext: 'Panasonic · Consumer Finance (CF) & Partner Budget Management System (PBMS) Modernization',
    summary:
      'Modernised end-of-life Dynamics AX 2012 / VBA applications powering Panasonic’s Consumer Finance (CF) and Partner Budget Management System (PBMS) into a distributed, API-first platform with AI-recovered business rules, SSO/RBAC, and 6 enterprise integrations—driving 80–98% faster processing and ~94% faster scheme approvals.',
    businessChallenge:
      'Legacy Dynamics AX 2012 / VBA applications for CF and PBMS suffered slow processing, hanging, frequent timeouts, manual operational overhead, rigid integrations, and end-of-life technology risk impacting Panasonic users, dealers, and partners.',
    solution:
      'Executed targeted re-engineering of critical CF and PBMS workflows onto a distributed, API-first architecture using AI-assisted business-rule recovery from legacy VBA code, reconciled data migration, SSO/RBAC security, enterprise integrations (SAP, Salesforce, PRISM, NBFC Partners, DMP), 100+ SIT scenarios, 50+ UAT modules, and war-room hypercare.',
    technologies: [
      'Dynamics AX 2012 / VBA Modernization',
      'Distributed API-First Architecture',
      'AI Business-Rule Recovery',
      'SAP & Salesforce Integration',
      'PRISM / NBFC / DMP Integrations',
      'SSO & RBAC Security',
      'Data Migration & Reconciliation',
      'RAID & Hypercare Governance',
    ],
    responsibilities: [
      'Scoped targeted modernization of high-impact CF and PBMS workflows rather than a high-risk full ERP rip-and-replace',
      'Led AI-assisted legacy VBA business-rule recovery, SME validation, data reconciliation, and 6-system integration dependency management',
      'Governed 100+ SIT scenarios, 50+ UAT modules, live RAID tracking, change control, and war-room hypercare exit criteria',
    ],
    outcomes: [
      '80–98% faster overall processing speed; scheme approval cycle cut from 24 hours to 1–2 hours (~94% faster)',
      'Major functional gains: +98% notifications, +93% attachment upload, +92% Excel upload, +91% login, +90% reports, +83% navigation & DO Request API',
      '100+ SIT scenarios and 50+ UAT modules completed with zero reported post-deployment errors, 2x application lifetime, and 100% AI readiness',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'Panasonic (Internal Users, Dealers & Business Partners)' },
        { label: 'Legacy Systems', value: 'End-of-Life Dynamics AX 2012 & VBA (CF & PBMS)' },
        { label: 'Target Architecture', value: 'Distributed, API-First Modern Application Platform' },
        { label: 'Enterprise Integrations', value: 'SAP · Salesforce · PRISM · NBFC Partners · DMP · SSO' },
        { label: 'Quality Assurance', value: '100+ SIT Scenarios · 50+ UAT Modules · Zero Reported Defects' },
        { label: 'Headline Speed Lift', value: '↑ 80–98% Overall · Scheme Approvals 24h → 1–2h' },
      ],
      journeyLabel: 'Implementation Lifecycle',
      journeyTitle: 'End-to-End Legacy Modernization Flow',
      journeyStates: [
        'Legacy Assessment',
        'Application Re-engineering',
        'Data Migration',
        'System Integration',
        'SIT',
        'UAT',
        'Go-Live & Hypercare',
      ],
      problemStatement: [
        'The legacy Dynamics AX 2012 / VBA platform supporting Consumer Finance (CF) and Partner Budget Management System (PBMS) suffered from slow processing, application hanging, and frequent timeouts.',
        'Heavy manual operational overhead and rigid integrations constrained business agility.',
        'Complex CF and PBMS rules made the legacy application difficult to maintain, scale, and evolve.',
        'Dynamics AX 2012 reaching end-of-life introduced critical technology continuity and vendor-support risks.',
        'Multiple external integrations amplified security, scalability, and operational reliability risks for Panasonic users, dealers, and partners.',
      ],
      projectScope: [
        'Application Modernization: Modernise high-value critical functionalities of Consumer Finance (CF) and PBMS rather than replacing the entire Dynamics AX footprint.',
        'Data Migration: Migrate legacy datasets with rigorous reconciliation to preserve financial and operational accuracy.',
        'Security & Access Management: Implement enterprise Single Sign-On (SSO) and Role-Based Access Control (RBAC).',
        'System Integrations: Integrate seamlessly with SAP, Salesforce, PRISM, NBFC Partners, DMP, and SSO.',
        'Testing, Training & Support: Complete SIT and UAT validation, user documentation, training, and post-go-live hypercare.',
      ],
      solutionApproach: [
        'Legacy System Assessment: Analysed existing Dynamics AX 2012 and VBA codebases to map processes, dependencies, and bottlenecks.',
        'Application Re-engineering & Modern Architecture: Redesigned workflows onto a distributed, API-first architecture preserving critical business rules.',
        'AI Business-Rule Recovery: Applied AI to uncover and document undocumented business logic embedded in legacy VBA code.',
        'Data Migration & Reconciliation: Migrated historical/active data and reconciled outputs directly against the legacy platform.',
        'Security, Integrations & Validation: Delivered 6 enterprise integrations with SSO/RBAC, validated across 100+ SIT scenarios and 50+ UAT modules, followed by structured hypercare.',
      ],
      businessValueStatus:
        'Note: Additional reconciliation (8 days → 2 hours), offer-engine uptime (99.99%), and annual cost-avoidance (₹45–60 lakh) figures require attribution confirmation; performance and outcome claims should be validated against actual production measurements.',
      businessValueHighlights: [
        { label: 'Overall Processing Speed', value: '↑ 80–98% Faster' },
        { label: 'Scheme Approval Cycle', value: '24 Hours → 1–2 Hours (~94% Faster)' },
        { label: 'Quality & Stability', value: '100+ SIT · 50+ UAT · Zero Post-Go-Live Errors' },
      ],
      businessValueTables: [
        {
          title: 'Operational Performance Improvements',
          columns: ['Business Function', 'Performance Improvement'],
          rows: [
            ['Overall Processing Speed', '↑ 80–98%'],
            ['Scheme Approval Cycle', '24 hours → 1–2 hours (~94% faster)'],
            ['Login Performance', '↑ 91%'],
            ['Attachment Upload', '↑ 93%'],
            ['Excel Upload', '↑ 92%'],
            ['Notifications', '↑ 98%'],
            ['Reports', '↑ 90%'],
            ['Navigation', '↑ 83%'],
            ['DO Request API', '↑ 83%'],
          ],
        },
        {
          title: 'Quality & Business Outcomes',
          columns: ['KPI', 'Outcome'],
          rows: [
            ['SIT Scenarios Completed', '100+'],
            ['UAT Modules Completed', '50+'],
            ['Application Lifetime', '2x improvement'],
            ['AI Readiness', '100%'],
            ['Post-Deployment Errors', 'Zero reported'],
          ],
        },
      ],
      businessValueDetails: [
        'Additional impact figures (pending attribution confirmation): reconciliation cycle reduced from 8 days to 2 hours, offer-engine uptime of 99.99%, and estimated annual cost avoidance of ₹45–60 lakh.',
      ],
      risksTable: [
        { risk: 'Undocumented business logic in legacy VBA code', mitigation: 'Conduct legacy assessment, recover business rules, validate with SMEs and perform business UAT.' },
        { risk: 'Data inconsistency during migration', mitigation: 'Implement data validation, reconciliation and business sign-off.' },
        { risk: 'External system integration dependencies', mitigation: 'Maintain an integration dependency map, assign system owners and establish escalation mechanisms.' },
        { risk: 'Production defects after deployment', mitigation: 'Implement hypercare, war-room support and severity-based defect management.' },
        { risk: 'User adoption challenges', mitigation: 'Provide user training, documentation and structured business support.' },
        { risk: 'Scope creep during modernization', mitigation: 'Implement change control to assess impacts on scope, timeline, cost and risk.' },
        { risk: 'Delayed project stabilization', mitigation: 'Establish stabilization checkpoints and track critical defects, performance and business sign-off.' },
      ],
      risksAndMitigation: [],
      governanceNote:
        'Project Governance: Maintained a live RAID log (Risks, Assumptions, Issues and Dependencies) with accountable owners and defined hypercare exit criteria before transitioning to business-as-usual (BAU) support.',
      objective: {
        headline:
          'Modernise Panasonic’s legacy Dynamics AX 2012 applications supporting Consumer Finance and PBMS by re-engineering critical business processes, improving system performance, strengthening security, enabling enterprise integrations and reducing operational complexity.',
        strategicGoal:
          'Deliver a faster, scalable, secure and maintainable enterprise platform while ensuring business continuity and minimising disruption to Panasonic users, dealers and partners.',
      },
    },
  },
  {
    slug: 'dr-reddys-laboratories-sap-carve-out-assessment',
    title: 'Dr. Reddy’s Laboratories: SAP Carve-Out Assessment',
    domain: 'SAP Transformation',
    ownershipRole: 'Led',
    statusBadge: 'CIO Validated · 90% Lower Risk',
    clientContext: 'Dr. Reddy’s Laboratories · Global Pharmaceutical Enterprise SAP Carve-Out & Landscape Assessment',
    summary:
      'AI-powered SAP landscape diagnostic and carve-out blueprint enabling Dr. Reddy’s Laboratories to separate a geographical SAP instance without disrupting global operations—delivering 90% reduction in business disruption risk, 100% cost certainty, and seamless global SAP continuity.',
    businessChallenge:
      'Carving out a separate geographical SAP instance carried high risk across complex application, integration, and data dependencies—compounded by limited visibility into licensing, implementation costs, and resource effort.',
    solution:
      'Applied AI-powered dependency analysis across applications, integrations, and data flows to establish a structured carve-out strategy, full cost/licensing/effort model, and step-by-step implementation blueprint preserving seamless global SAP continuity.',
    technologies: [
      'SAP Landscape Diagnostics',
      'AI-Powered Dependency Mapping',
      'SAP Carve-Out Architecture',
      'Licensing & Cost Modeling',
      'Global Integration Continuity',
      'BCP & Risk Planning',
    ],
    responsibilities: [
      'Led comprehensive SAP landscape diagnostic covering applications, integrations, and cross-system data flows',
      'Structured cost, licensing, and resource effort estimation providing 100% cost certainty for executive and BCP planning',
      'Delivered step-by-step geographical carve-out implementation blueprint preserving seamless global SAP integration',
    ],
    outcomes: [
      '90% reduction in business disruption risk through AI-powered dependency mapping',
      '100% cost certainty across licensing requirements, implementation costs, and resource effort',
      'Seamless integration continuity with the global SAP environment, validated by a testimonial from the CIO of Dr. Reddy’s Laboratories',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'Dr. Reddy’s Laboratories (Global Pharmaceuticals)' },
        { label: 'Engagement Type', value: 'AI-Powered SAP Carve-Out Assessment & Blueprint' },
        { label: 'Core Objective', value: 'Zero-Disruption Geographical SAP Instance Separation' },
        { label: 'Key Approach', value: 'AI Dependency Mapping · Cost/Licensing Estimation · Step-by-Step Blueprint' },
        { label: 'Executive Validation', value: 'Testimonial from the CIO of Dr. Reddy’s Laboratories' },
        { label: 'Headline Impact', value: '90% Lower Disruption Risk · 100% Cost Certainty' },
      ],
      problemStatement: [
        'SAP Landscape Separation: The customer needed to carve out a separate SAP instance for one geography without disrupting the existing global SAP landscape or the future-state environment.',
        'Integration Complexity: Deep dependencies across applications, integrations, and data flows made separation complex and high-risk.',
        'Cost and Effort Visibility: Limited visibility into implementation costs, licensing requirements, and resource effort constrained executive planning and decision-making.',
      ],
      projectScope: [
        'SAP Landscape Assessment: Comprehensive diagnostic of the existing SAP landscape including applications, integrations, and data flows.',
        'Cost and Effort Estimation: Detailed assessment of SAP licensing requirements, implementation costs, and resource effort.',
        'Implementation Blueprint: Development of a step-by-step execution roadmap for the geographical SAP carve-out.',
        'Global Integration Continuity: Architecture and integration approach maintaining seamless continuity with the existing global SAP environment.',
      ],
      solutionApproach: [
        'AI-Powered Dependency Analysis: Leveraged AI-powered analysis to identify and map dependencies across the SAP landscape.',
        'Carve-Out Strategy: Used dependency insights to define a structured, low-risk approach for separating the geographical SAP instance.',
        'Implementation Blueprint: Delivered a sequenced, step-by-step plan guiding carve-out execution.',
        'Integration Continuity: Designed interfaces and coexistence patterns preserving uninterrupted global SAP operations.',
      ],
      businessValueStatus:
        'Customer Validation: Includes an executive testimonial from the CIO of Dr. Reddy’s Laboratories.',
      businessValueHighlights: [
        { label: 'Business Disruption Risk', value: '90% Reduction via Dependency Mapping' },
        { label: 'Financial Planning', value: '100% Cost Certainty' },
        { label: 'Global Operations', value: 'Seamless Global SAP Continuity' },
      ],
      businessValueTables: [
        {
          title: 'Business Value & Outcomes',
          columns: ['Business Outcome', 'Impact'],
          rows: [
            ['Reduced Business Disruption Risk', '90% reduction through dependency mapping'],
            ['Cost Visibility', '100% cost certainty'],
            ['Global SAP Continuity', 'Seamless integration with the global SAP environment'],
          ],
        },
      ],
      businessValueDetails: [
        'Customer Validation: The engagement includes a testimonial from the CIO of Dr. Reddy’s Laboratories.',
      ],
      risksTable: [
        { risk: 'Complex application and integration dependencies', mitigation: 'AI-powered dependency mapping' },
        { risk: 'Data dependencies across SAP landscapes', mitigation: 'Early identification and visibility of dependencies' },
        { risk: 'Unclear implementation costs', mitigation: 'Cost assessment and estimation' },
        { risk: 'Potential business disruption during carve-out', mitigation: 'Structured implementation blueprint and dependency-led planning' },
        { risk: 'Business continuity planning challenges', mitigation: 'Improved cost visibility to support BCP planning' },
      ],
      risksAndMitigation: [],
      objective: {
        headline:
          'De-risk geographical SAP carve-out for Dr. Reddy’s Laboratories through AI-powered dependency analysis, full cost certainty, and a step-by-step blueprint preserving seamless global SAP continuity.',
      },
    },
  },
  {
    slug: 'synokem-salesforce-value-recovery',
    title: 'Synokem: Salesforce Value Recovery (Pharma CDMO)',
    domain: 'Healthcare',
    ownershipRole: 'Led',
    statusBadge: 'CFO Validated · 80% Faster Resolution',
    clientContext: 'Synokem · Leading Pharmaceutical Contract Development & Manufacturing Organisation (CDMO across 30+ Countries)',
    summary:
      'AI-led Salesforce diagnostics and pharmaceutical CDMO value recovery resolving a months-old critical issue within 24 hours without handover—delivering 80% faster issue resolution, 100% pharmaceutical workflow alignment, seamless SAP S/4HANA integration readiness, and a continuous shared services support model.',
    businessChallenge:
      'Critical Salesforce issues remained unresolved for months due to gaps in technical depth and specialised pharmaceutical contract-manufacturing domain expertise, eroding user confidence, adoption, and S/4HANA integration readiness.',
    solution:
      'Combined deep-dive Salesforce specialist assessment with AI-led diagnostics to resolve a months-old critical blocker in 24 hours, realigned workflows to pharmaceutical CDMO operations, established SAP S/4HANA integration readiness, and instituted a centralised shared services support model.',
    technologies: [
      'Salesforce CRM',
      'AI-Led Diagnostics',
      'Pharmaceutical CDMO Workflows',
      'SAP S/4HANA Integration Readiness',
      'Shared Services Support Model',
      'Agile Enhancements',
    ],
    responsibilities: [
      'Led deep-dive Salesforce root-cause assessment pairing AI diagnostics with pharmaceutical contract-manufacturing domain expertise',
      'Resolved long-pending critical production blockers within 24 hours without requiring a formal handover',
      'Established centralised shared services support and SAP S/4HANA integration readiness aligned 100% with pharma CDMO workflows',
    ],
    outcomes: [
      '80% improvement in issue resolution speed; months-old critical issue resolved within 24 hours without handover',
      '100% alignment with pharmaceutical contract-manufacturing workflows and seamless SAP S/4HANA integration readiness',
      'Validated by a testimonial from the CFO of a leading CDMO operating across 30+ countries',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'Synokem (Leading Pharmaceutical CDMO · 30+ Countries)' },
        { label: 'Industry', value: 'Healthcare & Pharmaceutical Contract Manufacturing' },
        { label: 'Engagement Type', value: 'Salesforce Value Recovery & Shared Services Transformation' },
        { label: 'Key Breakthrough', value: 'Months-Old Critical Issue Resolved Within 24 Hours (No Handover)' },
        { label: 'ERP Alignment', value: 'Seamless SAP S/4HANA Integration Readiness' },
        { label: 'Executive Validation', value: 'Testimonial from CFO (CDMO Operating Across 30+ Countries)' },
      ],
      problemStatement: [
        'Long-Pending Salesforce Issues: Critical Salesforce issues had remained unresolved for several months, directly disrupting business operations.',
        'Limited Domain Expertise: Lack of specialised pharmaceutical contract-manufacturing knowledge hindered diagnosing and fixing business-specific workflow failures.',
        'Technical Expertise Gaps: Limited Salesforce technical depth degraded issue turnaround, user confidence, and overall CRM adoption.',
      ],
      projectScope: [
        'Root-Cause Analysis: Comprehensive diagnosis of long-pending Salesforce issues to pinpoint underlying technical and functional causes.',
        'Domain-Led Resolution: Implementation of targeted fixes aligned with pharmaceutical contract-manufacturing workflows.',
        'Shared Services Support Model: Centralised ongoing support model for rapid issue resolution and agile continuous enhancements.',
        'Integration Readiness: Closing technical and workflow gaps to enable seamless SAP S/4HANA integration.',
      ],
      solutionApproach: [
        'Salesforce Deep-Dive Assessment: Specialist assessment uncovering critical technical and functional failure modes.',
        'AI-Led Diagnostics: Applied AI-powered diagnostics to pinpoint root cause and resolve a months-old critical issue within 24 hours without requiring a handover.',
        'Domain-Specific Optimisation: Embedded pharmaceutical CDMO expertise to close workflow gaps and align Salesforce to core business operations.',
        'Continuous Support: Transitioned to a shared services model delivering sustained velocity and continuous enhancements.',
      ],
      businessValueStatus:
        'Customer Validation: Includes an executive testimonial from the CFO of a leading CDMO operating across 30+ countries.',
      businessValueHighlights: [
        { label: 'Issue Resolution Speed', value: '80% Improvement · Critical Fix in 24 Hours' },
        { label: 'Process Alignment', value: '100% Pharma CDMO Workflow Alignment' },
        { label: 'ERP Readiness', value: 'Seamless SAP S/4HANA Integration Readiness' },
      ],
      businessValueTables: [
        {
          title: 'Business Value & Outcomes',
          columns: ['Business Outcome', 'Impact'],
          rows: [
            ['Faster Issue Resolution', '80% improvement in issue resolution speed'],
            ['SAP Integration Readiness', 'Seamless S/4HANA integration readiness'],
            ['Business Process Alignment', '100% alignment with pharmaceutical workflows'],
            ['Critical Issue Resolution', 'A months-old critical issue resolved within 24 hours'],
          ],
        },
      ],
      businessValueDetails: [
        'Customer Validation: The engagement includes a testimonial from the CFO of a leading Contract Development and Manufacturing Organisation (CDMO) operating across 30+ countries.',
      ],
      risksTable: [
        { risk: 'Long-pending Salesforce issues', mitigation: 'AI-led diagnostics and expert-led root-cause analysis' },
        { risk: 'Limited pharmaceutical domain expertise', mitigation: 'Domain-led workflow assessment and resolution' },
        { risk: 'Technical expertise gaps', mitigation: 'Involvement of specialised Salesforce experts' },
        { risk: 'Low user confidence and adoption', mitigation: 'Alignment of Salesforce workflows with business requirements' },
        { risk: 'Recurring issues and support dependency', mitigation: 'Shared services model with continuous support and agile enhancements' },
      ],
      risksAndMitigation: [],
      objective: {
        headline:
          'Recover Salesforce business value for a global pharmaceutical CDMO through AI-led diagnostics, domain-aligned workflow fixes, S/4HANA integration readiness, and a sustainable shared services model.',
      },
    },
  },
  {
    slug: 'nm-india-nurnbergmesse-360-digital-shift',
    title: 'NM India (NürnbergMesse): 360° Digital Shift',
    domain: 'Enterprise AI',
    ownershipRole: 'Led',
    statusBadge: '3X GTM · 7 Systems → 1',
    clientContext: 'NM India (NürnbergMesse) · Enterprise 360° Digital Transformation, AI-Ready Architecture & Consolidation (CoreOps.AI)',
    summary:
      'Insight-led 360° digital transformation for NM India (NürnbergMesse) unifying 7 fragmented systems into 1 scalable, secure, AI-ready foundation—delivering 25% higher customer engagement, 3X faster go-to-market speed, and 30% lower operational overhead.',
    businessChallenge:
      'Seven disconnected systems created operational silos, inconsistent omnichannel customer experiences, underutilised enterprise data, and scalability/cybersecurity limitations blocking AI readiness.',
    solution:
      'Developed and executed an insight-led digital roadmap spanning IT/cloud/cybersecurity advisory, process intelligence, cross-functional intelligent workflow automation, a unified data & BI foundation, and an AI-ready scalable architecture consolidating 7 systems into 1.',
    technologies: [
      'Digital & IT Advisory',
      'AI-Ready Cloud Architecture',
      'Process Intelligence',
      'Intelligent Workflow Automation',
      'Unified Data & BI Foundation',
      'Cybersecurity Governance',
      'Omnichannel Experience',
    ],
    responsibilities: [
      'Defined insight-led 360° digital transformation roadmap spanning IT operations, cloud, cybersecurity, process intelligence, and data foundations',
      'Drove cross-functional workflow integration and enterprise consolidation unifying 7 disconnected systems into 1 platform',
      'Aligned business intelligence, omnichannel personalisation, and security architecture to enable future enterprise AI adoption',
    ],
    outcomes: [
      '25% increase in customer engagement through data-driven omnichannel personalisation',
      '3X faster go-to-market speed and 30% reduction in operational overhead',
      '7 fragmented systems consolidated into 1 scalable, secure, AI-ready digital foundation',
    ],
    detailedBlueprint: {
      overview: [
        { label: 'Customer', value: 'NM India (NürnbergMesse)' },
        { label: 'Engagement Type', value: '360° Digital Transformation & AI-Ready Architecture' },
        { label: 'Delivery Partner', value: 'CoreOps.AI' },
        { label: 'Scope Pillars', value: 'IT & Cybersecurity Advisory · Process Intelligence · Automation · Data & BI' },
        { label: 'System Consolidation', value: '7 Fragmented Systems Unified Into 1' },
        { label: 'Headline Impact', value: '↑ 25% Engagement · 3X Faster GTM · ↓ 30% Overhead' },
      ],
      problemStatement: [
        'Digital Foundation: Required a robust digital foundation supported by AI-driven insights to elevate user experience and operational efficiency.',
        'Scalability and Flexibility: Existing technology capabilities needed to evolve into a future-ready architecture capable of adapting to changing business requirements.',
        'Security Requirements: A scalable, security-hardened environment was essential to underpin digital transformation and future AI adoption.',
        'Data Utilisation: Enterprise data needed to operate as a strategic asset powering personalised, consistent omnichannel customer experiences.',
        'Fragmented Systems: Seven disconnected systems created operational silos and prevented unified digital delivery.',
      ],
      projectScope: [
        'Digital and IT Advisory: Assessment and advisory across IT operations, infrastructure, cloud, and cybersecurity for AI scalability.',
        'Process Intelligence: Identification of operational silos and cross-functional process optimisation opportunities.',
        'Intelligent Automation: Workflow integration across business functions to improve operational coordination and efficiency.',
        'AI-Ready Architecture: Design and implementation of a scalable, flexible, and secure technology architecture.',
        'Data Foundation & BI: Unified data capabilities supporting analytics, reporting, and informed decision-making alongside ongoing IT support.',
      ],
      solutionApproach: [
        'Insight-Led Digital Roadmap: CoreOps.AI defined and executed a transformation roadmap aligned tightly with business and technology goals.',
        'Future-Ready Architecture: Established a scalable, flexible, and secure digital backbone ready for enterprise AI adoption.',
        'Intelligent Workflow Integration: Connected workflows across business functions to eliminate silos and consolidate 7 systems into 1.',
        'Data-Driven Capabilities: Strengthened enterprise data foundations and BI to power actionable insights and personalised omnichannel journeys.',
        'Cybersecurity Advisory: Embedded cybersecurity and data protection controls across the transformation architecture.',
      ],
      businessValueStatus:
        'Reported Transformation Outcomes — Demonstrating measurable gains across customer engagement, go-to-market agility, operational efficiency, and platform consolidation.',
      businessValueHighlights: [
        { label: 'Go-to-Market Speed', value: '3X Faster' },
        { label: 'Customer Engagement & Overhead', value: '↑ 25% Engagement · ↓ 30% Overhead' },
        { label: 'Technology Consolidation', value: '7 Systems Unified Into 1' },
      ],
      businessValueTables: [
        {
          title: 'Business Value & Reported Impact',
          columns: ['Business Outcome', 'Reported Impact'],
          rows: [
            ['Customer Engagement', '25% increase'],
            ['Go-to-Market Speed', '3X faster'],
            ['Operational Overhead', '30% reduction'],
            ['System Consolidation', '7 systems unified into 1'],
          ],
        },
      ],
      businessValueDetails: [
        'Demonstrated combined improvements in customer engagement, operational efficiency, technology consolidation, and business agility.',
      ],
      risksTable: [
        { risk: 'Fragmented systems and operational silos', mitigation: 'Intelligent workflow integration across business functions' },
        { risk: 'Limited scalability of existing infrastructure', mitigation: 'Future-ready, scalable and flexible architecture' },
        { risk: 'Cybersecurity and data protection requirements', mitigation: 'Cybersecurity advisory and security-focused architecture' },
        { risk: 'Underutilisation of enterprise data', mitigation: 'Data foundation and business intelligence capabilities' },
        { risk: 'Increasing AI adoption requirements', mitigation: 'AI-ready digital architecture and IT infrastructure advisory' },
        { risk: 'Inconsistent customer experiences across channels', mitigation: 'Data-driven insights and personalised omnichannel capabilities' },
      ],
      risksAndMitigation: [],
      objective: {
        headline:
          'Deliver a 360° digital shift for NM India (NürnbergMesse) unifying 7 disconnected systems into a secure, AI-ready digital foundation that accelerates go-to-market speed, lowers overhead, and elevates omnichannel engagement.',
      },
    },
  },
  {
    slug: 'healthcare-ai-knowledge-platform',
    title: 'Healthcare Enterprise AI & Clinical Knowledge Enablement',
    domain: 'Healthcare',
    ownershipRole: 'Managed',
    clientContext: '[Editable: Healthcare / Life Sciences Organization]',
    summary:
      'Governed RAG and knowledge-graph solution improving access to clinical, operational, and policy documentation while respecting strict privacy and compliance standards.',
    businessChallenge:
      'Clinicians and operational teams spent significant time navigating fragmented guidelines, policy repositories, and institutional records without trustworthy cited retrieval.',
    solution:
      'Architected a citation-first RAG and knowledge-graph workflow with strict access controls, source traceability, domain-tuned retrieval evaluation, and human-verified feedback loops.',
    technologies: ['RAG', 'Knowledge Graphs', 'LLMs with Guardrails', 'Role-Based Access Control', 'Evaluation Harness'],
    responsibilities: [
      '[Editable: Translated domain compliance and accuracy requirements into product specifications]',
      '[Editable: Led cross-functional alignment across clinical SMEs, security, and AI engineering]',
      '[Editable: Established quality metrics (groundedness, citation precision, latency)]',
    ],
    outcomes: [
      '[Editable: Add verified reduction in information retrieval time]',
      '[Editable: Add verified citation accuracy / groundedness evaluation score]',
      '[Editable: Add verified user adoption metric]',
    ],
  },
  {
    slug: 'enterprise-multi-agent-platform',
    title: 'Enterprise Multi-Agent Copilot & Knowledge Fabric',
    domain: 'Enterprise AI',
    ownershipRole: 'Led',
    clientContext: '[Editable: Multi-Region Enterprise Organization]',
    summary:
      'Scalable multi-agent enterprise assistant connecting unstructured knowledge graphs with operational enterprise systems for cross-functional execution.',
    businessChallenge:
      'Fragmented point-solution AI experiments created security blind spots, duplicated spend, and stalled before reaching enterprise-wide adoption.',
    solution:
      'Consolidated initiatives onto a unified agentic platform foundation featuring reusable agent templates, centralized guardrails, GraphRAG enterprise memory, and telemetry dashboards.',
    technologies: ['Agentic AI', 'Multi-Agent Systems', 'GraphRAG', 'Knowledge Graphs', 'LLM Observability', 'Enterprise SSO/RBAC'],
    responsibilities: [
      '[Editable: Defined multi-quarter platform roadmap and enterprise governance framework]',
      '[Editable: Partnered with executive sponsors on use-case prioritization and ROI business cases]',
      '[Editable: Drove platform adoption playbooks and internal enablement]',
    ],
    outcomes: [
      '[Editable: Add verified number of production agent workflows onboarded]',
      '[Editable: Add verified reduction in time to launch new AI use cases]',
      '[Editable: Add verified productivity or cost-avoidance outcome]',
    ],
  },
  {
    slug: 'sap-transformation-data-harmonization',
    title: 'Enterprise SAP Transformation & Data Harmonization Program',
    domain: 'SAP Transformation',
    ownershipRole: 'Managed',
    clientContext: '[Editable: Global Enterprise ERP Modernization Program]',
    summary:
      'Program and product delivery leadership for large-scale legacy-to-SAP data migration, master-data harmonization, and cutover governance.',
    businessChallenge:
      'Multiple legacy business systems with conflicting master-data standards threatened ERP cutover quality, financial reconciliation integrity, and go-live timelines.',
    solution:
      'Combined structured program governance with AI-assisted schema mapping, automated cleansing rules, mock-load reconciliation cycles, and executive readiness dashboards.',
    technologies: ['SAP Ecosystem', 'DataAlign Accelerators', 'Data Harmonization', 'ETL Pipelines', 'Reconciliation Governance'],
    responsibilities: [
      '[Editable: Program planning, milestone tracking, dependency management, and risk mitigation]',
      '[Editable: Alignment across functional SAP leads, data engineering, and business data owners]',
      '[Editable: Cutover readiness governance and executive steering-committee reporting]',
    ],
    outcomes: [
      '[Editable: Add verified data readiness / reconciliation accuracy rate]',
      '[Editable: Add verified schedule adherence or migration acceleration metric]',
      '[Editable: Add verified scale of entities / business units migrated]',
    ],
  },
  {
    slug: 'enterprise-intelligent-automation',
    title: 'Cross-Enterprise Intelligent Process Automation',
    domain: 'Automation',
    ownershipRole: 'Contributed',
    clientContext: '[Editable: Enterprise Shared Services & Operations]',
    summary:
      'Hybrid automation program blending deterministic workflow automation with Generative AI to eliminate manual back-office bottlenecks across finance, IT, and operations.',
    businessChallenge:
      'High-frequency repetitive requests with unstructured inputs overwhelmed shared-services teams and broke brittle rule-only automation scripts.',
    solution:
      'Introduced AI-assisted triage and extraction upstream of deterministic automation workflows, paired with exception routing and end-to-end SLA monitoring.',
    technologies: ['Intelligent Automation', 'GenAI Triage', 'API Orchestration', 'Process Analytics', 'Service Management'],
    responsibilities: [
      '[Editable: Process discovery, automation candidate prioritization, and value sizing]',
      '[Editable: Collaboration with automation engineers and operations leaders on rollout]',
    ],
    outcomes: [
      '[Editable: Add verified hours saved or throughput increase]',
      '[Editable: Add verified SLA improvement or defect reduction]',
    ],
  },
];

export const CASE_STUDIES = [
  {
    slug: 'live-agentic-ai-business-banking-onboarding',
    pillLabel: 'Banking Onboarding (Live)',
    statusBadge: 'Live Deployment · 2 Months',
    title: 'Agentic AI Business Banking Onboarding: Conversational Sole-Trader Origination',
    tag: 'Banking · Live Deployment',
    relatedProduct: 'OrchestrationAI',
    linkedProjectSlug: 'agentic-ai-business-banking-onboarding',
    ownershipRole: 'Led',
    readingTime: '4 min read',
    problem:
      'Opening a business bank account was slow, rigid, and manual—relying on repeated document checks with poor traceability. Slow onboarding risked customer drop-off (revenue), manual checks consumed operations capacity (cost), and regulated decisions lacked explainable, auditable lineage (risk).',
    strategy:
      'Separated conversational engagement from regulated decisioning: AI agents manage intent capture, guided Q&A, and document extraction, while business-owned no-code rules make every eligibility, policy, tax, and referral decision—delivered within a fixed 2-month window using reusable agents and UI components.',
    solution:
      'Delivered a live 7-step web-based conversational onboarding journey for new and existing sole traders: intent recognition & account recommendation → contact & consent capture → identity & address verification → financial extraction & business details → policy/tax/regulatory checks → exception referrals → review & completion, integrated with identity, company registry, tax validation, address lookup, and account creation services.',
    tradeoffs: [
      'Enforced zero personal data exposure to AI agents through PII masking, encryption, and consent controls—prioritising regulatory trust over passing raw customer identifiers to LLMs.',
      'Locked scope firmly to sole-trader web onboarding and deferred extra feature requests to protect the fixed 2-month live deadline.',
      'Used mock external services, parallel test data, and iterative rule review cycles to de-risk external banking API dependencies.',
    ],
    execution:
      'Executed across parallel engineering, integration, and business-rule workstreams with phased stakeholder demonstrations, brand-tone guidelines, early referral escalation, and full audit-trail instrumentation—delivering a live journey plus reusable AI agents, UI components, a business rules catalogue, and dashboards.',
    outcomes: [
      'Live deployment delivered in 2 months with reusable agentic and no-code rule foundations for additional banking products.',
      'Target: 50% reduction in journey completion time with API response time under 3 seconds.',
      'Target: Above 90% document extraction accuracy, zero personal data exposure to AI agents, and 100% audit trail coverage.',
    ],
    metricsTable: {
      title: 'Success Measures & Targets',
      columns: ['Success Measure', 'Target'],
      rows: [
        ['Journey completion time', '50% reduction'],
        ['Document extraction accuracy', 'Above 90%'],
        ['API response time', 'Under 3 seconds'],
        ['Personal data exposure to AI agents', 'Zero'],
        ['Audit trail coverage', '100%'],
      ],
    },
  },
  {
    slug: 'live-ai-powered-compliance-file-checking',
    pillLabel: 'Compliance File Checking (Live)',
    statusBadge: 'Live Deployment · Financial Advisory',
    title: 'AI-Powered Compliance File Checking: Automated Extraction, Validation & 3-Tier Grading',
    tag: 'Financial Advisory · Live Deployment',
    relatedProduct: 'OrchestrationAI',
    linkedProjectSlug: 'ai-powered-compliance-file-checking',
    ownershipRole: 'Led',
    readingTime: '4 min read',
    problem:
      'Compliance teams manually cross-checked multiple documents for every financial advisory client—creating slow backlogs that delayed advice delivery, heightened regulatory risk from overlooked mismatches or missing disclosures, weakened audit trails across scattered records, and strained client data protection.',
    strategy:
      'Paired LLM-based structured document extraction with deterministic, version-controlled business rules and a transparent 3-tier grading model (Suitable, Likely Suitable, Unclear), keeping compliance officers in final review control while automating repetitive cross-checking and advisor feedback.',
    solution:
      'Launched a live 5-step compliance checking platform for compliance officers, financial advisors, and administrators: upload & document pre-checks → AI structured extraction → consistency, suitability, cost, and AML rule validation (supporting joint clients and multi-product files) → automated 3-tier grading & review report → officer review and advisor correction notifications, integrated with LLMs, cloud storage, document repository, SSO, and email.',
    tradeoffs: [
      'Validated joint-client and multi-product files separately per client and product rather than flattening documents into one prompt—preventing cross-entity attribution errors.',
      'Required version history and pre-release rule testing before publishing regulatory rule updates, trading instant ad-hoc edits for repeatable compliance consistency.',
      'Adopted phased rollout with parallel running, source comparison, and confidence scores so compliance teams verified extraction fidelity before full transition.',
    ],
    execution:
      'Delivered extraction and validation engines, compliance dashboard, review reports, advisor notifications, and a repeat-run testing framework—mitigating extraction variance, layout diversity, PII exposure, and processing failures through format-specific instructions, masking/encryption, retries, and duplicate prevention.',
    outcomes: [
      'Live deployment reducing manual data entry and multi-document compliance cross-checking while delivering faster, clearer feedback to advisors.',
      'Standardised 3-tier file grading (Suitable, Likely Suitable, Unclear) with complete audit traceability across growing advisory case volumes.',
      'Operational performance governed across 5 core KPIs: extraction accuracy, repeat-run consistency, review efficiency per case, report generation speed, and user adoption.',
    ],
    metricsTable: {
      title: 'Automated File Grading & Success Measures',
      columns: ['Grade / Measure', 'Condition / What It Tracks'],
      rows: [
        ['Grade: Suitable', 'All checks pass'],
        ['Grade: Likely Suitable', 'Only low-importance issues'],
        ['Grade: Unclear', 'Any high-importance issue'],
        ['Accuracy & Consistency', 'Extracted values matching source docs & identical results across repeated runs'],
        ['Efficiency, Speed & Adoption', 'Review time per case, report generation time & user satisfaction'],
      ],
    },
  },
  {
    slug: 'scaling-enterprise-agentic-ai',
    title: 'From Isolated GenAI Pilots to a Governed Enterprise Agentic Platform',
    tag: 'Agentic AI · Platform Strategy',
    relatedProduct: 'AgentHub',
    ownershipRole: 'Led',
    readingTime: '5 min read',
    problem:
      'Enterprise business units were launching disconnected LLM prototypes that failed security reviews, lacked reliable tool integration, and could not scale beyond demo environments into mission-critical workflows.',
    strategy:
      'Shifted the organization from ad-hoc chatbot builds to a platform-first product strategy: standardize orchestration, knowledge grounding, governance, and evaluation once—then accelerate repeatable vertical use cases on top.',
    solution:
      'Architected the AgentHub platform blueprint combining modular multi-agent workflows, GraphRAG-backed enterprise context, policy guardrails, human-in-the-loop approval gates, and centralized observability.',
    tradeoffs: [
      'Prioritized deterministic workflow guardrails and auditability over fully unconstrained autonomy to win enterprise security and risk sign-off early.',
      'Invested upfront in a reusable connector and evaluation layer rather than shipping bespoke one-off integrations—trading short-term custom speed for multi-team scalability.',
      'Scoped Phase 1 to high-frequency, high-clarity enterprise workflows before expanding to open-ended reasoning tasks.',
    ],
    execution:
      'Structured delivery into iterative platform releases co-built alongside lighthouse business use cases, aligning engineering, AI research, InfoSec, and GTM teams around shared production readiness gates.',
    outcomes: [
      '[Editable: Add verified pilot-to-production conversion rate or deployment count]',
      '[Editable: Add verified acceleration in onboarding new enterprise AI workflows]',
      '[Editable: Add verified business value / operational efficiency outcome]',
    ],
  },
  {
    slug: 'ai-accelerated-sap-data-harmonization',
    title: 'De-Risking Enterprise SAP Migration Through AI-Assisted Data Harmonization',
    tag: 'SAP Transformation · Data Product',
    relatedProduct: 'DataAlign',
    ownershipRole: 'Managed',
    readingTime: '4 min read',
    problem:
      'Fragmented legacy master data across business units created severe reconciliation errors, slow manual field mapping, and elevated cutover risk during enterprise ERP transformation.',
    strategy:
      'Treated migration data quality as a continuous productized pipeline rather than a late-stage cutover scramble—embedding automated profiling, semantic mapping, and business-owner exception loops from Sprint 1.',
    solution:
      'Deployed DataAlign harmonization workflows pairing AI-assisted schema mapping with deterministic validation rules, automated deduplication, and real-time mock-load reconciliation scorecards.',
    tradeoffs: [
      'Combined AI mapping suggestions with mandatory human domain sign-off rather than blind auto-load, preserving 100% financial auditability.',
      'Standardized core global data objects first while deferring low-volume edge attributes to post-core waves to protect critical-path cutover dates.',
    ],
    execution:
      'Orchestrated weekly data-quality sprints uniting SAP functional architects, data engineers, and business data stewards with clear defect-burndown governance ahead of each mock migration.',
    outcomes: [
      '[Editable: Add verified reduction in mapping & cleansing effort]',
      '[Editable: Add verified pre-cutover reconciliation accuracy]',
      '[Editable: Add verified go-live schedule / defect-reduction outcome]',
    ],
  },
  {
    slug: 'bfsi-compliance-automation-orchestrationai',
    title: 'Reimagining Document-Heavy BFSI Workflows With Explainable Automation',
    tag: 'BFSI · Intelligent Automation',
    relatedProduct: 'OrchestrationAI',
    ownershipRole: 'Managed',
    readingTime: '4 min read',
    problem:
      'Manual document intake, cross-checking, and compliance review in banking operations caused slow customer turnaround times, high rework rates, and operational scaling limits.',
    strategy:
      'Designed an exception-based operating model where AI handles structured/unstructured extraction and deterministic policy validation, freeing specialists to focus strictly on flagged exceptions.',
    solution:
      'Built OrchestrationAI automation journeys integrating Document AI, rule-based compliance checks, source-highlighted verification screens, and complete audit logging into core BFSI systems.',
    tradeoffs: [
      'Enforced confidence thresholds and source-document highlighting for every extracted field—accepting slightly lower initial STP in exchange for zero compliance blind spots.',
      'Integrated via API-first middleware instead of invasive core-banking changes to cut deployment time and operational risk.',
    ],
    execution:
      'Rolled out in shadow mode alongside operations teams to benchmark accuracy against human baselines before transitioning into live exception-assisted production.',
    outcomes: [
      '[Editable: Add verified reduction in average case turnaround time]',
      '[Editable: Add verified straight-through processing rate]',
      '[Editable: Add verified audit/compliance accuracy outcome]',
    ],
  },
];

export const SKILLS = [
  {
    category: 'Product Management',
    icon: '01',
    subtitle: 'Strategy, Discovery & Commercialization',
    items: [
      'AI Product Strategy & Vision',
      'Product Roadmaps & Prioritization',
      'PRDs, User Journeys & Value Sizing',
      'GTM Strategy & Commercialization',
      'Enterprise Pilot-to-Scale Conversion',
      'Pricing, Packaging & ROI Frameworks',
      'Executive Stakeholder Storytelling',
      'Outcome & KPI Governance',
    ],
  },
  {
    category: 'AI Technologies',
    icon: '02',
    subtitle: 'Modern Applied & Agentic AI Stack',
    items: [
      'Generative AI & Foundation Models',
      'Agentic AI & Multi-Agent Systems',
      'RAG & Hybrid Retrieval Pipelines',
      'GraphRAG & Knowledge Graphs',
      'Tool Calling & Workflow Orchestration',
      'Document AI & Vision-Language Models',
      'LLM Evaluation, Guardrails & Safety',
      'Human-in-the-Loop AI Design',
    ],
  },
  {
    category: 'Enterprise Architecture',
    icon: '03',
    subtitle: 'Scalable Systems & Data Foundations',
    items: [
      'Enterprise AI Platform Architecture',
      'Data Migration & Harmonization',
      'SAP Transformation Ecosystem',
      'API-First & Event-Driven Integration',
      'BFSI & Healthcare Compliance Design',
      'RBAC, Auditability & Data Governance',
      'Cloud-Native Scalability Patterns',
      'Observability & Telemetry Design',
    ],
  },
  {
    category: 'Delivery Leadership',
    icon: '04',
    subtitle: 'Execution Excellence at Enterprise Scale',
    items: [
      'Agile Product & Program Management',
      'Cross-Functional Team Leadership',
      'Enterprise Digital Transformation',
      'Risk, Dependency & Cutover Governance',
      'Executive Steering & C-Suite Alignment',
      'Vendor & Partner Ecosystem Management',
      'Change Management & Adoption',
      'Global Distributed Delivery',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: '[Editable: Certification #1 — e.g., Certified Scrum Product Owner (CSPO) / PMP]',
    issuer: '[Editable: Issuing Body]',
    year: '[Editable: Year]',
    credentialId: '[Editable: Optional Credential ID]',
  },
  {
    title: '[Editable: Certification #2 — e.g., Generative AI / Enterprise AI Product Leadership]',
    issuer: '[Editable: Issuing Body]',
    year: '[Editable: Year]',
    credentialId: '[Editable: Optional Credential ID]',
  },
  {
    title: '[Editable: Certification #3 — e.g., Cloud / SAP / Agile Leadership Certification]',
    issuer: '[Editable: Issuing Body]',
    year: '[Editable: Year]',
    credentialId: '[Editable: Optional Credential ID]',
  },
];
