import React from 'react';
import { PageId } from '../types';
import { CONTACT_INFO } from '../data/organizationData';
import { ShieldCheck, Lock, Mail, Globe, MapPin, Phone } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: PageId) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full pt-20">
      {/* =========================================================================
          HERO BANNER
          Tasteful branded gradient hero
         ========================================================================= */}
      <section id="privacy-hero-banner" className="relative h-64 sm:h-80 w-full flex items-center justify-center bg-gradient-to-r from-purple-900 via-indigo-950 to-purple-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)]" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5 text-amber-300" />
            <span>Transparency & Data Protection</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-purple-200 font-light">
            Last Updated: January 2026 • Effective Date: January 1, 2026
          </p>
        </div>
      </section>

      {/* =========================================================================
          POLICY CONTENT (18 DETAILED SECTIONS)
         ========================================================================= */}
      <section id="privacy-content-section" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfbfe] via-[#f7f3fc] to-[#fcfbfe]">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-900/5 space-y-10 text-slate-700 leading-relaxed font-light text-sm sm:text-base">
          {/* Section 1 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              1. Introduction
            </h2>
            <p>
              Welcome to <strong>Connecting Hearts of Women for Positive Change Initiative ("Connecting Hearts Initiative", "CHI", "we", "our", or "us")</strong>. We operate the official website located at <span className="text-purple-700 font-semibold">www.connectingheartsinitiative.org</span> and manage rehabilitation, education, and community initiatives including the Blooming Dames Centre.
            </p>
            <p>
              We are committed to protecting the privacy, personal information, and dignity of our website visitors, donors, volunteers, program participants, and partners. This Privacy Policy details how we collect, handle, protect, and process information when you interact with our website, forms, and services.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              2. Information We Collect
            </h2>
            <p>We may collect personal information that you voluntarily provide to us when you:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li>Submit an inquiry or message through our contact forms (such as First Name, Last Name, Email, Phone Number, Subject, Message).</li>
              <li>Request or download free publications, guides, and ebooks (First Name and Email Address).</li>
              <li>Contact our team directly via telephone, email, or physical mail.</li>
              <li>Provide partner or donor details for verification and acknowledgment.</li>
            </ul>
            <p>
              We may also automatically collect standard technical data, including browser type, operating system, IP address, referral source, and pages viewed for operational stability.
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              3. How We Use Information
            </h2>
            <p>We process collected data solely for legitimate non-profit and humanitarian objectives:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li>To respond promptly to inquiries, partnership requests, and volunteer applications.</li>
              <li>To deliver requested digital educational materials, ebooks, and newsletters.</li>
              <li>To coordinate support, sponsorship, and logistics for beneficiaries at Blooming Dames Centre.</li>
              <li>To maintain website security, prevent spam, and improve user navigation.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              4. Legal Basis for Processing
            </h2>
            <p>
              Our data processing activities are grounded on clear lawful bases: your explicit consent (e.g., opting in to receive our ebook or submitting contact forms), our legitimate interest in furthering our charitable mission, and compliance with applicable legal and statutory requirements in the Federal Republic of Nigeria.
            </p>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              5. Cookies and Similar Technologies
            </h2>
            <p>
              Our website may utilize essential and functional cookies to ensure page responsiveness, store user preferences (such as notification dismissals), and analyze traffic patterns. You can manage or disable cookies through your web browser settings at any time without restricting your core access to our website.
            </p>
          </div>

          {/* Section 6 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              6. Analytics
            </h2>
            <p>
              We may use aggregated, non-personally identifiable web analytics tools (such as Google Analytics or privacy-respecting alternatives) to assess traffic, monitor site uptime, and understand aggregate visitor interests. These metrics assist us in refining content and improving user experience.
            </p>
          </div>

          {/* Section 7 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              7. Advertising and Social Media
            </h2>
            <p>
              We maintain informational profiles on third-party social platforms (including Instagram, LinkedIn, and Facebook). When interacting with our external social links, please consult the respective privacy policies of those independent platforms.
            </p>
          </div>

          {/* Section 8 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              8. Email Communications
            </h2>
            <p>
              If you subscribe to our publications or download our guides, we may send occasional updates regarding CHI impact, annual conferences, or urgent beneficiary needs. Every promotional or newsletter email includes a clear unsubscribe mechanism to allow instant opt-out.
            </p>
          </div>

          {/* Section 9 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              9. Donations and Support
            </h2>
            <p>
              Donations made directly via bank wire transfers are processed through reputable commercial banking networks (GTBank and First Bank of Nigeria). We never store your personal bank login credentials, debit card numbers, or PINs on our servers.
            </p>
          </div>

          {/* Section 10 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              10. Third-Party Services
            </h2>
            <p>
              We work with trusted third-party providers for web hosting, cloud media delivery (such as Cloudinary for fast, secure media distribution), and email infrastructure. These service providers process data strictly on our behalf under confidentiality standards.
            </p>
          </div>

          {/* Section 11 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              11. Data Security
            </h2>
            <p>
              We implement industry-standard organizational and technical safeguards, including SSL/TLS encryption, secure cloud hosting, and restricted administrative access to safeguard collected information against unauthorized access, loss, or misuse.
            </p>
          </div>

          {/* Section 12 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              12. Data Retention
            </h2>
            <p>
              Personal data is retained only for as long as necessary to fulfill the purposes for which it was gathered, satisfy audit and legal requirements, or until you request its deletion.
            </p>
          </div>

          {/* Section 13 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              13. Children's Privacy
            </h2>
            <p>
              While our community programs include educational school outreaches (Connect-Hub), our digital website is not targeted at children under 13 without parental or institutional consent. We do not knowingly harvest personal details from unsupervised minors.
            </p>
          </div>

          {/* Section 14 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              14. Your Privacy Rights
            </h2>
            <p>
              Depending on your jurisdiction and applicable data protection regulations, you possess rights to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li>Request access to copies of personal data held about you.</li>
              <li>Request correction or updating of inaccurate information.</li>
              <li>Request erasure of your personal data ("right to be forgotten").</li>
              <li>Withdraw consent previously granted for communication.</li>
            </ul>
          </div>

          {/* Section 15 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              15. International Data Transfers
            </h2>
            <p>
              Our web infrastructure and cloud services may utilize servers located outside your country of residence. In such cases, we ensure that adequate safeguards are maintained to protect your information in transit.
            </p>
          </div>

          {/* Section 16 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              16. Third-Party Links
            </h2>
            <p>
              Our website may provide outbound links to partner initiatives, media platforms, or external resources. We are not responsible for the privacy practices or content of external third-party sites.
            </p>
          </div>

          {/* Section 17 */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 border-b border-purple-100 pb-2">
              17. Changes to This Privacy Policy
            </h2>
            <p>
              We may revise this Privacy Policy periodically to reflect updates in our humanitarian operations, regulatory requirements, or technological enhancements. Any updates will be posted on this page with a revised effective date.
            </p>
          </div>

          {/* Section 18 */}
          <div className="space-y-4 pt-4 border-t border-purple-100">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
              18. Contact Us
            </h2>
            <p>
              If you have any questions, inquiries, or privacy requests regarding this policy, please reach out to us:
            </p>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">
                Connecting Hearts of Women for Positive Change Initiative (CHI)
              </p>
              <p>Blooming Dames Centre, 6, Oshun Close, Old Bodija, Ibadan, Oyo State, Nigeria.</p>
              <p>
                Website:{' '}
                <a href="http://www.connectingheartsinitiative.org" className="text-purple-700 underline hover:text-purple-900 font-medium">
                  www.connectingheartsinitiative.org
                </a>
              </p>
              <p>
                Email (Privacy & Administration):{' '}
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-purple-700 underline hover:text-purple-900 font-medium">
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p>
                Telephone:{' '}
                <a href={`tel:${CONTACT_INFO.primaryPhone}`} className="text-purple-700 underline font-mono hover:text-purple-900">
                  {CONTACT_INFO.primaryPhone}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
