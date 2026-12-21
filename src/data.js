export const FIRM = {
  name: 'CA Nikitha M Gowda',
  short: 'Nikitha M Gowda',
  profession: 'Chartered Accountant',
  location: 'Honnenahalli, Rajanukunte, Bengaluru',
  address: [
    'Pushpa Thimmaraya Swamy Nilaya',
    'Opp. Anand Reddy Brick Factory, Ananda Mansions Layout Road',
    'Honnenahalli, Rajanukunte, Bengaluru, Karnataka 560064',
  ],
  mapQuery: 'Pushpa Thimmaraya swamy nilaya, Ananda Mansions Layout Rd, Honnenahalli, Rajanukunte, Karnataka',
  phoneDisplay: '+91 63625 25474',
  phoneRaw: '+916362525474',
  whatsappUrl: 'https://wa.me/916362525474',
  email: 'nikithamuraligowda14@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ca-nikitha-gowda/',
  hours: 'Mon – Sat · 10:00 AM – 7:00 PM',
  // Web3Forms access key: enquiries are emailed to the account that owns it.
  // It is meant to be public (it can only send mail to that inbox).
  web3formsKey: '8f2c53a6-1c4e-412c-9b04-b3cf4945dce9',
};

export const SERVICES = [
  {
    id: 'gst-taxation',
    icon: 'Receipt',
    color: '#145B36',
    title: 'GST & Taxation',
    tagline: 'Indirect and direct tax compliance handled with reconciliation discipline.',
    shortDesc:
      'Structured support for GST registration, return filing, income tax returns, TDS/TCS compliance, tax advisory, and GST reconciliation.',
    overview:
      'Our GST & Taxation practice supports businesses, professionals, and individuals in Bengaluru with accurate return preparation, periodic ledger-to-portal reconciliations, and clear tax advisory grounded in applicable statutory provisions.',
    whoItIsFor: [
      'Private limited companies, LLPs, and partnership firms',
      'Proprietorships, consultants, and service businesses',
      'Growing enterprises requiring periodic GST & TDS reviews',
    ],
    scope: [
      { title: 'GST registration', detail: 'Assistance with new GST registration applications, amendments, and registration documentation.' },
      { title: 'GST return filing', detail: 'Preparation and filing of periodic GST returns based on reconciled sales and purchase registers.' },
      { title: 'Income tax returns', detail: 'Preparation and filing support for corporate, firm, and individual income tax returns.' },
      { title: 'TDS/TCS compliance', detail: 'Computation review, challan verification, and periodic TDS/TCS return compliance support.' },
      { title: 'Tax advisory', detail: 'Practical guidance on transaction structuring, tax applicability, and compliance hygiene.' },
      { title: 'GST reconciliation', detail: 'Systematic matching of books of account against portal statements to identify mismatches early.' },
    ],
    process: [
      { title: 'Tax profile & ledger review', detail: 'Understand registration status, revenue streams, and accounting records.' },
      { title: 'Data reconciliation', detail: 'Cross-check sales, input tax credits, and TDS/TCS ledgers prior to filing.' },
      { title: 'Summary sign-off & filing', detail: 'Share tax computation summaries for review and complete filing procedures.' },
      { title: 'Compliance archive', detail: 'Maintain structured acknowledgements and reconciliation working papers.' },
    ],
    faqs: [
      { q: 'Why is monthly or quarterly GST reconciliation necessary?', a: 'Reconciling purchase and sales registers with portal records helps detect invoice omissions, vendor filing gaps, or classification discrepancies before annual closures.' },
      { q: 'Do you handle both direct tax and GST compliance together?', a: 'Yes. Coordinating income tax, TDS/TCS, and GST under one practice helps keep books of account consistent across tax filings.' },
      { q: 'What documents are needed to begin a tax review?', a: 'Existing registration certificates, trial balance or accounting extracts, bank statements, and prior filing acknowledgements.' },
    ],
  },
  {
    id: 'accounting',
    icon: 'Calculator',
    color: '#1F4E79',
    title: 'Accounting',
    tagline: 'Clean, audit-ready books and clear periodic financial reporting.',
    shortDesc:
      'Disciplined bookkeeping, monthly accounting, financial statements, account reconciliations, and clear financial reporting.',
    overview:
      'Sound business decisions and smooth statutory audits start with reliable accounting records. We provide structured bookkeeping, monthly close discipline, and clear financial statements tailored to your operations.',
    whoItIsFor: [
      'Early-stage startups and SMEs without an in-house controller',
      'Businesses preparing for statutory or internal audits',
      'Founders seeking structured monthly P&L and balance sheet visibility',
    ],
    scope: [
      { title: 'Bookkeeping', detail: 'Systematic recording of sales, purchases, expenses, receipts, and journal entries.' },
      { title: 'Monthly accounting', detail: 'Disciplined month-end close schedules, accrual adjustments, and ledger scrutiny.' },
      { title: 'Financial statements', detail: 'Preparation of Balance Sheet, Profit & Loss Account, and supporting schedules.' },
      { title: 'Reconciliation', detail: 'Bank, payment gateway, vendor, customer, and inter-company account reconciliations.' },
      { title: 'Financial reporting', detail: 'Periodic management summaries highlighting cash position, receivables, and payables.' },
    ],
    process: [
      { title: 'Chart of accounts setup', detail: 'Align ledger heads with business operations and tax reporting needs.' },
      { title: 'Periodic voucher & bank posting', detail: 'Record transactions consistently with clear narration and document mapping.' },
      { title: 'Ledger & bank reconciliation', detail: 'Verify closing balances against bank statements and sub-ledgers.' },
      { title: 'Financial statement delivery', detail: 'Present structured financial reports and review key variances.' },
    ],
    faqs: [
      { q: 'Can you work with our existing accounting software?', a: 'Yes. We adapt to your existing accounting platform and establish clean folder and voucher workflows around it.' },
      { q: 'How often are reconciliations performed?', a: 'Reconciliations are typically performed on a monthly cycle so discrepancies are resolved promptly rather than at year-end.' },
    ],
  },
  {
    id: 'audit-assurance',
    icon: 'ShieldCheck',
    color: '#7A4B12',
    title: 'Audit & Assurance',
    tagline: 'Independent examination, control evaluation, and thorough documentation.',
    shortDesc:
      'Independent statutory audits, internal audits, financial reviews, compliance audits, and structured audit documentation.',
    overview:
      'Our Audit & Assurance practice delivers objective verification of financial records, evaluation of internal controls, and well-structured audit documentation aligned with applicable auditing standards.',
    whoItIsFor: [
      'Companies and entities requiring statutory audit support',
      'Businesses seeking independent internal control and process reviews',
      'Management teams needing structured financial and compliance reviews',
    ],
    scope: [
      { title: 'Statutory audits', detail: 'Independent examination of financial statements in accordance with applicable statutory requirements.' },
      { title: 'Internal audits', detail: 'Review of operational workflows, internal controls, approval matrices, and risk areas.' },
      { title: 'Financial reviews', detail: 'Targeted analytical review of financial statements, ledger balances, and accounting policies.' },
      { title: 'Compliance audits', detail: 'Verification of adherence to applicable regulatory, tax, and procedural requirements.' },
      { title: 'Audit documentation', detail: 'Preparation and organisation of audit schedules, working papers, and supporting evidence.' },
    ],
    process: [
      { title: 'Engagement scoping & planning', detail: 'Understand business processes, accounting policies, and key risk areas.' },
      { title: 'Substantive & control testing', detail: 'Examine sample transactions, reconciliations, and internal control checkpoints.' },
      { title: 'Observation discussion', detail: 'Discuss audit queries, documentation gaps, and control observations with management.' },
      { title: 'Audit reporting', detail: 'Deliver formal audit deliverables and structured working file summaries.' },
    ],
    faqs: [
      { q: 'How can a business prepare smoothly for an audit?', a: 'Maintaining reconciled bank statements, updated fixed asset registers, tax schedules, and organised supporting invoices significantly streamlines the audit process.' },
      { q: 'What does an internal audit focus on?', a: 'Internal audit evaluates whether internal processes, approvals, and financial controls operate effectively and highlights areas to reduce operational leakage.' },
    ],
  },
  {
    id: 'business-registration',
    icon: 'Building2',
    color: '#5B2A86',
    title: 'Business Registration',
    tagline: 'Structured entity incorporation and foundational compliance setup.',
    shortDesc:
      'End-to-end guidance for company incorporation, LLP registration, business registrations, and post-registration compliance.',
    overview:
      'Launching a business requires selecting the right legal structure and completing foundational registrations cleanly. We guide founders through incorporation, registrations, and post-incorporation compliance setup.',
    whoItIsFor: [
      'Founders incorporating a Private Limited Company or LLP',
      'Proprietors and partnerships formalising business registrations',
      'Newly incorporated entities needing post-registration compliance checklists',
    ],
    scope: [
      { title: 'Company incorporation', detail: 'End-to-end coordination for name reservation, charter documents, and company incorporation filings.' },
      { title: 'LLP registration', detail: 'Formation support for Limited Liability Partnerships including agreement drafting coordination and filing.' },
      { title: 'Business registration', detail: 'Assistance with applicable operational and tax registrations required to commence business.' },
      { title: 'Post-registration compliance', detail: 'Guidance on initial statutory registers, bank account documentation, and early compliance steps.' },
    ],
    process: [
      { title: 'Structure & requirement alignment', detail: 'Review business model, ownership, and registration requirements.' },
      { title: 'KYC & document verification', detail: 'Verify identity, address, and registered office particulars prior to filing.' },
      { title: 'Application filing & follow-up', detail: 'Submit incorporation forms and address any registrar queries promptly.' },
      { title: 'Post-incorporation handover', detail: 'Provide registration certificates and a clear post-registration compliance roadmap.' },
    ],
    faqs: [
      { q: 'What is the difference between a Private Limited Company and an LLP?', a: 'A Private Limited Company separates ownership (shareholders) from management (directors) and is commonly chosen when raising equity, while an LLP combines limited liability with partnership flexibility.' },
      { q: 'Do you assist with compliance after the certificate of incorporation is issued?', a: 'Yes. We guide clients on post-registration compliance steps, tax registrations, and initial accounting setup.' },
    ],
  },
  {
    id: 'payroll-compliance',
    icon: 'Users',
    color: '#0E6B73',
    title: 'Payroll & Compliance',
    tagline: 'Accurate monthly payroll registers and statutory employee filings.',
    shortDesc:
      'Accurate payroll processing, PF and ESI support, labour law compliance, employee documentation, and periodic filings.',
    overview:
      'Timely, error-free payroll and statutory employee compliance build trust within your team and protect your business from regulatory lapses. We manage monthly payroll processing and statutory filings systematically.',
    whoItIsFor: [
      'Growing teams scaling their workforce in Bengaluru',
      'Companies requiring structured PF, ESI, and payroll register management',
      'Founders seeking organized employee payroll documentation',
    ],
    scope: [
      { title: 'Payroll processing', detail: 'Monthly salary computation, attendance/leave adjustments, reimbursements, and payslip registers.' },
      { title: 'PF and ESI', detail: 'Monthly Provident Fund and Employee State Insurance calculation, challan preparation, and filing support.' },
      { title: 'Labour law compliance', detail: 'Support with applicable state and central employee statutory compliance requirements.' },
      { title: 'Employee documentation', detail: 'Maintenance of structured salary structures, onboarding tax declarations, and payroll records.' },
      { title: 'Periodic filings', detail: 'Scheduled monthly, quarterly, and annual payroll-related statutory submissions.' },
    ],
    process: [
      { title: 'Payroll calendar & CTC mapping', detail: 'Structure salary components and statutory applicability for each employee.' },
      { title: 'Monthly input validation', detail: 'Verify attendance, new joiners, exits, and variable pay inputs.' },
      { title: 'Register & challan preparation', detail: 'Generate payroll summaries, PF/ESI workings, and tax deduction schedules.' },
      { title: 'Filing & record retention', detail: 'Complete periodic filings and archive payslips and challan receipts.' },
    ],
    faqs: [
      { q: 'Can you manage both monthly payroll calculations and PF/ESI filings?', a: 'Yes. Combining payroll processing with PF, ESI, and TDS computations ensures deductions match statutory returns every month.' },
      { q: 'How are employee tax declarations handled?', a: 'We collect and review employee investment/tax declarations systematically so monthly TDS deductions remain accurate through the financial year.' },
    ],
  },
];

