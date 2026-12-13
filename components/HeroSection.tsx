'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/machines';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const HERO_VIEWS = [
  {
    id: 'workshop',
    label: 'Factory Floor',
    src: '/assets/aistudio/compny_f9a0ae97.JPG',
    alt: 'Raj Engineering Horizontal Ring Rolling Machine installed on factory floor with forged rings',
    caption: 'Heavy-Duty Horizontal Ring Rolling Mill · Pipaliya, Rajkot Facility',
  },
  {
    id: 'studio',
    label: 'Machine Profile',
    src: '/assets/aistudio/machine_895d72ba.JPG',
    alt: 'Raj Engineering Ring Rolling Machine three-quarter studio elevation',
    caption: 'Stress-Relieved Heavy Plate Frame · Integrated Hydraulic & Gearbox Drive',
  },
  {
    id: 'diehead',
    label: 'Rolling Head',
    src: '/assets/aistudio/watermark-removed-WhatsApp_Image_2026-10-05_at_4.49.16_PM_cf8fd16c.jpg',
    alt: 'Close view of Raj Engineering ring rolling main die assembly and guide rolls',
    caption: 'Precision Plane & Profile Die Head · 250 mm to 2,000 mm Ring Capacity',
  },
];

const HERO_METRICS = [
  {
    value: '250 – 2,000 mm',
    label: 'Outer Diameter Range',
    detail: 'Four standard models for plane & profile rings',
  },
  {
    value: '85 – 200 HP',
    label: 'Main Electric Drive',
    detail: 'Paired with 10 – 30 HP hydraulic power pack',
  },
  {
    value: '10,000 – 24,000 kg',
    label: 'Rigid Machine Mass',
    detail: 'Engineered for high radial forging loads',
  },
  {
    value: 'Up to 1,000 kg',
    label: 'Forged Ring Weight',
    detail: 'Flanges, bearings, bushes & heavy rings',
  },
];

export default function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [activeView, setActiveView] = useState(HERO_VIEWS[0]);

  return (
    <section className="relative border-b border-slate-800/80 bg-[#060b14]">
      <div className="mx-auto max-w-[1240px] px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Proposition & Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#00d4aa]">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Pipaliya, Rajkot, Gujarat, India</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-300">Engineering Excellence, Reliable Solutions</span>
              </div>

              <h1
                className="mt-5 font-display font-bold tracking-tight text-white"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.6rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                Horizontal Ring Rolling Machines for Seamless Forged Rings
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
                Built by <span className="font-semibold text-white">Raj Engineering</span> for
                high-accuracy plane and profile rings. Engineered for demanding production in
                forging, power generation, oil &amp; gas, bearings, and heavy engineering.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
                <span>Forged Heavy Rings</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Industrial Flanges</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Precision Bushes</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 rounded-lg bg-[#00d4aa] px-6 py-3 text-sm font-semibold text-[#061018] transition-colors duration-150 hover:bg-[#1de4bc] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Request Machine Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#sizing-tool"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 underline decoration-slate-600 underline-offset-4 transition-colors duration-150 hover:text-[#00d4aa] hover:decoration-[#00d4aa] whitespace-nowrap shrink-0"
              >
                Calculate Ring Sizing &amp; Capacity
              </a>
            </div>
          </motion.div>

          {/* Right Column: Machine Photography Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0d1524] p-3 lg:col-span-6"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#080e1a] lg:h-full lg:min-h-[340px]">
              <Image
                src={activeView.src}
                alt={activeView.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060b14]/90 via-[#060b14]/15 to-transparent" />

              <div className="absolute right-4 bottom-4 left-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <p className="text-xs font-medium text-slate-200 sm:text-sm">
                  {activeView.caption}
                </p>

                <div className="flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#060b14]/85 p-1 backdrop-blur-sm shrink-0">
                  {HERO_VIEWS.map((view) => {
                    const isActive = view.id === activeView.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setActiveView(view)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#00d4aa] text-[#061018]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="bg-[#0b111e] px-5 py-4">
              <div className="font-mono text-lg font-semibold text-white tabular-nums sm:text-xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#00d4aa]">{item.label}</div>
              <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            Direct Sales &amp; Engineering Desk: {COMPANY_INFO.contacts[0].name} ({COMPANY_INFO.contacts[0].phoneDisplay}) · {COMPANY_INFO.contacts[1].name} ({COMPANY_INFO.contacts[1].phoneDisplay})
          </span>
          <a
            href={COMPANY_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 underline decoration-slate-700 underline-offset-4 hover:text-[#00d4aa]"
          >
            View Pipaliya, Rajkot Workshop on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
