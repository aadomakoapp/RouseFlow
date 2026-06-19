/**
 * Legal copy for the Privacy Policy and Terms of Use.
 * This is structured placeholder content appropriate for a pre-launch EU/US
 * beauty-wellness app collecting email + payment. REVIEW WITH A LAWYER before
 * launch and fill in the bracketed [company details].
 */

export interface LegalSection {
  heading: string;
  body: string[]; // paragraphs
}

export interface LegalDoc {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

const COMPANY = "Rouse"; // [replace with your legal entity name]
const CONTACT_EMAIL = "privacy@rouse.app"; // [replace with your contact email]
const JURISDICTION = "[your country / state, e.g. Ireland / Delaware, USA]";

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  lastUpdated: "Last updated: [date]",
  intro: `This Privacy Policy explains how ${COMPANY} ("we", "us") collects, uses, and protects your personal information when you visit our website, take our quiz, join our waitlist, or purchase a founding membership. We are committed to handling your data transparently and in line with the EU General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA/CPRA), and other applicable laws.`,
  sections: [
    {
      heading: "1. Information we collect",
      body: [
        "Information you give us: your email address, your quiz answers (such as how puffy you feel, your goals, triggers, age range, habits and preferences), and, if you purchase, billing details processed by our payment provider.",
        "Information collected automatically: device and browser information, IP address, pages viewed, referring URLs, and marketing attribution parameters (UTM tags) via cookies and similar technologies.",
      ],
    },
    {
      heading: "2. How we use your information",
      body: [
        "To create and send your personalized morning-reset plan and waitlist/launch updates.",
        "To process founding-member purchases and provide customer support.",
        "To measure and improve our marketing, understand how our funnel performs, and reduce our advertising costs.",
        "To operate, secure, and improve our website and future app.",
      ],
    },
    {
      heading: "3. Legal bases for processing (GDPR)",
      body: [
        "We process your data based on: your consent (e.g. analytics/marketing cookies and marketing emails); the performance of a contract (e.g. fulfilling a purchase); and our legitimate interests (e.g. securing and improving our service), balanced against your rights.",
      ],
    },
    {
      heading: "4. Cookies, analytics & advertising",
      body: [
        "We use cookies and similar technologies for essential site functionality and, with your consent, for analytics and advertising measurement.",
        "We use the Meta (Facebook) Pixel and Google Analytics 4 to understand how visitors find and use our site and to measure ad performance. These tools may set cookies and share limited event data (such as page views, quiz starts, and purchases) with Meta and Google. You can accept or decline non-essential cookies via our consent banner.",
      ],
    },
    {
      heading: "5. How we share your information",
      body: [
        "We share data with service providers who help us operate, including: our payment processor (Stripe) for purchases; our email provider for sending your plan and updates; our hosting and database providers; and our analytics/advertising partners (Meta, Google) as described above.",
        "We do not sell your personal information for money. Certain ad-measurement sharing may be considered a 'sale' or 'sharing' under California law; you can opt out using the consent banner.",
      ],
    },
    {
      heading: "6. Data retention",
      body: [
        "We keep your information for as long as needed to provide our services and for legitimate business or legal purposes. You can ask us to delete your data at any time (see your rights below).",
      ],
    },
    {
      heading: "7. Your rights",
      body: [
        "Depending on where you live, you may have the right to access, correct, delete, or port your data, to object to or restrict certain processing, and to withdraw consent. California residents have rights to know, delete, correct, and opt out of sale/sharing.",
        `To exercise any of these rights, email us at ${CONTACT_EMAIL}. You can unsubscribe from marketing emails at any time using the link in each email.`,
      ],
    },
    {
      heading: "8. International transfers",
      body: [
        "Your information may be processed in countries outside your own, including the United States. Where required, we rely on appropriate safeguards (such as Standard Contractual Clauses) for these transfers.",
      ],
    },
    {
      heading: "9. Children",
      body: [
        "Our website and service are not directed to children under 16, and we do not knowingly collect their personal data.",
      ],
    },
    {
      heading: "10. Security",
      body: [
        "We use reasonable technical and organizational measures to protect your information. No method of transmission or storage is 100% secure, however, and we cannot guarantee absolute security.",
      ],
    },
    {
      heading: "11. Changes & contact",
      body: [
        "We may update this policy from time to time. Material changes will be posted on this page with a new date.",
        `Questions? Contact us at ${CONTACT_EMAIL}.`,
      ],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  title: "Terms of Use",
  lastUpdated: "Last updated: [date]",
  intro: `These Terms of Use govern your access to and use of the ${COMPANY} website and pre-launch offering. By using our site, taking the quiz, joining the waitlist, or purchasing a founding membership, you agree to these terms.`,
  sections: [
    {
      heading: "1. The service",
      body: [
        `${COMPANY} is a beauty and wellness brand offering a guided morning-ritual app currently in pre-launch. Our website lets you take a quiz, receive a personalized plan, and reserve a founding membership ahead of public launch.`,
      ],
    },
    {
      heading: "2. Not medical advice",
      body: [
        `${COMPANY} is a wellness and beauty ritual, not a medical device or treatment. Our content and routines are for general wellness and informational purposes only and are not intended to diagnose, treat, cure, or prevent any condition. Always consult a qualified healthcare professional with any questions about your health.`,
      ],
    },
    {
      heading: "3. Founding membership & payments",
      body: [
        "Founding membership is a pre-launch offer that grants the benefits described at checkout (including access at the founding price once the app launches). Payments are processed securely by Stripe; by purchasing, you also agree to Stripe's terms.",
        "Prices are shown at checkout and may include applicable taxes. We aim to launch in a reasonable timeframe but do not guarantee a specific launch date.",
      ],
    },
    {
      heading: "4. Refunds",
      body: [
        "If you are not satisfied, you may request a refund within the period stated at checkout (our money-back guarantee). To request a refund, contact us using the details below.",
      ],
    },
    {
      heading: "5. Acceptable use",
      body: [
        "You agree not to misuse the site, attempt to disrupt it, access it unlawfully, or use it in any way that infringes others' rights.",
      ],
    },
    {
      heading: "6. Intellectual property",
      body: [
        `All content on this site (text, graphics, logos, and design) is owned by ${COMPANY} or its licensors and may not be used without permission.`,
      ],
    },
    {
      heading: "7. Disclaimers & limitation of liability",
      body: [
        'The site and pre-launch offering are provided "as is" without warranties of any kind. To the fullest extent permitted by law, we are not liable for indirect, incidental, or consequential damages arising from your use of the site.',
      ],
    },
    {
      heading: "8. Governing law",
      body: [
        `These terms are governed by the laws of ${JURISDICTION}, without regard to conflict-of-laws rules.`,
      ],
    },
    {
      heading: "9. Changes & contact",
      body: [
        "We may update these terms from time to time; continued use means you accept the updated terms.",
        `Questions? Contact us at ${CONTACT_EMAIL}.`,
      ],
    },
  ],
};
