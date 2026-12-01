import { type FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/services';

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  explanation: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  explanation?: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  phone: '',
  email: '',
  explanation: '',
};

const TARGET_EMAIL = 'admin@shingalcommunitycare.com.au';

export function ReferralSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    referenceCode: string;
    values: FormValues;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = values.phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (e.g. 0484 062 496).';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.explanation.trim()) {
      nextErrors.explanation = 'Please tell us briefly how we can help.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const payload: FormValues = {
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      explanation: values.explanation.trim(),
    };

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        referenceCode?: string;
        error?: string;
      } | null;

      if (response.ok && result?.ok) {
        setSubmittedSummary({
          referenceCode: result.referenceCode || `SCC-${Math.floor(100000 + Math.random() * 900000)}`,
          values: payload,
        });
        setValues(INITIAL_VALUES);
      } else {
        setSubmitError(
          result?.error ||
            `Could not send your enquiry to ${TARGET_EMAIL} right now. Please try again or call ${CONTACT_INFO.phoneDisplay}.`
        );
      }
    } catch {
      setSubmitError(
        `Network error while sending your enquiry to ${TARGET_EMAIL}. Please try again or call ${CONTACT_INFO.phoneDisplay}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="referral" className="py-16 lg:py-24 bg-[#F6F4EE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#8F6320] mb-2">Referrals &amp; Enquiries</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A1508] text-balance">
              Speak directly with our NDIS care team
            </h2>
            <p className="mt-4 text-base text-[#5C4738] leading-relaxed">
              Send an enquiry for yourself, a family member, or a participant you coordinate. We respond within one business day to arrange an introductory chat.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[#DFD8CA] hover:border-[#C69244] transition-colors duration-150"
              >
                <div className="w-10 h-10 rounded-lg bg-[#3D1F0D] text-[#C69244] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#8F6320]">Phone</div>
                  <div className="font-display text-base font-bold text-[#2A1508] tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </div>
                  <div className="text-xs text-[#6E5849]">Direct line for enquiries and urgent support</div>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[#DFD8CA]">
                <div className="w-10 h-10 rounded-lg bg-[#3D1F0D] text-[#C69244] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#8F6320]">Email</div>
                  <a
                    href={`mailto:${CONTACT_INFO.primaryEmail}`}
                    className="block font-display text-sm sm:text-base font-bold text-[#2A1508] hover:text-[#8F6320] truncate"
                  >
                    {CONTACT_INFO.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.secondaryEmail}`}
                    className="block text-sm text-[#5C4738] hover:text-[#2A1508] truncate mt-0.5"
                  >
                    {CONTACT_INFO.secondaryEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[#DFD8CA]">
                <div className="w-10 h-10 rounded-lg bg-[#3D1F0D] text-[#C69244] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#8F6320]">Service Region</div>
                  <div className="font-display text-base font-bold text-[#2A1508]">
                    {CONTACT_INFO.location}
                  </div>
                  <div className="text-xs text-[#6E5849]">In-home &amp; community support across Toowoomba</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Server-Side Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DFD8CA] rounded-2xl p-6 sm:p-8">
              {submittedSummary ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-[#007F7A]">
                    <CheckCircle2 className="w-7 h-7 shrink-0" />
                    <span className="text-sm font-semibold">Enquiry Sent to {TARGET_EMAIL}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#2A1508]">
                    Thank you, {submittedSummary.values.fullName}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#5C4738] leading-relaxed">
                    Your information has been sent directly to{' '}
                    <strong className="text-[#2A1508]">{TARGET_EMAIL}</strong> with reference{' '}
                    <strong className="text-[#2A1508] tabular-nums">{submittedSummary.referenceCode}</strong>. Our care team will contact you within one business day.
                  </p>

                  <div className="mt-6 rounded-xl bg-[#F6F4EE] border border-[#DFD8CA] p-5 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6E5849]">Full Name</span>
                      <span className="font-semibold text-[#2A1508]">{submittedSummary.values.fullName}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6E5849]">Phone Number</span>
                      <span className="font-semibold text-[#2A1508] tabular-nums">{submittedSummary.values.phone}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6E5849]">Email</span>
                      <span className="font-semibold text-[#2A1508]">{submittedSummary.values.email}</span>
                    </div>
                    <div className="pt-2 border-t border-[#DFD8CA]">
                      <div className="text-[#6E5849] mb-1">Details</div>
                      <p className="text-[#2A1508] whitespace-pre-line">{submittedSummary.values.explanation}</p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedSummary(null);
                        setSubmitError(null);
                      }}
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#3D1F0D] rounded-lg hover:bg-[#532B13] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-xl bg-[#FDF2F2] border border-[#F5C2C2] text-sm text-[#9B2C2C]"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-[#2A1508] mb-1.5">
                      Full name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm text-[#2A1508] bg-[#FAF8F4] border border-[#DFD8CA] rounded-lg focus:outline-none focus:border-[#3D1F0D] min-h-[44px]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#2A1508] mb-1.5">
                        Phone number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => {
                          setValues({ ...values, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="04XX XXX XXX"
                        className="w-full px-3.5 py-2.5 text-sm text-[#2A1508] bg-[#FAF8F4] border border-[#DFD8CA] rounded-lg focus:outline-none focus:border-[#3D1F0D] min-h-[44px] tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#2A1508] mb-1.5">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm text-[#2A1508] bg-[#FAF8F4] border border-[#DFD8CA] rounded-lg focus:outline-none focus:border-[#3D1F0D] min-h-[44px]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="explanation" className="block text-sm font-medium text-[#2A1508] mb-1.5">
                      How can we help? *
                    </label>
                    <textarea
                      id="explanation"
                      rows={5}
                      value={values.explanation}
                      onChange={(e) => {
                        setValues({ ...values, explanation: e.target.value });
                        if (errors.explanation) setErrors({ ...errors, explanation: undefined });
                      }}
                      placeholder="Please share the type of NDIS support you are looking for, preferred days, or any questions..."
                      className="w-full px-3.5 py-2.5 text-sm text-[#2A1508] bg-[#FAF8F4] border border-[#DFD8CA] rounded-lg focus:outline-none focus:border-[#3D1F0D]"
                    />
                    {errors.explanation && (
                      <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.explanation}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#6E5849]">
                      Sent directly to {TARGET_EMAIL} in line with NDIS Privacy Principles.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#3D1F0D] rounded-lg hover:bg-[#532B13] disabled:opacity-65 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[46px]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 text-[#C69244] animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#C69244]" />
                          <span>Send Enquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
