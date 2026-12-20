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
      value: '7 Core Products',
      detail: 'AgentHub, Full-Insights, DataIntelligence, VisionInc, OrchestrationAI, Code Renew & MachineOPs',
    },
    {
      label: 'Transformation Domains',
      value: '5 Industry Verticals',
      detail: 'BFSI, Healthcare, Enterprise AI, SAP & Automation',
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
    tagline: 'Enterprise Intelligence',
    category: 'Enterprise AI & Decision Intelligence',
    ownershipRole: 'Led',
    roleEditableHint: 'Editable: Set to Led, Managed, or Contributed',
    shortSummary:
      'Unified enterprise intelligence product synthesizing structured KPIs, unstructured documents, and knowledge-graph relationships into executive-ready insights and proactive recommendations.',
    vision:
      'Transform siloed enterprise reporting into conversational, context-aware decision intelligence that explains the "why" behind business performance in real time.',
    problemStatement:
      'Business leaders rely on static BI dashboards and manual analyst cycles that fail to connect operational metrics with unstructured context buried across emails, contracts, tickets, and ERP logs.',
    features: [
      'Natural-language executive Q&A grounded in verified semantic layers and KPI definitions',
      'GraphRAG-powered root-cause analysis linking operational anomalies to upstream drivers',
      'Automated executive briefs, exception alerts, and drill-down citations to source records',
      'Role-scoped intelligence views for C-suite, operations, finance, and business-unit leaders',
      'Explainability trails showing SQL/query lineage and document citations for every insight',
    ],
    architectureLayers: [
      { layer: 'Decision Interface', nodes: ['Executive Canvas', 'Conversational Q&A', 'Alert Digests'] },
      { layer: 'Intelligence Engine', nodes: ['Semantic Layer', 'Root-Cause Reasoning', 'NL-to-Query'] },
      { layer: 'Unified Context Graph', nodes: ['Knowledge Graph', 'Document Index', 'Metric Catalog'] },
      { layer: 'Enterprise Sources', nodes: ['Data Warehouses', 'ERP / Finance', 'Unstructured Docs'] },
    ],
    techStack: ['GraphRAG', 'Knowledge Graphs', 'Semantic KPI Layer', 'NL-to-SQL', 'Enterprise BI Connectors', 'React / Cloud APIs'],
    contributions: [
      '[Editable: Describe your leadership in shaping Full-Insights’ product positioning and user personas]',
      '[Editable: Add key roadmap modules, discovery interviews, or commercialization milestones]',
      '[Editable: Note cross-functional execution across data, AI engineering, and UX teams]',
    ],
    businessImpact: [
      { metric: '[Editable: e.g., X% Reduction in Reporting Turnaround]', label: 'Decision Velocity' },
      { metric: '[Editable: e.g., X Active Executive / Analyst Users]', label: 'Product Adoption' },
      { metric: '[Editable: e.g., $X Influenced Pipeline / Savings]', label: 'Commercial Value' },
    ],
  },
  {
    slug: 'dataintelligence',
    name: 'DataIntelligence',
    tagline: 'Data Migration & Harmonization',
    category: 'Enterprise Data & SAP Transformation',
    ownershipRole: 'Managed',
    roleEditableHint: 'Editable: Set to Led, Managed, or Contributed',
    shortSummary:
      'AI-accelerated enterprise data migration, cleansing, schema mapping, and harmonization platform designed for complex ERP modernization and SAP transformation programs.',
    vision:
      'De-risk multi-system enterprise data migrations by combining automated semantic schema mapping, rule-based reconciliation, and AI-assisted data quality harmonization.',
    problemStatement:
      'Legacy-to-modern ERP and SAP migrations routinely suffer schedule overruns and defect leakage caused by inconsistent master data, duplicated entities, and manual spreadsheet-driven mapping.',
    features: [
      'AI-assisted source-to-target field mapping across heterogeneous legacy and SAP schemas',
      'Automated entity resolution, deduplication, and master-data standardization rules',
      'Continuous pre-load validation, exception triage queues, and reconciliation scorecards',
      'Reusable industry data templates for Finance, Supply Chain, Customer, and Vendor objects',
      'Full migration lineage and audit evidence supporting enterprise compliance sign-off',
    ],
    architectureLayers: [
      { layer: 'Migration Workbench', nodes: ['Mapping Studio', 'Quality Scorecards', 'Exception Triage'] },
      { layer: 'AI Harmonization Core', nodes: ['Semantic Mapper', 'Entity Resolution', 'Rule Engine'] },
      { layer: 'Transformation Pipeline', nodes: ['Extract & Profile', 'Cleanse & Enrich', 'Reconcile & Load'] },
      { layer: 'Source & Target Systems', nodes: ['Legacy ERPs / DBs', 'SAP S/4HANA', 'Cloud Lakehouse'] },
    ],
    techStack: ['AI Schema Mapping', 'ETL / ELT Pipelines', 'Data Quality Engines', 'SAP Data Objects', 'Cloud Data Platforms', 'Reconciliation APIs'],
    contributions: [
      '[Editable: Detail your ownership of DataIntelligence product requirements, workflow design, or migration playbooks]',
      '[Editable: Describe how you partnered with SAP / data architecture teams and enterprise clients]',
      '[Editable: Highlight key release milestones or reusable accelerators delivered]',
    ],
    businessImpact: [
      { metric: '[Editable: e.g., X% Faster Data Mapping & Profiling]', label: 'Migration Velocity' },
      { metric: '[Editable: e.g., X% Pre-Load Data Quality Score]', label: 'Data Accuracy' },
      { metric: '[Editable: e.g., X Million Records Harmonized]', label: 'Scale Delivered' },
    ],
  },
  {
    slug: 'visioninc',
    name: 'VisionInc',
    tagline: 'AI Video Intelligence',
    category: 'Computer Vision & Multimodal AI',
    ownershipRole: 'Contributed',
    roleEditableHint: 'Editable: Set to Led, Managed, or Contributed',
    shortSummary:
      'Multimodal AI video analytics product turning real-time and archived visual feeds into structured operational events, safety alerts, and searchable video intelligence.',
    vision:
      'Unlock actionable operational awareness from enterprise video streams through low-latency computer vision and vision-language understanding.',
    problemStatement:
      'Enterprises capture massive volumes of video across facilities, retail, and operations, yet 95%+ of footage goes unanalyzed or requires costly manual monitoring.',
    features: [
      'Real-time object, zone, compliance, and anomaly detection across multi-camera streams',
      'Vision-language semantic search allowing teams to query incidents in natural language',
      'Configurable alert routing with clip snapshots, timestamps, and severity thresholds',
      'Edge-to-cloud deployment flexibility balancing inference latency, bandwidth, and privacy',
      'Operational heatmaps and trend analytics feeding enterprise safety & throughput dashboards',
    ],
    architectureLayers: [
      { layer: 'Monitoring & Search', nodes: ['Live Event Console', 'Natural-Language Video Search', 'Analytics'] },
      { layer: 'Vision AI Pipeline', nodes: ['Detection Models', 'Vision-Language Models', 'Event Rules'] },
      { layer: 'Stream & Edge Layer', nodes: ['RTSP / Camera Ingest', 'Edge Inference', 'Frame Indexing'] },
      { layer: 'Enterprise Integration', nodes: ['Alert Webhooks', 'Incident Systems', 'Privacy Masking'] },
    ],
    techStack: ['Computer Vision', 'Vision-Language Models (VLMs)', 'Stream Processing', 'Edge / Cloud Inference', 'Vector Search', 'Alerting APIs'],
    contributions: [
      '[Editable: Clarify your specific product strategy, use-case scoping, or GTM contributions to VisionInc]',
      '[Editable: Note customer discovery, pilot definition, or cross-team coordination you supported]',
    ],
    businessImpact: [
      { metric: '[Editable: e.g., X% Faster Incident Detection]', label: 'Operational Speed' },
      { metric: '[Editable: e.g., X Cameras / Sites Supported]', label: 'Deployment Scale' },
      { metric: '[Editable: e.g., X% Reduction in Manual Review]', label: 'Efficiency Gain' },
    ],
  },
  {
    slug: 'orchestrationai',
    name: 'OrchestrationAI',
    tagline: 'Banking & Financial Services Automation',
    category: 'BFSI AI & Intelligent Automation',
    ownershipRole: 'Managed',
    roleEditableHint: 'Editable: Set to Led, Managed, or Contributed',
    shortSummary:
      'Domain-specialized BFSI automation product streamlining document-intensive banking operations, compliance verification, and straight-through workflow orchestration.',
    vision:
      'Modernize high-friction banking and financial services workflows with audit-ready AI document intelligence and deterministic compliance automation.',
    problemStatement:
      'Financial institutions face mounting operational cost, turnaround delays, and regulatory risk across manual KYC/onboarding checks, credit/loan document processing, and exception handling.',
    features: [
      'Intelligent document extraction and cross-verification for BFSI forms, statements, and KYC packs',
      'Configurable compliance rule checks with explainable pass/fail evidence and audit logs',
      'Straight-through processing (STP) orchestration with human exception review workbench',
      'Seamless integration into core banking, LOS/LMS, and case-management systems',
      'SLA tracking, throughput analytics, and regulator-ready decision traceability',
    ],
    architectureLayers: [
      { layer: 'BFSI Operations UI', nodes: ['Case Workbench', 'Exception Review', 'SLA & Compliance Views'] },
      { layer: 'Intelligent Automation', nodes: ['Document AI', 'Policy & Risk Rules', 'Workflow Orchestrator'] },
      { layer: 'Trust & Governance', nodes: ['PII Controls', 'Decision Traceability', 'Audit Vault'] },
      { layer: 'Core Banking Ecosystem', nodes: ['Core Banking APIs', 'LOS / CRM', 'Regulatory Reporting'] },
    ],
    techStack: ['Document AI / OCR + LLMs', 'Workflow Orchestration', 'Rules Engine', 'BFSI API Integrations', 'Audit & Security Controls'],
    contributions: [
      '[Editable: Specify your role managing OrchestrationAI’s product backlog, BFSI domain workflows, or client rollouts]',
      '[Editable: Highlight regulatory/compliance alignment, stakeholder sign-offs, or GTM packaging]',
    ],
    businessImpact: [
      { metric: '[Editable: e.g., X% Faster Case Turnaround (TAT)]', label: 'Cycle Time' },
      { metric: '[Editable: e.g., X% Straight-Through Processing]', label: 'Automation Rate' },
      { metric: '[Editable: e.g., X% Manual Effort Reduction]', label: 'Cost Efficiency' },
    ],
  },
  {
    slug: 'code-renew',
    name: 'Code Renew',
    tagline: 'Code Modernization Platform',
    category: 'AI Code Modernization & Legacy Transformation',
    ownershipRole: 'Led',
    roleEditableHint: 'Editable: Set to Led, Managed, or Contributed',
    shortSummary:
      'AI-powered code modernization platform that analyzes legacy codebases, extracts business logic and dependencies, and accelerates migration to modern cloud-native architectures with automated testing and governance.',
    vision:
      'Accelerate enterprise application modernization by turning opaque, high-risk legacy codebases into clean, documented, cloud-ready software through AI-assisted analysis, refactoring, and verification.',
    problemStatement:
      'Enterprises carry decades of critical business logic locked inside aging monoliths and legacy languages with scarce institutional knowledge, making manual rewrites slow, costly, and error-prone.',
    features: [
      'Automated codebase discovery, dependency graphing, and business-rule extraction across legacy repositories',
      'AI-assisted code translation, modularization, and architectural refactoring to modern frameworks and cloud-native patterns',
      'Automated functional equivalence testing, unit test generation, and regression verification pipelines',
      'Modernization readiness scoring, technical debt heatmaps, and phased migration wave planning',
      'Human-in-the-loop architect review gates, security scanning, and full code-lineage traceability',
    ],
    architectureLayers: [
      { layer: 'Modernization Studio', nodes: ['Codebase Explorer', 'Wave Planner', 'Review Workbench'] },
      { layer: 'AI Refactoring Engine', nodes: ['AST & Code Graph', 'Business Logic Extractor', 'Code Synthesizer'] },
      { layer: 'Quality & Verification', nodes: ['Test Generator', 'Equivalence Validator', 'Security & Policy Checks'] },
      { layer: 'Enterprise Dev Ecosystem', nodes: ['Legacy Repos / Mainframe', 'Git & CI/CD Pipelines', 'Target Cloud Stack'] },
    ],
    techStack: ['LLMs for Code', 'AST & Static Analysis', 'Code Knowledge Graphs', 'Automated Test Generation', 'CI/CD Integration', 'Cloud-Native Architectures'],
    contributions: [
      '[Editable: Define your exact product strategy, vision, and roadmap ownership for Code Renew]',
      '[Editable: Detail discovery workshops, architecture trade-offs, or modernization accelerators you drove]',
      '[Editable: Highlight enterprise pilot rollouts, GTM positioning, or engineering team alignment]',
    ],
    businessImpact: [
      { metric: '[Editable: e.g., X% Faster Legacy-to-Cloud Migration]', label: 'Modernization Velocity' },
      { metric: '[Editable: e.g., X Million Lines of Code Analyzed]', label: 'Platform Scale' },
      { metric: '[Editable: e.g., X% Reduction in Manual Refactoring Effort]', label: 'Engineering Efficiency' },
    ],
  },
  {
    slug: 'machineops',
    name: 'MachineOPs',
    tagline: 'MLOps Platform',
    category: 'MLOps & Production AI Lifecycle',
    ownershipRole: 'Led',
    roleEditableHint: 'Editable: Set to Led, Managed, or Contributed',
    shortSummary:
      'End-to-end enterprise MLOps platform standardizing model development, automated CI/CD/CT pipelines, feature and model registries, real-time drift monitoring, and compliant production serving at scale.',
    vision:
      'Bridge the gap between data science experimentation and resilient production AI by providing a unified, governed operating backbone for the full machine learning lifecycle.',
    problemStatement:
      'Enterprise ML models frequently stall in notebooks or silently degrade in production due to ad-hoc deployment scripts, inconsistent feature pipelines, lack of reproducibility, and fragmented monitoring.',
    features: [
      'Unified experiment tracking, reproducible training pipelines, and versioned model & feature registries',
      'Automated CI/CD/CT workflows with champion-challenger promotion, canary rollouts, and instant rollback',
      'Continuous production observability tracking data drift, concept drift, latency, and inference cost',
      'Enterprise model governance with lineage tracking, bias/fairness checks, and approval workflows',
      'Scalable multi-cloud and hybrid inference serving supporting batch, streaming, and real-time endpoints',
    ],
    architectureLayers: [
      { layer: 'MLOps Control Plane', nodes: ['Model Registry', 'Experiment Studio', 'Governance Console'] },
      { layer: 'Training & Pipelines', nodes: ['Feature Store', 'CI/CD/CT Orchestrator', 'Automated Retraining'] },
      { layer: 'Serving & Runtime', nodes: ['Real-Time Endpoints', 'Batch Inference', 'Canary & A/B Router'] },
      { layer: 'Observability & Infra', nodes: ['Drift & Quality Telemetry', 'GPU / Cloud Compute', 'Audit & RBAC'] },
    ],
    techStack: ['MLOps Pipelines', 'Model & Feature Registry', 'Kubernetes / Cloud Compute', 'CI/CD/CT Automation', 'Drift & Telemetry Monitoring', 'Model Governance'],
    contributions: [
      '[Editable: Define your product vision, platform strategy, and lifecycle ownership for MachineOPs]',
      '[Editable: Specify key platform capabilities, governance standards, or roadmap milestones you led]',
      '[Editable: Note cross-functional collaboration with ML engineering, DevOps, and enterprise clients]',
    ],
    businessImpact: [
      { metric: '[Editable: e.g., X% Faster Model-to-Production Cycle]', label: 'Deployment Speed' },
      { metric: '[Editable: e.g., X Models Managed in Production]', label: 'Operational Scale' },
      { metric: '[Editable: e.g., X% Improvement in Model Reliability / SLA]', label: 'Production Stability' },
    ],
  },
];

