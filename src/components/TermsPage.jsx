import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mail, Phone, MapPin, Globe } from 'lucide-react';
import BugsCreationLogo from './BugsCreationLogo';
import styles from './TermsPage.module.css';

const TERMS_SECTIONS = [
  {
    number: '01',
    title: 'About Our Services',
    intro: [
      'Bugs Creation provides advertising, marketing, branding, creative, digital, technology, and business development solutions.',
    ],
    listLabel: 'Our services include:',
    orderedList: [
      'Branding & Brand Identity',
      'Digital Marketing',
      'Advertising & Paid Campaigns',
      'Graphic Design & Creative Solutions',
      'Video Production & Editing',
      'Website Design & Development',
      'Search Engine Optimisation (SEO)',
      'Content Creation & Copywriting',
      'Photography & Visual Production',
      'Print Media & Offline Advertising',
      'Public Relations & Corporate Communications',
      'Event Marketing & Management',
      'E-commerce & Online Business Solutions',
      'App Development & Technology',
      'Software Development & Technology Solutions',
      'Artificial Intelligence (AI) Solutions & Optimisation',
      'Marketing Research & Business Strategy',
      'Analytics, Tracking & Performance Measurement',
      'Business Consulting & Development',
      'Strategy & Digital Transformation',
    ],
    outro: [
      'The availability, scope, deliverables, and pricing of each service will be communicated separately through proposals, quotations, or service agreements.',
    ],
  },
  {
    number: '02',
    title: 'Acceptance of Terms',
    intro: [
      'By accessing this website, contacting us, requesting a quotation, or purchasing any service, you acknowledge that:',
    ],
    bullets: [
      'You have read and understood these Terms & Conditions.',
      'You agree to comply with the applicable terms.',
      'You are legally capable of entering into an agreement.',
      'You will provide accurate and complete information when engaging our services.',
    ],
    outro: [
      'If you do not agree with these terms, please discontinue using our website and services.',
    ],
  },
  {
    number: '03',
    title: 'Service Agreements and Project Scope',
    intro: [
      'Every project may have different requirements, timelines, deliverables, and technical specifications.',
    ],
    listLabel: 'Before commencing a project:',
    bullets: [
      'The project scope and requirements will be discussed and agreed upon.',
      'Deliverables and estimated timelines will be communicated.',
      'Pricing and payment conditions will be established.',
      'Any additional services or changes outside the agreed scope may incur additional charges.',
    ],
    outro: [
      'Any project-specific proposal, quotation, or signed agreement will supplement these Terms & Conditions. In case of a conflict, the specific project agreement will prevail for that project.',
    ],
  },
  {
    number: '04',
    title: 'Payments and Pricing',
    bullets: [
      'All service charges will be communicated before project commencement.',
      'Payments must be made according to the agreed payment schedule.',
      'Advance payments, milestone payments, or full payments may be required depending on the project.',
      'Third-party expenses, including advertising budgets, hosting, domains, software subscriptions, licences, printing, and external services, may be charged separately.',
      'Delayed payments may result in project suspension or delivery delays.',
      'Any applicable taxes, including GST, will be charged as per applicable Indian laws.',
    ],
    outro: [
      'Unless otherwise agreed in writing, payments for completed work and services already delivered are non-refundable.',
    ],
  },
  {
    number: '05',
    title: 'Advertising and Marketing Campaigns',
    intro: [
      'For digital advertising, paid promotions, and marketing campaigns:',
    ],
    bullets: [
      "Campaigns will be developed based on the client's objectives and approved budget.",
      'Advertising budgets paid to platforms such as Google, Meta, and other advertising networks are separate from our professional service fees.',
      'Campaign performance depends on several factors, including competition, audience behaviour, market conditions, platform policies, and budget.',
      'We do not guarantee specific sales, leads, conversions, rankings, impressions, or revenue.',
      'Clients are responsible for ensuring that their products, services, and promotional claims comply with applicable laws.',
      'Advertising platforms may reject, restrict, or suspend advertisements based on their policies.',
    ],
    outro: [
      'We are not responsible for advertising platform outages, policy changes, account restrictions, or decisions made independently by third-party platforms.',
    ],
  },
  {
    number: '06',
    title: 'Branding, Graphic Design and Creative Services',
    intro: [
      'All branding, logo designs, graphics, marketing materials, and creative assets will be developed according to the agreed project requirements.',
    ],
    bullets: [
      'Clients must provide accurate brand information and creative references where required.',
      'Design revisions will be subject to the agreed quotation or project scope.',
      'Additional revisions or substantial changes may incur additional charges.',
      'Final deliverables will be provided in the agreed formats.',
      'Copyright and ownership of final approved deliverables will be governed by the applicable project agreement.',
    ],
  },
  {
    number: '07',
    title: 'Website, Software and App Development',
    intro: [
      'For website development, application development, and software solutions:',
    ],
    bullets: [
      'Project functionality will be based on the agreed technical specifications.',
      'Clients must provide necessary content, materials, credentials, and approvals.',
      'Additional functionality not included in the original scope may require additional payment.',
      'Third-party plugins, APIs, hosting providers, and software services may have separate fees and conditions.',
      'Maintenance, security updates, backups, and ongoing support are not automatically included unless agreed.',
      'Delivery timelines may change due to technical limitations, delayed approvals, or third-party dependencies.',
    ],
    outro: [
      'We will make reasonable efforts to deliver functional and reliable solutions but cannot guarantee uninterrupted operation or compatibility with every device, browser, or external platform.',
    ],
  },
  {
    number: '08',
    title: 'SEO and Digital Performance',
    intro: [
      'Search Engine Optimisation and digital performance services involve ongoing processes.',
    ],
    listLabel: 'We do not guarantee:',
    bullets: [
      'First-page Google rankings.',
      'Specific keyword positions.',
      'A guaranteed increase in website traffic.',
      'Guaranteed leads, enquiries, or sales.',
      'Immediate search engine indexing.',
    ],
    outro: [
      'Search engine algorithms, competitors, industry conditions, and external factors may influence results.',
    ],
  },
  {
    number: '09',
    title: 'Content, Photography and Video Production',
    intro: [
      'Clients engaging content creation, photography, video production, or editing services agree to:',
    ],
    bullets: [
      'Provide accurate project information and necessary permissions.',
      'Obtain appropriate consent for individuals appearing in supplied materials.',
      'Ensure supplied materials do not infringe third-party rights.',
      'Approve scripts, concepts, and creative directions within the agreed timeline.',
    ],
    outro: [
      'Raw footage, project files, editable source files, and unused creative materials are not automatically included unless specified in the project agreement.',
    ],
  },
  {
    number: '10',
    title: 'Artificial Intelligence and Technology Solutions',
    intro: [
      'AI-related services may involve machine learning models, automation, integrations, AI-generated content, and third-party AI platforms.',
    ],
    bullets: [
      'AI-generated outputs may contain inaccuracies and should be reviewed before commercial use.',
      'AI systems may depend on external platforms, APIs, and service providers.',
      'We do not guarantee that AI-generated results will always be accurate, unique, or suitable for a particular purpose.',
      'Clients are responsible for reviewing and approving AI-generated content before publication or implementation.',
      'Confidential information and personal data must be handled according to applicable agreements and privacy requirements.',
    ],
  },
  {
    number: '11',
    title: 'Client Responsibilities',
    intro: ['Clients agree to:'],
    bullets: [
      'Provide accurate information and project requirements.',
      'Supply all necessary content, documents, images, and credentials.',
      'Obtain required permissions, licences, and approvals.',
      'Respond to requests for feedback and approvals within reasonable timelines.',
      'Make payments according to agreed terms.',
      'Avoid requesting unlawful, misleading, deceptive, or infringing content.',
      'Cooperate throughout the project execution process.',
    ],
    outro: [
      'Delays in providing information, materials, approvals, or payments may affect project delivery timelines.',
    ],
  },
  {
    number: '12',
    title: 'Intellectual Property Rights',
    intro: ['Unless otherwise agreed in writing:'],
    bullets: [
      'All website content, text, designs, graphics, branding elements, software, and materials displayed on our website remain the intellectual property of Bugs Creation or their respective owners.',
      'Clients retain ownership of materials they provide to us.',
      'Ownership and usage rights of final project deliverables will be transferred or licensed according to the applicable project agreement and payment conditions.',
      'Third-party fonts, images, plugins, software, templates, and other licensed materials remain subject to their respective licence agreements.',
      'We reserve the right to display completed projects in our portfolio, website, and promotional materials unless otherwise agreed in writing.',
    ],
    outro: [
      'Unauthorised copying, reproduction, distribution, or commercial use of our website materials is prohibited.',
    ],
  },
  {
    number: '13',
    title: 'Confidentiality',
    intro: [
      'We respect the confidentiality of information shared during business engagements.',
      'Both parties agree to take reasonable measures to protect confidential business information, project details, credentials, strategies, and other sensitive materials.',
      'Confidential information must not be disclosed to unauthorised third parties without prior permission, except where disclosure is required by law.',
    ],
  },
  {
    number: '14',
    title: 'Third-Party Services and Platforms',
    intro: [
      'Our services may involve external providers, including:',
    ],
    bullets: [
      'Google',
      'Meta',
      'Instagram',
      'Facebook',
      'YouTube',
      'Hosting and domain providers',
      'Payment gateways',
      'Cloud services',
      'AI platforms',
      'Analytics tools',
      'Software and API providers',
      'More',
    ],
    outro: [
      'We are not responsible for independent changes, failures, service interruptions, pricing changes, or policies implemented by these providers.',
      'Clients must comply with the respective terms and conditions of third-party services.',
    ],
  },
  {
    number: '15',
    title: 'Project Delays, Cancellation and Termination',
    intro: [
      'Either party may request project cancellation or termination according to the applicable project agreement.',
    ],
    bullets: [
      'Clients must settle outstanding payments for work completed up to the cancellation date.',
      'Advance payments and refunds will be handled according to the agreed payment and cancellation terms.',
      'Work may be suspended in cases of non-payment, lack of cooperation, or violation of these terms.',
      'We reserve the right to discontinue services involving unlawful activities or misuse of our services.',
    ],
    outro: [
      'Any project handover, transfer of files, credentials, and completed deliverables will be subject to the agreed settlement conditions.',
    ],
  },
  {
    number: '16',
    title: 'Limitation of Liability',
    intro: [
      'To the maximum extent permitted by applicable law, Bugs Creation shall not be liable for:',
    ],
    bullets: [
      'Indirect, incidental, or consequential losses.',
      'Loss of anticipated profits, revenue, or business opportunities.',
      'Third-party platform interruptions or restrictions.',
      'Search engine algorithm changes.',
      'Errors or inaccuracies in client-provided materials.',
      'Unauthorised access resulting from compromised client credentials.',
      'Business outcomes that depend on external market conditions.',
    ],
    outro: [
      'Nothing in these terms excludes liability that cannot legally be excluded under applicable law.',
    ],
  },
  {
    number: '17',
    title: 'Website Usage and Restrictions',
    intro: ['Visitors agree not to:'],
    bullets: [
      'Use our website for unlawful purposes.',
      'Attempt unauthorised access to our systems or servers.',
      'Distribute malicious software or harmful code.',
      'Copy or reproduce website content without permission.',
      'Interfere with website functionality or security.',
      'Submit false, misleading, or fraudulent information.',
    ],
    outro: [
      'We reserve the right to restrict access to our website in cases of misuse or security concerns.',
    ],
  },
  {
    number: '18',
    title: 'Privacy and Data Protection',
    intro: [
      'We may collect and process personal information submitted through our website, contact forms, communication channels, and service enquiries.',
    ],
    listLabel: 'Such information may include:',
    bullets: [
      'Name and contact details.',
      'Email address and phone number.',
      'Business and project information.',
      'Communication records.',
      'Information required for service delivery.',
    ],
    outro: [
      'We handle personal information in accordance with our Privacy Policy and applicable Indian data protection laws.',
      'Please refer to our Privacy Policy for further information about data collection, processing, storage, and protection.',
    ],
  },
  {
    number: '19',
    title: 'Force Majeure',
    intro: [
      'We shall not be held responsible for delays or failures caused by circumstances beyond our reasonable control, including natural disasters, government restrictions, internet outages, cyber incidents, power failures, third-party service disruptions, and other unforeseen events.',
    ],
  },
  {
    number: '20',
    title: 'Modifications to Terms',
    intro: [
      'We reserve the right to modify or update these Terms & Conditions at any time.',
      'Updated terms will be published on this page with a revised Last Updated date.',
      'Continued use of our website or services after such changes constitutes acceptance of the updated terms, to the extent permitted by applicable law.',
    ],
  },
  {
    number: '21',
    title: 'Governing Law and Jurisdiction',
    intro: [
      'These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India.',
      'Subject to applicable law, disputes arising from these terms shall be subject to the jurisdiction of the competent courts in Kozhikode, Kerala, India.',
      'The parties may attempt to resolve disputes through mutual discussion before initiating formal legal proceedings.',
    ],
  },
];

