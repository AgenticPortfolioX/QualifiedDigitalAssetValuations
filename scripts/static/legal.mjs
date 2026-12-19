// /privacy/ and /terms/ — static legal pages linked from every footer and the quote form.
// Both are plain language, plain text about what QDAV actually collects and does.
// The SMS/MMS mobile messaging language is carried verbatim because text messaging
// registrations depend on it.

export const privacyPage = {
  path: '/privacy/',
  activePath: '/privacy/',
  title: 'Privacy Policy | QDAV',
  description:
    'How Qualified Digital Asset Valuations collects, uses, shares and keeps the information you provide, and the choices you have.',
  kicker: 'Privacy Policy',
  h1: 'Privacy Policy',
  lede:
    'How Qualified Digital Asset Valuations collects, uses, shares and keeps the information you provide, and the choices you have.',
  meta: 'Effective date: December 18, 2026',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">Privacy Policy</p>
  <h1>Privacy Policy</h1>
  <p class="lede">How Qualified Digital Asset Valuations collects, uses, shares and keeps the information you provide, and the choices you have.</p>
  <p class="meta">Effective date: December 18, 2026</p>
</div></section>

<article><div class="prose">
  <h2>Who we are</h2>
  <p>Qualified Digital Asset Valuations (QDAV) is a DBA of Renowned Value Restoration LLC, Auburn Hills, Michigan. You can reach us at <a href="mailto:appraisals@qdav.mba">appraisals@qdav.mba</a> or (248) 313-8955.</p>

  <h2>What we collect</h2>
  <ul>
    <li>Your name, email address, phone number, and the details you enter in the quote form.</li>
    <li>Information about the digital assets to be appraised (asset types, quantities, wallet addresses, exchange statements, transaction records and valuation dates) that clients provide.</li>
    <li>Booking details from the scheduling page (cal.com).</li>
    <li>Messages typed into the website chat assistant.</li>
    <li>Basic site usage data collected by Google Analytics through cookies.</li>
  </ul>

  <h2>Why we collect it</h2>
  <p>We use this information to prepare quotes, perform and deliver appraisals, keep the appraisal workfile, answer questions, schedule calls, send service-related text messages to people who opt in, and understand how the website is used.</p>

  <div class="callout">
    <p><strong>We never ask for private keys, seed phrases or passwords.</strong></p>
  </div>

  <h2>Who we share it with</h2>
  <p>We share information with service providers that help run the business (website hosting, email, scheduling, analytics, the chat assistant provider, the text messaging provider), and with anyone the client directs us to send the report to, such as their CPA, attorney or IRA custodian. We do not sell personal information.</p>

  <div class="callout">
    <h2>Mobile Messaging</h2>
    <p>Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.</p>
  </div>

  <h2>Information Collection &amp; Use</h2>
  <p>We collect and use phone numbers specifically for the purpose of providing valuation services, project status updates, and leading follow-up communications regarding your requested appraisals.</p>
  <h3>No Marketing</h3>
  <p>All mobile opt-in data is used exclusively for the specific valuation services requested by the user. We do not use mobile information for marketing or promotional purposes.</p>

  <h2>How long we keep it</h2>
  <p>Appraisal workfiles are kept for at least five years after the report, as required by the USPAP Record Keeping Rule. Quote requests that do not become engagements are deleted on request.</p>

  <h2>Your choices</h2>
  <ul>
    <li>To ask for a copy of your information or ask us to delete it, email <a href="mailto:appraisals@qdav.mba">appraisals@qdav.mba</a>.</li>
    <li>To opt out of text messages, reply STOP to any message.</li>
    <li>To block analytics cookies, adjust the cookie settings in your browser.</li>
  </ul>

  <h2>Children</h2>
  <p>The site is not directed to children under 13.</p>

  <h2>Changes</h2>
  <p>This policy may be updated. The effective date shown at the top of this page will change when it is.</p>
</div></article>
`,
};

export const termsPage = {
  path: '/terms/',
  activePath: '/terms/',
  title: 'Terms of Service | QDAV',
  description:
    'Terms of service for Qualified Digital Asset Valuations, including SMS/MMS mobile messaging terms, support, and opt-out instructions.',
  kicker: 'Terms of Service',
  h1: 'Terms of Service',
  lede: 'The rules and guidelines for using our valuation services.',
  meta: '',
  body: `
<section class="hero"><div class="narrow">
  <p class="kicker">Terms of Service</p>
  <h1>Terms of Service</h1>
  <p class="lede">The rules and guidelines for using our valuation services.</p>
</div></section>

<article><div class="prose">
  <h2>Acceptance of Terms</h2>
  <p>By accessing or using our services, you agree to be bound by these Terms of Service. If you do not agree to all of these terms, do not use our services.</p>

  <h2>Service Description</h2>
  <p>Qualified Digital Asset Valuations provides IRS-qualified appraisal services for digital assets, including cryptocurrencies, NFTs, and DeFi positions.</p>

  <h2>User Responsibilities</h2>
  <p>You are responsible for providing accurate and complete information regarding the assets to be valued. Any valuation provided is based on the information you supply.</p>

  <h2>Limitation of Liability</h2>
  <p>Our valuations are professional opinions based on available market data. We are not liable for any financial decisions made based on these valuations.</p>

  <div class="callout">
    <h2>SMS/MMS Mobile Messaging</h2>
    <h3>1. Program Name</h3>
    <p>QDAV Notifications</p>
    <h3>2. Program Description</h3>
    <p>Messages include project updates, valuation delivery notifications, and scheduling alerts.</p>
    <h3>3. Message Frequency and Rates</h3>
    <p>Message frequency varies. Message and data rates may apply.</p>
    <h3>4. Support (HELP)</h3>
    <p>For support, text <strong>HELP</strong> to (248) 313-8955 or email <a href="mailto:appraisals@qdav.mba">appraisals@qdav.mba</a>.</p>
    <h3>5. Opt-Out (STOP)</h3>
    <p>You may opt-out at any time by texting <strong>STOP</strong> to (248) 313-8955.</p>
    <h3>6. Carrier Disclaimer</h3>
    <p>Carriers are not liable for delayed or undelivered messages.</p>
    <h3>7. Data Sharing &amp; Privacy</h3>
    <p><strong><em>"Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties."</em></strong></p>
  </div>
</div></article>
`,
};