export const WORKFLOW = [
  { title: 'Initial enquiry', detail: 'Share your requirement via phone, email, WhatsApp, or our online enquiry form.' },
  { title: 'Discussion and understanding', detail: 'Clarify your entity structure, current records, and exact scope of work needed.' },
  { title: 'Document collection', detail: 'Gather relevant financial statements, ledgers, registrations, and supporting documents.' },
  { title: 'Review and assessment', detail: 'Examine records, identify reconciliations or compliance items, and confirm timelines.' },
  { title: 'Professional engagement', detail: 'Execute agreed accounting, taxation, audit, registration, or payroll deliverables.' },
  { title: 'Compliance and follow-up', detail: 'Deliver final documentation, filing confirmations, and ongoing compliance follow-up.' },
];

export const PRINCIPLES = [
  { icon: 'BadgeCheck', title: 'Partner oversight', detail: 'Direct review on tax, audit, and advisory engagements — from first call to final sign-off.' },
  { icon: 'FileSearch', title: 'Verifiable records', detail: 'Every figure traced back to a voucher, statement, or portal record.' },
  { icon: 'CalendarCheck', title: 'Timely follow-through', detail: 'Internal cut-offs set ahead of statutory due dates, every cycle.' },
  { icon: 'Scale', title: 'Ethical conduct', detail: 'Transparent scope, honest advice, and confidentiality in every engagement.' },
];

