import FooterMiniMap from '@/components/FooterMiniMap';
import { COMPANY_INFO } from '@/lib/machines';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050911] py-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Column 1: Brand Summary */}
          <div className="md:col-span-3">
            <div className="font-display text-lg font-bold text-white">
              {COMPANY_INFO.name}
            </div>
            <p className="mt-1 text-xs text-[#00d4aa]">
              Engineering Excellence, Reliable Solutions.
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              Horizontal Ring Rolling Machines built for seamless forged rings, flanges, and
              bushes.
            </p>
          </div>

          {/* Column 2: Navigation & Contact Desk */}
          <div className="grid grid-cols-2 gap-6 text-xs text-slate-300 md:col-span-5">
            <div>
              <div className="font-semibold text-white">Navigation</div>
              <ul className="mt-2.5 space-y-2 text-slate-400">
                <li>
                  <a href="#machines" className="transition-colors hover:text-white">
                    Ring Rolling Machines
                  </a>
                </li>
                <li>
                  <a href="#specifications" className="transition-colors hover:text-white">
                    Specifications
                  </a>
                </li>
                <li>
                  <a href="#sizing-tool" className="transition-colors hover:text-white">
                    Sizing Estimator
                  </a>
                </li>
                <li>
                  <a href="#quote" className="transition-colors hover:text-white">
                    Request Quote
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-semibold text-white">Contact Desk</div>
              <ul className="mt-2.5 space-y-2 font-mono text-[11px] text-slate-400">
                <li>
                  <a href="tel:+917069413104" className="transition-colors hover:text-[#00d4aa]">
                    Raju Singh: +91 70694 13104
                  </a>
                </li>
                <li>
                  <a href="tel:+916354845788" className="transition-colors hover:text-[#00d4aa]">
                    Ranjeet Singh: +91 63548 45788
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="break-all transition-colors hover:text-[#00d4aa]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#00d4aa]"
                  >
                    Google Maps Location
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Interactive Mini Map */}
          <div className="md:col-span-4">
            <FooterMiniMap />
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Raj Engineering, Rajkot. All rights reserved.</span>
          <span>Pipaliya, Rajkot, Gujarat, India</span>
        </div>
      </div>
    </footer>
  );
}
