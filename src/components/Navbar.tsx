import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateReferral: () => void;
}

const LOGO_SRC =
  '/assets/aistudio/Gemini_Generated_Image_hr8qkuhr8qkuhr8q-removebg-preview_-_Edited_0f755a83.png';

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#referral' },
];

export function Navbar({ onNavigateReferral }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleMobileLink = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onNavigateReferral();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F4EE]/95 backdrop-blur-sm border-b border-[#DFD8CA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Uploaded Shingal Community Care Logo */}
        <a
          href="#top"
          className="inline-flex items-center shrink-0 focus-visible:rounded-md"
          aria-label="Shingal Community Care home"
        >
          {!logoError ? (
            <img
              src={LOGO_SRC}
              alt="Shingal Community Care"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-11 sm:h-13 w-auto object-contain block"
            />
          ) : (
            <span className="font-display text-lg font-bold tracking-tight text-[#3D1F0D] whitespace-nowrap">
              Shingal Community Care
            </span>
          )}
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C4738]" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#2A1508] hover:underline underline-offset-4 decoration-[#C69244] decoration-2 transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#3D1F0D] rounded-lg hover:bg-[#532B13] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Make a Referral
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#3D1F0D] hover:bg-[#EDE9DF] transition-colors duration-150 cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFD8CA] bg-[#F6F4EE] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileLink}
                className="px-3 py-3 text-base font-medium text-[#3D1F0D] rounded-lg hover:bg-[#EDE9DF] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-2 w-full px-5 py-3 text-base font-semibold text-white bg-[#3D1F0D] rounded-lg hover:bg-[#532B13] transition-colors duration-150 cursor-pointer"
            >
              Make a Referral
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
