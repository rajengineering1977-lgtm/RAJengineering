'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  RING_ROLLING_MACHINES,
  type TransferredSizing,
} from '@/lib/machines';

interface QuoteContactSectionProps {
  selectedModelId: string;
  onModelChange: (modelId: string) => void;
  notes: string;
  onNotesChange: (notes: string) => void;
  transferredSizing: TransferredSizing | null;
  onClearTransferredSizing: () => void;
  submittedRef: string | null;
  onSubmittedRefChange: (ref: string | null) => void;
}

export default function QuoteContactSection({
  selectedModelId,
  onModelChange,
  notes,
  onNotesChange,
  transferredSizing,
  onClearTransferredSizing,
  submittedRef,
  onSubmittedRefChange,
}: QuoteContactSectionProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const selectedModelLabel =
    RING_ROLLING_MACHINES.find((m) => m.id === selectedModelId)?.seriesCode ??
    'Custom Heavy Ring Rolling Machine';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!contactPerson.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please enter your name, phone number, and email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 7) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }

    const refCode = `RE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    onSubmittedRefChange(refCode);
  };

  const buildInquirySummary = () => {
    return [
      `Quotation Request — ${selectedModelLabel}`,
      companyName ? `Company: ${companyName}` : null,
      `Contact: ${contactPerson}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      notes ? `Specifications / Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Quotation Request: ${selectedModelLabel} (${companyName || contactPerson})`
  )}&body=${encodeURIComponent(buildInquirySummary())}`;

  const whatsappHref = `https://wa.me/${COMPANY_INFO.contacts[0].phoneRaw}?text=${encodeURIComponent(
    buildInquirySummary()
  )}`;

  return (
    <section id="quote" className="bg-[#060b14] py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Leadership Contacts & Workshop Map */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#00d4aa] uppercase">
                Direct Manufacturer Contact
              </p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Request a Machine Quotation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Discuss ring sizes, hydraulic/electrical specifications, and custom machine builds
                directly with our engineering directors in Pipaliya, Rajkot.
              </p>

              {/* Leadership Phone Cards */}
              <div className="mt-7 space-y-3">
                {COMPANY_INFO.contacts.map((person) => (
                  <div
                    key={person.phoneRaw}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0b111e] px-5 py-4"
                  >
                    <div>
                      <div className="font-display text-base font-semibold text-white">
                        {person.name}
                      </div>
                      <div className="mt-0.5 font-mono text-sm text-[#00d4aa] tabular-nums">
                        {person.phoneDisplay}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`tel:+${person.phoneRaw}`}
                        aria-label={`Call ${person.name}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060b14] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#00d4aa] hover:text-[#00d4aa] whitespace-nowrap"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      <a
                        href={`https://wa.me/${person.phoneRaw}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${person.name}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060b14] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#00d4aa] hover:text-[#00d4aa] whitespace-nowrap"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Email & Workshop Address */}
              <div className="mt-4 space-y-3 rounded-xl border border-slate-800 bg-[#0b111e] p-5">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3 text-sm text-slate-200 transition-colors hover:text-[#00d4aa]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#00d4aa]" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">{COMPANY_INFO.email}</span>
                </a>

                <div className="flex items-start gap-3 border-t border-slate-800 pt-3 text-sm text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00d4aa]" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-white">Raj Engineering Workshop</div>
                    <div className="mt-0.5 text-xs text-slate-400">{COMPANY_INFO.location}</div>
                    <a
                      href={COMPANY_INFO.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#00d4aa] underline decoration-[#00d4aa]/40 underline-offset-4 hover:text-[#1de4bc]"
                    >
                      <span>Open Location in Google Maps</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive RFQ Form */}
          <div className="rounded-xl border border-slate-800 bg-[#0b111e] p-6 sm:p-8 lg:col-span-7">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="font-display text-lg font-bold text-white">
                Technical Inquiry &amp; Quotation Form
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Select a machine series or attach your calculated ring parameters below.
              </p>
            </div>

            {transferredSizing && (
              <div className="mt-5 flex items-start justify-between gap-3 rounded-lg border border-[#00d4aa]/35 bg-[#07161e] px-4 py-3 text-xs text-slate-200">
                <div>
                  <div className="font-mono font-semibold text-[#00d4aa]">
                    Transferred Sizing Attached
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-300 tabular-nums">
                    OD {transferredSizing.outerDiameterMm} mm × ID{' '}
                    {transferredSizing.innerDiameterMm} mm × Width{' '}
                    {transferredSizing.rollingWidthMm} mm · Est.{' '}
                    {transferredSizing.finishedWeightKg} kg
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClearTransferredSizing}
                  aria-label="Clear transferred sizing"
                  className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {submittedRef ? (
              <div className="mt-6 rounded-xl border border-[#00d4aa]/40 bg-[#07161e] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#00d4aa]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#00d4aa]">
                      INQUIRY PREPARED · REF {submittedRef}
                    </div>
                    <h4 className="mt-1 font-display text-lg font-bold text-white">
                      Quotation Details Ready for {selectedModelLabel}
                    </h4>
                    <p className="mt-2 text-sm text-slate-300">
                      Send your prepared inquiry directly to our engineering desk via WhatsApp or
                      email for immediate quotation and delivery lead time.
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#00d4aa] px-4 py-2.5 text-xs font-semibold text-[#061018] hover:bg-[#1de4bc] whitespace-nowrap"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp (Raju Singh)</span>
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0b111e] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#00d4aa] whitespace-nowrap"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onSubmittedRefChange(null)}
                        className="text-xs font-medium text-slate-400 underline underline-offset-4 hover:text-white cursor-pointer"
                      >
                        Edit Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="rfq-model"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Ring Rolling Machine Model
                  </label>
                  <select
                    id="rfq-model"
                    value={selectedModelId}
                    onChange={(e) => onModelChange(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060b14] px-3.5 py-2.5 text-sm text-white focus:border-[#00d4aa] focus:outline-none focus:ring-1 focus:ring-[#00d4aa]"
                  >
                    {RING_ROLLING_MACHINES.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.seriesCode} ({m.ringSizeLabel} · {m.electricMotorHp} HP · Max{' '}
                        {m.weightCapacityKg} kg)
                      </option>
                    ))}
                    <option value="custom">Custom Ring Rolling Machine Configuration</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-contact"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Contact Person *
                    </label>
                    <input
                      id="rfq-contact"
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4aa] focus:outline-none focus:ring-1 focus:ring-[#00d4aa]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-company"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Company / Forging Unit
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Organization name"
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4aa] focus:outline-none focus:ring-1 focus:ring-[#00d4aa]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-phone"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4aa] focus:outline-none focus:ring-1 focus:ring-[#00d4aa]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Business Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4aa] focus:outline-none focus:ring-1 focus:ring-[#00d4aa]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-notes"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Ring Size, Material Grade &amp; Production Requirements
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => onNotesChange(e.target.value)}
                    placeholder="Specify ring OD/ID range, plane or profile ring shape, forging weight, or custom tooling requirements..."
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4aa] focus:outline-none focus:ring-1 focus:ring-[#00d4aa]"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#00d4aa] px-5 py-3 text-sm font-semibold text-[#061018] transition-colors duration-150 hover:bg-[#1de4bc] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Machine Quotation Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