export const OPENINGS = [
  { title: 'Articled Assistant', track: 'Audit & Assurance / Articleship', type: 'Articleship', detail: 'Hands-on exposure to statutory and internal audits, working papers, and tax audit documentation.' },
  { title: 'Accounts Executive', track: 'Accounting & GST', type: 'Full-time', detail: 'Bookkeeping, GST return preparation, reconciliations, and monthly close support.' },
  { title: 'Intern — Taxation', track: 'Direct Tax & TDS', type: 'Internship', detail: 'Income tax return preparation, TDS computations, and compliance calendar tracking.' },
];

export const OFFICIAL_PORTALS = [
  { name: 'GST Portal', url: 'https://www.gst.gov.in/', note: 'Returns, registration & advisories' },
  { name: 'CBIC', url: 'https://www.cbic.gov.in/', note: 'GST notifications & circulars' },
  { name: 'Income Tax e-Filing', url: 'https://www.incometax.gov.in/', note: 'ITR, TDS & taxpayer services' },
  { name: 'MCA', url: 'https://www.mca.gov.in/', note: 'Company & LLP filings' },
  { name: 'EPFO', url: 'https://www.epfindia.gov.in/', note: 'Provident Fund compliance' },
  { name: 'ESIC', url: 'https://www.esic.gov.in/', note: 'Employee State Insurance' },
  { name: 'ICAI', url: 'https://www.icai.org/', note: 'Institute announcements' },
];

