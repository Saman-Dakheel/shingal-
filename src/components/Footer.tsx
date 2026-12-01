import { CONTACT_INFO } from '../data/services';
import { BrandMark } from './BrandMark';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3D1F0D] text-[#F6F4EE] border-t border-[#C69244]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#F6F4EE]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark variant="light" className="w-12 h-9 shrink-0" />
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-[#C69244]">
                  {CONTACT_INFO.businessName}
                </div>
                <div className="text-xs text-[#DFD8CA]">
                  NDIS Registered Provider · {CONTACT_INFO.location}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#DFD8CA] leading-relaxed max-w-sm">
              {CONTACT_INFO.motto} Delivering respectful, person-centred NDIS services across Toowoomba and surrounding communities.
            </p>
            <div className="mt-4 text-xs font-medium tracking-wider text-[#E9B96D] uppercase">
              Care · Respect · Dignity · Community
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <div className="font-display text-sm font-semibold text-white mb-3">
              Navigation
            </div>
            <ul className="space-y-2 text-sm text-[#DFD8CA]">
              <li>
                <a href="#how-it-works" className="hover:text-[#E9B96D] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E9B96D] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#referral" className="hover:text-[#E9B96D] transition-colors">
                  Make a Referral
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <div className="font-display text-sm font-semibold text-white mb-3">
              Direct Contact
            </div>
            <ul className="space-y-2 text-sm text-[#DFD8CA]">
              <li>
                <a href={CONTACT_INFO.phoneHref} className="hover:text-[#E9B96D] transition-colors tabular-nums">
                  Phone: {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_INFO.primaryEmail}`} className="hover:text-[#E9B96D] transition-colors break-all">
                  {CONTACT_INFO.primaryEmail}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_INFO.secondaryEmail}`} className="hover:text-[#E9B96D] transition-colors break-all">
                  {CONTACT_INFO.secondaryEmail}
                </a>
              </li>
              <li className="text-[#C69244]">{CONTACT_INFO.websiteDisplay}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DFD8CA]/80">
          <p>
            © {currentYear} {CONTACT_INFO.legalName}. All rights reserved.
          </p>
          <p>
            NDIS Registered Provider · We acknowledge the Traditional Custodians of the land on which we work and live.
          </p>
        </div>
      </div>
    </footer>
  );
}