const TermsPage = ({ isOpen, onClose }) => {
  const pageRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    if (pageRef.current) {
      pageRef.current.scrollTop = 0;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={pageRef}
          className={styles.fullPage}
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-page-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.topGlow} aria-hidden="true" />

          {/* Sticky Top Bar */}
          <header className={styles.topBar}>
            <div className={styles.topBarInner}>
              <button
                type="button"
                className={styles.backBtn}
                onClick={onClose}
                aria-label="Back to home"
              >
                <ArrowLeft size={18} />
                <span>Back to Home</span>
              </button>

              <span className={styles.topLogo} aria-hidden="true">
                <BugsCreationLogo height={30} variant="compact" />
              </span>
            </div>
          </header>

          {/* Hero Header */}
          <div className={styles.pageHero}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              Legal &amp; Compliance • Last Updated: 28 December 2026
            </span>
            <h1 className={styles.title} id="terms-page-title">
              Terms &amp; <span className={styles.highlight}>Conditions</span>
            </h1>
            <p className={styles.heroDesc}>
              Welcome to Bugs Creation. These Terms &amp; Conditions govern your access to and use of our website, services, and digital platforms. By accessing our website, submitting an enquiry, or engaging our services, you agree to comply with these terms.
            </p>
            <p className={styles.heroSubNote}>
              Please read these Terms &amp; Conditions carefully before using our website or engaging our services.
            </p>
          </div>

          <div className={styles.pageBody}>
            <div className={styles.sectionsList}>
              {TERMS_SECTIONS.map((section) => (
                <section key={section.number} className={styles.sectionCard}>
                  <div className={styles.sectionHeader}>
                    <span className={styles.sectionNum}>{section.number}</span>
                    <h2 className={styles.sectionTitle}>{section.title}</h2>
                  </div>

                  <div className={styles.sectionContent}>
                    {section.intro?.map((paragraph) => (
                      <p key={paragraph} className={styles.paragraph}>
                        {paragraph}
                      </p>
                    ))}

                    {section.listLabel && (
                      <p className={styles.listLabel}>{section.listLabel}</p>
                    )}

                    {section.orderedList && (
                      <ol className={styles.servicesGrid}>
                        {section.orderedList.map((item, idx) => (
                          <li key={item} className={styles.serviceChip}>
                            <span className={styles.serviceChipNum}>
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {section.bullets && (
                      <ul className={styles.bulletList}>
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {section.outro?.map((paragraph) => (
                      <p key={paragraph} className={styles.paragraph}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              {/* Section 22: Contact Information */}
              <section className={styles.sectionCard}>
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionNum}>22</span>
                  <h2 className={styles.sectionTitle}>Contact Information</h2>
                </div>

                <div className={styles.sectionContent}>
                  <p className={styles.paragraph}>
                    For questions, clarifications, or concerns regarding these Terms &amp; Conditions, please contact us:
                  </p>

                  <div className={styles.contactCards}>
                    <div className={styles.contactMetaCard}>
                      <span className={styles.contactMetaLabel}>Company Name</span>
                      <span className={styles.contactMetaValue}>Bugs Creation</span>
                    </div>

                    <a
                      href="mailto:bugscreationofficial@gmail.com"
                      className={styles.contactMetaCard}
                    >
                      <span className={styles.contactMetaLabel}>
                        <Mail size={14} /> Email
                      </span>
                      <span className={styles.contactMetaValue}>
                        bugscreationofficial@gmail.com
                      </span>
                    </a>

                    <a href="tel:+919778186821" className={styles.contactMetaCard}>
                      <span className={styles.contactMetaLabel}>
                        <Phone size={14} /> Phone
                      </span>
                      <span className={styles.contactMetaValue}>+91 97781 86821</span>
                    </a>

                    <a
                      href="https://bugscreation.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.contactMetaCard}
                    >
                      <span className={styles.contactMetaLabel}>
                        <Globe size={14} /> Website
                      </span>
                      <span className={styles.contactMetaValue}>https://bugscreation.com</span>
                    </a>

                    <a
                      href="https://share.google/8JEi0RqhFtCE23e6J"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.contactMetaCard} ${styles.contactMetaWide}`}
                    >
                      <span className={styles.contactMetaLabel}>
                        <MapPin size={14} /> Address
                      </span>
                      <span className={styles.contactMetaValue}>
                        Soya Arcade, Valiyangadi, Cherooty Road, Kozhikode, Kerala 673001
                      </span>
                    </a>
                  </div>
                </div>
              </section>
            </div>

            <div className={styles.closingBanner}>
              <h3>
                Thank you for choosing <span className={styles.highlight}>Bugs Creation.</span>
              </h3>
              <p>
                We appreciate your trust and look forward to building meaningful business, creative, and technology solutions together.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TermsPage;