// Areas served — each gets its own page at /areas/<id>/.
export const LOCATIONS = [
  {
    id: 'yelahanka',
    name: 'Yelahanka',
    intro: [
      'Yelahanka is one of North Bengaluru’s busiest neighbourhoods, home to salaried professionals, shop owners, consultants and small manufacturers. Each of these needs dependable help with returns, books and registrations through the year.',
      'From our office in Honnenahalli, next to Rajanukunte, we support individuals and businesses in Yelahanka, Yelahanka New Town and the surrounding layouts with income tax returns, GST compliance, accounting, audits and new business registrations.',
    ],
    focus: ['Income tax returns for salaried individuals and professionals', 'GST registration and monthly or quarterly return filing for shops and service businesses', 'Bookkeeping and financial statements for small businesses', 'Company, LLP and partnership registration'],
  },
  {
    id: 'rajanukunte',
    name: 'Rajanukunte',
    // Other spelling people search for; used only in Google's description, not shown on the page.
    altName: 'Rajankunte',
    intro: [
      'Our practice is based in Honnenahalli, right beside Rajanukunte on Doddaballapur Road, which makes us the nearby Chartered Accountant for residents and businesses in Rajanukunte and the villages and layouts around it.',
      'Whether you are filing your first income tax return, registering a new business, or need regular GST and payroll compliance, you can meet us in person or share documents digitally — whichever is easier for you.',
    ],
    focus: ['First-time and regular income tax return filing', 'GST registration and returns for local traders and service providers', 'New business set-up: proprietorship, partnership, LLP or company', 'Payroll, PF and ESI compliance for growing teams'],
  },
  {
    id: 'doddaballapur-road',
    name: 'Doddaballapur Road',
    intro: [
      'The Doddaballapur Road corridor is home to factories, warehouses, logistics firms and fast-growing residential layouts. Businesses here often have more involved compliance needs: GST on high-volume purchases and sales, TDS on contractor payments, and payroll for larger workforces.',
      'We help enterprises along Doddaballapur Road keep their books reconciled, file GST and TDS returns on time, prepare for statutory and tax audits, and manage PF and ESI for their employees.',
    ],
    focus: ['GST reconciliation and return filing for manufacturers and traders', 'TDS/TCS computation and quarterly returns', 'Statutory, tax and internal audit support', 'Payroll processing with PF and ESI filings'],
  },
  {
    id: 'devanahalli',
    name: 'Devanahalli',
    intro: [
      'With the airport and new business parks nearby, Devanahalli has become one of North Bengaluru’s fastest-growing areas for new companies, startups, hospitality and real-estate businesses.',
      'We support founders and businesses in Devanahalli with choosing the right entity, incorporation, GST registration, accounting set-up and ongoing compliance, so the paperwork keeps pace with the growth.',
    ],
    focus: ['Company and LLP incorporation with post-registration compliance', 'GST registration and returns', 'Accounting set-up and monthly bookkeeping', 'Income tax and advance tax planning'],
  },
];