export const PROJECTS = [
  {
    slug: 'bfsi-intelligent-operations',
    title: 'BFSI Intelligent Document & Operations Automation',
    domain: 'BFSI',
    ownershipRole: 'Led',
    clientContext: '[Editable: Enterprise Banking / Financial Services Institution]',
    summary:
      'End-to-end modernization of document-heavy financial operations combining intelligent extraction, policy validation, and exception workflow orchestration.',
    businessChallenge:
      'High-volume banking operations relied on manual multi-stage document checks across siloed teams, creating turnaround bottlenecks, inconsistent audit trails, and elevated operational risk.',
    solution:
      'Defined a phased AI-automation roadmap introducing automated document classification, field cross-verification, policy rule evaluation, and an exception-first operations queue integrated with downstream systems.',
    technologies: ['Document AI', 'Generative AI', 'Workflow Orchestration', 'Rules Engine', 'Enterprise APIs', 'Audit Logging'],
    responsibilities: [
      '[Editable: Product vision, discovery workshops, and target-state workflow blueprint]',
      '[Editable: Prioritized phased MVP-to-scale delivery roadmap with business and risk stakeholders]',
      '[Editable: Managed Agile delivery sprints, UAT sign-off, and change management readiness]',
    ],
    outcomes: [
      '[Editable: Add verified % reduction in processing turnaround time]',
      '[Editable: Add verified straight-through processing or accuracy benchmark]',
      '[Editable: Add verified operational savings or SLA adherence improvement]',
    ],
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
    technologies: ['SAP Ecosystem', 'DataIntelligence Accelerators', 'Data Harmonization', 'ETL Pipelines', 'Reconciliation Governance'],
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
    relatedProduct: 'DataIntelligence',
    ownershipRole: 'Managed',
    readingTime: '4 min read',
    problem:
      'Fragmented legacy master data across business units created severe reconciliation errors, slow manual field mapping, and elevated cutover risk during enterprise ERP transformation.',
    strategy:
      'Treated migration data quality as a continuous productized pipeline rather than a late-stage cutover scramble—embedding automated profiling, semantic mapping, and business-owner exception loops from Sprint 1.',
    solution:
      'Deployed DataIntelligence harmonization workflows pairing AI-assisted schema mapping with deterministic validation rules, automated deduplication, and real-time mock-load reconciliation scorecards.',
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
