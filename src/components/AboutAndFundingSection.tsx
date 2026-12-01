import { useState } from 'react';
import { Check, Copy, Mail, Phone, ShieldCheck } from 'lucide-react';
import {
  CONTACT_INFO,
  ONBOARDING_STEPS,
} from '../data/services';

const CARD_IMAGE_SRC = '/assets/aistudio/Gemini_Generated_Image_hr8qkuhr8qkuhr8q_148ee499.jpg';

const SAFEGUARD_COMMITMENTS = [
  'Respect for your privacy, cultural background, and personal choices',
  'Qualified support workers with NDIS Worker Screening and Blue Cards',
  'Clear service agreements billed strictly at NDIS Price Guide rates',
  'Consistent worker matching so you build trust with familiar faces',
];

export function AboutAndFundingSection() {
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyContact = async () => {
    const summary = `${CONTACT_INFO.businessName}\nPhone: ${CONTACT_INFO.phoneDisplay}\nEmail: ${CONTACT_INFO.primaryEmail}\nAlt Email: ${CONTACT_INFO.secondaryEmail}\nWebsite: ${CONTACT_INFO.websiteDisplay}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* How It Works & NDIS Funding Clarity */}
      <section id="how-it-works" className="py-16 lg:py-24 bg-[#F6F4EE] border-b border-[#DFD8CA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#8F6320] mb-2">Getting Started</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A1508] text-balance">
              Simple, straightforward onboarding in three steps
            </h2>
            <p className="mt-3 text-base text-[#5C4738] leading-relaxed">
              Starting or switching NDIS providers should not feel complicated. We keep paperwork clear and move at the pace that suits you and your family.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#DFD8CA] rounded-2xl p-6 sm:p-8"
              >
                <div className="font-display text-2xl font-bold text-[#8F6320] tabular-nums">
                  {item.step}
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#2A1508]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#5C4738] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Shingal Community Care + Official Card Reference */}
      <section id="about" className="py-16 lg:py-24 bg-white border-b border-[#DFD8CA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* About Narrative & Safeguards */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#8F6320] mb-2">About Shingal Community Care</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2A1508] text-balance">
                Care, respect, and dignity at the heart of every visit
              </h2>
              <p className="mt-4 text-base text-[#5C4738] leading-relaxed">
                Serving Toowoomba &amp; Near by area, QLD 4350, Shingal Community Care was founded to offer disability support that feels personal, dependable, and culturally understanding.
              </p>
              <p className="mt-3 text-base text-[#5C4738] leading-relaxed">
                We listen closely to participants, families, and Support Coordinators so every support worker entering your home respects your routine, dignity, and independence.
              </p>

              <ul className="mt-6 space-y-3">
                {SAFEGUARD_COMMITMENTS.map((commitment) => (
                  <li key={commitment} className="flex items-start gap-3 text-sm sm:text-base text-[#3D1F0D]">
                    <ShieldCheck className="w-5 h-5 text-[#8F6320] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{commitment}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official Business Card Showcase */}
            <div className="lg:col-span-6">
              <div className="bg-[#F6F4EE] border border-[#DFD8CA] rounded-2xl p-5 sm:p-7">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <div className="font-display text-base font-bold text-[#2A1508]">
                      Official Contact Card
                    </div>
                    <div className="text-xs text-[#6E5849]">
                      Save or share our direct NDIS care team details
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyContact}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#3D1F0D] bg-white border border-[#DFD8CA] rounded-lg hover:border-[#C69244] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#007F7A]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#8F6320]" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>

                {!imageError ? (
                  <div className="overflow-hidden rounded-xl border border-[#DFD8CA] bg-white">
                    <img
                      src={CARD_IMAGE_SRC}
                      alt="Shingal Community Care official business card showing phone 0484062496, admin@shingalcommunitycare.com.au, shingalcare@gmail.com, and NDIS Registered Provider seal"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-auto block object-cover"
                    />
                  </div>
                ) : (
                  <div className="rounded-xl bg-[#3D1F0D] text-[#F6F4EE] p-8 border border-[#2A1508]">
                    <div className="font-display text-xl font-bold text-[#C69244]">
                      {CONTACT_INFO.businessName}
                    </div>
                    <p className="mt-1 text-sm text-[#DFD8CA]">{CONTACT_INFO.motto}</p>
                    <div className="mt-5 space-y-2 text-sm">
                      <div>Phone: {CONTACT_INFO.phoneDisplay}</div>
                      <div>Email: {CONTACT_INFO.primaryEmail}</div>
                      <div>Alt: {CONTACT_INFO.secondaryEmail}</div>
                    </div>
                  </div>
                )}

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#DFD8CA] hover:border-[#C69244] text-sm font-medium text-[#2A1508] transition-colors duration-150 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#8F6320] shrink-0" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.primaryEmail}`}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#DFD8CA] hover:border-[#C69244] text-sm font-medium text-[#2A1508] transition-colors duration-150 truncate"
                  >
                    <Mail className="w-4 h-4 text-[#8F6320] shrink-0" />
                    <span className="truncate">{CONTACT_INFO.primaryEmail}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
