import React, { useState } from 'react';
import { PageId } from '../types';
import { BRAND_ASSETS, CONTACT_INFO, REGISTRATION_INFO } from '../data/organizationData';
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Globe,
  CheckCircle2,
  Clock,
  HeartHandshake,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, showToast }) => {
  const RECIPIENT_EMAIL = 'connectingheartsinitiative1@gmail.com';

  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
    agreePrivacy: false,
  });

  const [errors, setErrors] = useState<{
    firstName?: string;
    email?: string;
    message?: string;
    agreePrivacy?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedMailto, setGeneratedMailto] = useState('');

  const validate = () => {
    const errs: typeof errors = {};
    if (!formState.firstName.trim()) {
      errs.firstName = 'Please provide your first name.';
    }
    if (!formState.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formState.message.trim()) {
      errs.message = 'Please enter your message or question.';
    } else if (formState.message.trim().length < 10) {
      errs.message = 'Your message must be at least 10 characters long.';
    }
    if (!formState.agreePrivacy) {
      errs.agreePrivacy = 'You must agree to the Privacy Policy to proceed.';
    }
    return errs;
  };

  const buildMailtoUrl = () => {
    const fullName = `${formState.firstName.trim()} ${formState.lastName.trim()}`.trim();
    const mailSubject = `[Inquiry] ${formState.subject} - from ${fullName}`;
    const mailBody = `Hello CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE Team,

I am writing to you through the website contact form:

• Sender Name: ${fullName}
• Sender Email: ${formState.email.trim()}
• Phone Number: ${formState.phone.trim() || 'Not provided'}
• Subject Category: ${formState.subject}

--------------------------------------------------
MESSAGE:
${formState.message.trim()}
--------------------------------------------------

Sent via CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE Portal for follow-up and correspondence.`;

    return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please correct the highlighted fields before submitting.', 'info');
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const mailtoUrl = buildMailtoUrl();
    setGeneratedMailto(mailtoUrl);

    // Trigger user's mail client linked directly to connectingheartsinitiative1@gmail.com
    try {
      const mailWindow = window.open(mailtoUrl, '_blank');
      if (!mailWindow) {
        window.location.href = mailtoUrl;
      }
    } catch {
      window.location.href = mailtoUrl;
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      showToast(`Your message has been routed to ${RECIPIENT_EMAIL}`, 'success');
    }, 600);
  };

  const handleReset = () => {
    setFormState({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: 'General Inquiry',
      message: '',
      agreePrivacy: false,
    });
    setGeneratedMailto('');
    setIsSuccess(false);
  };

  return (
    <div className="w-full pt-20">
      {/* =========================================================================
          HERO BANNER
          Full width H3.png banner with overlay and title
         ========================================================================= */}
      <section id="contact-hero-banner" className="relative h-72 sm:h-96 w-full flex items-center justify-center overflow-hidden">
        <img
          src={BRAND_ASSETS.contactBanner}
          alt="CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE Contact Banner"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-purple-950/60 to-black/50" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5 text-pink-300" />
            <span>Connect & Collaborate</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-purple-100 font-light max-w-2xl mx-auto">
            Reach out for partnership inquiries, volunteer opportunities, beneficiary referrals, or general questions.
          </p>
        </div>
      </section>

      {/* =========================================================================
          CONTACT FORM & INFO SECTION
         ========================================================================= */}
      <section id="contact-form-section" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fcfaff] via-[#f5ebfc] to-[#f9f2fe] relative overflow-hidden">
        <div className="absolute top-20 -left-20 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 -right-20 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start z-10">
          {/* Left Column: Interactive Contact Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white/95 backdrop-blur-sm border-2 border-purple-100/90 shadow-2xl shadow-purple-900/10 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500" />
            <div className="mb-6 space-y-2">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                Send Us a Message
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed font-light">
                Fill out the form below. We respond to all correspondence promptly.
              </p>
            </div>

            {isSuccess ? (
              <div
                id="contact-success-state"
                className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-emerald-50 via-purple-50/40 to-pink-50/30 border-2 border-emerald-200 text-emerald-950 space-y-5 text-center animate-fadeIn shadow-lg"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center mx-auto text-emerald-700 shadow-md">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-slate-900">
                    Message Prepared & Routed!
                  </h3>
                  <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-purple-950">{formState.firstName}</strong>. Your message regarding <em>"{formState.subject}"</em> is linked to our official correspondence mailbox:
                  </p>
                  <div className="inline-block p-3 rounded-2xl bg-white border border-emerald-200 shadow-sm">
                    <span className="text-xs text-slate-500 block uppercase font-bold tracking-wider">Recipient Address</span>
                    <span className="font-mono font-bold text-sm sm:text-base text-purple-950 select-all">
                      {RECIPIENT_EMAIL}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  {generatedMailto && (
                    <a
                      href={generatedMailto}
                      className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:to-pink-500 transition-all shadow-md flex items-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                    </a>
                  )}
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-purple-900 bg-purple-100 hover:bg-purple-200 transition-colors cursor-pointer border border-purple-200"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form id="main-contact-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* First & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-first-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      First Name <span className="text-pink-600">*</span>
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      placeholder="e.g. Abimbola"
                      value={formState.firstName}
                      onChange={(e) => setFormState({ ...formState, firstName: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all ${
                        errors.firstName ? 'border-pink-500 ring-1 ring-pink-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs text-pink-600">{errors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-last-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Last Name
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      placeholder="e.g. Okutinyang"
                      value={formState.lastName}
                      onChange={(e) => setFormState({ ...formState, lastName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-pink-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="e.g. contact@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all ${
                        errors.email ? 'border-pink-500 ring-1 ring-pink-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-pink-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="e.g. 0802 323 6874"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                    />
                  </div>
                </div>

                {/* Subject Selector */}
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Sponsoring a Lady of Honour (N150,000/mo)">Sponsoring a Lady of Honour (₦150,000/mo)</option>
                    <option value="Equipment / Food Stuff Donation">Equipment / Food Stuff Donation</option>
                    <option value="Partnership & Outreach">Partnership & School Outreach</option>
                    <option value="Volunteer / Mentorship">Volunteer / Mentorship</option>
                    <option value="Media & Press">Media & Press</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Message <span className="text-pink-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="How can we collaborate or assist you?"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all resize-none ${
                      errors.message ? 'border-pink-500 ring-1 ring-pink-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-pink-600">{errors.message}</p>
                  )}
                </div>

                {/* Privacy agreement checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      id="contact-agree-privacy"
                      type="checkbox"
                      checked={formState.agreePrivacy}
                      onChange={(e) => setFormState({ ...formState, agreePrivacy: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-xs text-slate-600 leading-snug">
                      I agree to the{' '}
                      <a
                        href="privacy.html"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('privacy');
                        }}
                        className="text-purple-700 font-semibold underline hover:text-purple-900"
                      >
                        Privacy Policy
                      </a>{' '}
                      and consent to CONNECTING HEARTS OF WOMEN FOR POSITIVE CHANGE INITIATIVE processing my information to respond to this message.
                    </span>
                  </label>
                  {errors.agreePrivacy && (
                    <p className="mt-1 text-xs text-pink-600">{errors.agreePrivacy}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-xl font-bold text-white text-base bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 shadow-xl shadow-purple-900/20 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Transmitting Message...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Physical & Telephony Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Headquarters / Centre Info Card */}
            <div className="p-8 rounded-3xl bg-white border-2 border-purple-200/90 shadow-xl shadow-purple-900/5 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500" />
              <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight border-b border-slate-100 pb-3">
                Official Headquarters
              </h3>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{CONTACT_INFO.centreName}</h4>
                    <p className="text-slate-600 mt-0.5 font-light">{CONTACT_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Telephone Inquiries</h4>
                    <div className="space-y-1 mt-1 font-mono text-xs sm:text-sm">
                      {CONTACT_INFO.phones.map((phone, idx) => (
                        <div key={idx}>
                          <a href={`tel:${phone}`} className="text-slate-800 hover:text-purple-700 underline block font-semibold">
                            {phone} {idx === 0 && <span className="text-[10px] text-purple-600 font-sans font-medium">(Direct / Admin)</span>}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900">Email Addresses</h4>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-purple-700 block">Direct Correspondence & Follow-ups</span>
                      <a href={`mailto:${RECIPIENT_EMAIL}`} className="text-purple-900 font-bold hover:underline text-xs sm:text-sm block">
                        {RECIPIENT_EMAIL}
                      </a>
                    </div>
                    <div className="pt-0.5">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">General Information</span>
                      <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-700 hover:text-purple-900 hover:underline text-xs block">
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Official Website</h4>
                    <p className="text-slate-600 mt-0.5 font-light">{CONTACT_INFO.website}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visit & Consultation Card */}
            <div className="p-6 rounded-3xl bg-white border-2 border-purple-200/90 shadow-lg space-y-3 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 to-pink-500" />
              <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Centre Operating Hours</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                Monday – Friday: 9:00 AM – 5:00 PM (WAT)<br />
                Saturday & Sunday: Scheduled Counseling & Community Programs
              </p>
              <div className="pt-2 border-t border-purple-100 flex items-center gap-2 text-xs text-purple-800 font-semibold">
                <HeartHandshake className="w-3.5 h-3.5 text-pink-600" />
                <span>Appointments recommended for personal consultations.</span>
              </div>
            </div>

            {/* CAC Registration Verification Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-50 via-white to-pink-50/40 border-2 border-purple-200/90 shadow-md space-y-3 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-600 to-indigo-600" />
              <div className="flex items-center gap-2 text-purple-950 font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-purple-700" />
                <span>Corporate Affairs Commission (CAC) Details</span>
              </div>
              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between items-center py-1 border-b border-purple-100">
                  <span className="text-slate-500">CAC Registration Date:</span>
                  <span className="font-semibold text-slate-900">{REGISTRATION_INFO.cacRegistrationDate}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-purple-100">
                  <span className="text-slate-500">Registration Number:</span>
                  <span className="font-mono font-bold text-purple-900 bg-purple-100/70 px-2 py-0.5 rounded border border-purple-200">
                    {REGISTRATION_INFO.registrationNumber}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 pt-1 leading-relaxed">
                  Registered as an Incorporated Trustees Non-Governmental Organization in the Federal Republic of Nigeria.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