// General questions for the FAQ page (service-specific FAQs live on each service).
export const GENERAL_FAQS = [
  {
    q: 'When is GST registration mandatory?',
    a: 'Generally, registration is required once aggregate turnover crosses ₹40 lakh for businesses supplying goods, or ₹20 lakh for service providers, in Karnataka. Some businesses must register regardless of turnover — for example inter-state suppliers of goods and sellers on e-commerce platforms. Limits and exceptions change, so we confirm what applies to your business before you apply.',
  },
  {
    q: 'What is the due date for filing an income tax return?',
    a: 'For most individuals whose accounts do not need an audit, the due date is usually 31 July after the end of the financial year. Businesses that require a tax audit generally have until 31 October. The government sometimes extends these dates, so check the current year’s deadline or our compliance calendar.',
  },
  {
    q: 'Which documents do I need to file my income tax return?',
    a: 'Typically your PAN and Aadhaar, Form 16 from your employer (if salaried), your Annual Information Statement (AIS) and Form 26AS, bank statements and interest certificates, proofs of tax-saving investments, and statements for any capital gains or rental income.',
  },
  {
    q: 'What happens if a GST return is filed late?',
    a: 'Late filing attracts a late fee for each day of delay and interest on any tax paid late. Later returns can also get blocked until earlier ones are filed. If you have missed returns, it is best to bring them up to date as soon as possible to limit the fees.',
  },
  {
    q: 'Should I register as a proprietorship, partnership, LLP or private limited company?',
    a: 'It depends on how many owners there are, the liability protection you need, plans to raise investment, and the compliance you are comfortable with. A proprietorship is simplest; an LLP or private limited company offers limited liability with more compliance. We walk through the trade-offs for your situation before you register.',
  },
  {
    q: 'Do I have to visit the office?',
    a: 'Not necessarily. Documents can be shared digitally and many discussions can happen over a call. If you prefer to meet in person, please call ahead to arrange a time at our Honnenahalli office.',
  },
  {
    q: 'How are fees decided?',
    a: 'Fees depend on the scope of work, the volume of transactions and how often filings are needed. After understanding your requirement, we share the scope and fee clearly before starting.',
  },
];
