import Image from 'next/image';
import { COMPANY_INFO } from '@/lib/machines';

const GALLERY_ITEMS = [
  {
    src: '/assets/aistudio/compny2_bee7a05b.JPG',
    alt: 'Heavy steel frame fabrication at Raj Engineering Pipaliya workshop',
    title: 'Heavy-Duty Frame Fabrication',
    caption: 'Thick-plate welded structural frames engineered for high radial rolling forces.',
    span: 'lg:col-span-7',
  },
  {
    src: '/assets/aistudio/watermark-removed-WhatsApp_Image_2026-10-05_at_4.49.17_PM_90e28fcb.jpg',
    alt: 'Heavy industrial helical gearbox assembly',
    title: 'High-Torque Gearbox Drive',
    caption: 'Precision machined reduction gearboxes built for continuous forging torque.',
    span: 'lg:col-span-5',
  },
  {
    src: '/assets/aistudio/watermark-removed-WhatsApp_Image_2026-10-05_at_4.49.14_PM_f444fb63.jpg',
    alt: 'Front view showing hydraulic cylinders and pressurized piping',
    title: 'Hydraulic & Electrical Control',
    caption: 'Synchronized hydraulic clamping cylinders and rigid guide roll carriages.',
    span: 'lg:col-span-5',
  },
  {
    src: '/assets/aistudio/watermark-removed-WhatsApp_Image_2026-10-05_at_6.35.10_PM_89408360.jpg',
    alt: 'Dual Raj Engineering horizontal ring rolling machines inside modern assembly bay',
    title: 'Pipaliya, Rajkot Assembly Bay',
    caption: 'Full load testing and dimensional inspection prior to dispatch across India.',
    span: 'lg:col-span-7',
  },
];

export default function ApplicationsWorkshop() {
  return (
    <section
      id="applications"
      className="border-b border-slate-800/80 bg-[#080d18] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Applications & Industries Served */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-wider text-[#00d4aa] uppercase">
              Applications &amp; Manufacturing Proof
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Built for Forged Heavy Rings, Flanges &amp; Bushes
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Every Raj Engineering ring rolling mill is fabricated, machined, and assembled
              in-house at our Pipaliya, Rajkot plant to deliver consistent grain flow, tight OD/ID
              tolerances, and long service life in hot forging shops.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0b111e] p-5 lg:col-span-5">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-700 bg-white">
                <Image
                  src="/assets/aistudio/raj_engineering_logo_318df254.jpg"
                  alt="Raj Engineering Rajkot emblem"
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="font-display text-base font-bold text-white">
                  {COMPANY_INFO.name}
                </div>
                <div className="text-xs text-slate-400">{COMPANY_INFO.location}</div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="font-mono text-[11px] font-medium text-[#00d4aa] uppercase">
                  Product Applications
                </div>
                <ul className="mt-2 space-y-1.5 text-slate-200">
                  {COMPANY_INFO.applications.map((app) => (
                    <li key={app}>{app}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-mono text-[11px] font-medium text-[#00d4aa] uppercase">
                  Industries Served
                </div>
                <ul className="mt-2 space-y-1.5 text-slate-200">
                  {COMPANY_INFO.industries.map((ind) => (
                    <li key={ind}>{ind}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Workshop Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.title}
              className={`group relative overflow-hidden rounded-xl border border-slate-800 bg-[#0b111e] ${item.span}`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060b14]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b14]/90 via-[#060b14]/25 to-transparent" />
                <figcaption className="absolute right-5 bottom-4 left-5">
                  <div className="font-display text-base font-semibold text-white">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-300">{item.caption}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
