import { useEffect, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/services';
import { BrandMark, NdisRegisteredSeal } from './BrandMark';

const HERO_IMAGE_SRC = '/assets/aistudio/image_d0f36398.png';

interface HeroSectionProps {
  onStartReferral: () => void;
}

const TRUST_METRICS = [
  {
    label: 'Registration',
    value: 'NDIS Registered',
    detail: 'NDIS Quality & Safeguards Commission approved provider',
  },
  {
    label: 'Funding Accepted',
    value: 'All Plan Types',
    detail: 'NDIA-Managed, Plan-Managed, and Self-Managed plans',
  },
  {
    label: 'Service Area',
    value: 'Toowoomba, QLD 4350',
    detail: 'Serving Toowoomba & Near by area, QLD 4350',
  },
  {
    label: 'Direct Contact',
    value: '0484 062 496',
    detail: 'Speak directly with our care team 7 days a week',
  },
];

export function HeroSection({ onStartReferral }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [splashMounted, setSplashMounted] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const [splashFading, setSplashFading] = useState(false);

  useEffect(() => {
    if (!splashMounted) return;

    const fadeTimer = window.setTimeout(() => {
      setSplashFading(true);
    }, 2000);

    const removeTimer = window.setTimeout(() => {
      setSplashMounted(false);
    }, 2350);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [splashMounted]);

  const dismissSplash = () => {
    setSplashFading(true);
    window.setTimeout(() => setSplashMounted(false), 250);
  };

  return (
    <>
      {splashMounted && !heroImgError && (
        <div
          className={`fixed inset-0 z-50 md:hidden bg-[#3D1F0D] transition-opacity duration-300 ${
            splashFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          role="dialog"
          aria-label="Shingal Community Care welcome image"
          onClick={dismissSplash}
        >
          <img
            src={HERO_IMAGE_SRC}
            alt="Support worker walking alongside an NDIS participant in a wheelchair by a sunlit waterfront promenade"
            referrerPolicy="no-referrer"
            onError={() => {
              setHeroImgError(true);
              setSplashMounted(false);
            }}
            className="w-full h-full object-cover object-[center_72%]"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#2A1508]/95 via-[#2A1508]/55 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 pb-10 text-[#F6F4EE]">
            <div className="font-display text-xl font-bold tracking-wide text-[#C69244] uppercase">
              Shingal Community Care
            </div>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#E9B96D]">
              “{CONTACT_INFO.motto}”
            </p>
            <p className="mt-1.5 text-xs font-medium tracking-wider text-[#F6F4EE]/90 uppercase">
              Care · Respect · Dignity · Community
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismissSplash();
            }}
            className="absolute top-4 right-4 px-3.5 py-2 text-xs font-semibold text-[#F6F4EE] bg-[#2A1508]/75 border border-[#F6F4EE]/25 rounded-lg min-h-[40px]"
          >
            Skip
          </button>
        </div>
      )}

      <section id="top" className="pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#DFD8CA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-[#8F6320] mb-4">
              Registered NDIS Service Provider · Toowoomba &amp; Near by area, QLD 4350
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#2A1508] text-balance max-w-2xl">
              Compassionate NDIS support built around your independence
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#5C4738] leading-relaxed max-w-xl">
              Shingal Community Care provides reliable personal care, community access, transport, and daily living assistance tailored to your NDIS goals, culture, and daily routine.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartReferral}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-[#3D1F0D] rounded-lg hover:bg-[#532B13] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[46px]"
              >
                <span>Request NDIS Support</span>
                <ArrowRight className="w-4 h-4 text-[#C69244]" />
              </button>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-[#3D1F0D] bg-white border border-[#DFD8CA] rounded-lg hover:border-[#C69244] hover:bg-[#FAF8F4] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[46px] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#8F6320]" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DFD8CA] flex flex-wrap items-center gap-6">
              <NdisRegisteredSeal />
              <div className="text-sm text-[#5C4738]">
                <div className="font-semibold text-[#2A1508]">We Support. We Care. We Empower.</div>
                <div>Prompt onboarding for participants and Support Coordinators.</div>
              </div>
            </div>
          </div>

          {/* Right Column: Uploaded Support Photography (tablet & desktop; phones use 2s splash) */}
          <div className="hidden md:flex lg:col-span-5">
            <div className="relative w-full rounded-2xl bg-[#3D1F0D] overflow-hidden border border-[#DFD8CA] min-h-[420px] lg:min-h-[500px]">
              {!heroImgError ? (
                <>
                  <img
                    src={HERO_IMAGE_SRC}
                    alt="Support worker walking alongside an NDIS participant in a wheelchair by a sunlit waterfront promenade"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover object-[center_72%] block lg:absolute lg:inset-0"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#2A1508]/90 via-[#2A1508]/50 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#F6F4EE]">
                    <p className="font-display text-lg sm:text-xl font-semibold text-[#E9B96D]">
                      “{CONTACT_INFO.motto}”
                    </p>
                    <p className="mt-1.5 text-xs font-medium tracking-wider text-[#F6F4EE]/90 uppercase">
                      Care · Respect · Dignity · Community
                    </p>
                  </div>
                </>
              ) : (
                <div className="w-full h-full p-8 sm:p-10 flex flex-col justify-between text-[#F6F4EE]">
                  <div className="flex flex-col items-center text-center pt-6">
                    <BrandMark variant="light" className="w-32 h-20 mb-4" />
                    <div className="font-display text-2xl font-bold tracking-wider text-[#C69244] uppercase">
                      Shingal Community Care
                    </div>
                  </div>
                  <div className="text-center pt-6 border-t border-[#F6F4EE]/15">
                    <p className="text-lg italic text-[#E9B96D]">“{CONTACT_INFO.motto}”</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_METRICS.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-[#DFD8CA] rounded-xl p-5"
            >
              <div className="text-xs font-medium text-[#8F6320]">{item.label}</div>
              <div className="mt-1 font-display text-lg font-bold text-[#2A1508] tabular-nums">
                {item.value}
              </div>
              <p className="mt-1 text-sm text-[#5C4738] leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
        </div>
      </section>
    </>
  );
}
