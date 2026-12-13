'use client';

import { useState } from 'react';
import { ArrowRight, Check, Copy, FileDown } from 'lucide-react';
import { RING_ROLLING_MACHINES } from '@/lib/machines';

interface SpecsMatrixProps {
  onSelectModelForQuote: (modelId: string) => void;
}

const SPEC_ROWS = [
  {
    label: 'Minimum Capacity',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.minCapacityMm} mm`,
  },
  {
    label: 'Maximum Capacity',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.maxCapacityMm.toLocaleString()} mm`,
  },
  {
    label: 'Machine Weight',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.machineWeightKg.toLocaleString()} kg`,
  },
  {
    label: 'Weight Capacity',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.weightCapacityKg.toLocaleString()} kg`,
  },
  {
    label: 'Electric Motor',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.electricMotorHp} HP`,
  },
  {
    label: 'Hydraulic Motor',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.hydraulicMotorHp} HP`,
  },
  {
    label: 'Sliding Capacity',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.slidingCapacityMm} mm`,
  },
  {
    label: 'Machine Height',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.machineHeightMm.toLocaleString()} mm`,
  },
  {
    label: 'Machine Width',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.machineWidthMm.toLocaleString()} mm`,
  },
  {
    label: 'Machine Length',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.machineLengthMm.toLocaleString()} mm`,
  },
  {
    label: 'Rolling Width',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.rollingWidthMm} mm`,
  },
  {
    label: 'Cooling Motor',
    getValue: (m: (typeof RING_ROLLING_MACHINES)[number]) => `${m.coolingMotorHp} HP`,
  },
];

export default function SpecsMatrix({ onSelectModelForQuote }: SpecsMatrixProps) {
  const [viewMode, setViewMode] = useState<'overview' | 'full'>('overview');
  const [copied, setCopied] = useState(false);

  const handleCopySpecs = async () => {
    const header =
      'Specification\t250-500\t500-1000\t1000-1500\t1500-2000\n';
    const lines = SPEC_ROWS.map(
      (row) =>
        `${row.label}\t${RING_ROLLING_MACHINES.map((m) => row.getValue(m)).join('\t')}`
    ).join('\n');

    try {
      await navigator.clipboard.writeText(header + lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="specifications"
      className="border-b border-slate-800/80 bg-[#060b14] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Standard Ring Rolling Series Specifications
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Compare standard production models. Custom machine designs according to ring size and
              weight are engineered upon request at our Pipaliya, Rajkot manufacturing facility.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start">
            <div className="inline-flex items-center rounded-lg border border-slate-800 bg-[#0b111e] p-1">
              <button
                type="button"
                onClick={() => setViewMode('overview')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'overview'
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Series Overview
              </button>
              <button
                type="button"
                onClick={() => setViewMode('full')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'full'
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Full 12-Point Matrix
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopySpecs}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0d1524] px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-[#00d4aa] hover:text-[#00d4aa] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#00d4aa]" aria-hidden="true" />
                  <span>Copied Specs</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Specs Data</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Specification Table Container */}
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-800 bg-[#0b111e]">
          {viewMode === 'overview' ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-800 bg-[#0f172a] font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                    <th className="px-5 py-4 font-medium">Model</th>
                    <th className="px-4 py-4 font-medium">Rolling Type</th>
                    <th className="px-4 py-4 font-medium">Capacity Range</th>
                    <th className="px-4 py-4 font-medium">Rolling Width</th>
                    <th className="px-4 py-4 font-medium">Weight Cap.</th>
                    <th className="px-4 py-4 font-medium">Main Motor</th>
                    <th className="px-4 py-4 font-medium">Hyd. Motor</th>
                    <th className="px-4 py-4 font-medium">Machine Wt.</th>
                    <th className="px-4 py-4 font-medium">Ideal Applications</th>
                    <th className="px-5 py-4 text-right font-medium">Inquiry</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-sm">
                  {RING_ROLLING_MACHINES.map((machine) => (
                    <tr
                      key={machine.id}
                      className="transition-colors hover:bg-slate-900/60"
                    >
                      <td className="px-5 py-4 font-mono font-semibold text-white whitespace-nowrap">
                        {machine.model}
                      </td>
                      <td className="px-4 py-4 text-slate-300 whitespace-nowrap">
                        Horizontal
                      </td>
                      <td className="px-4 py-4 font-mono text-[#00d4aa] tabular-nums whitespace-nowrap">
                        {machine.minCapacityMm} – {machine.maxCapacityMm} mm
                      </td>
                      <td className="px-4 py-4 font-mono text-slate-200 tabular-nums whitespace-nowrap">
                        {machine.rollingWidthMm} mm
                      </td>
                      <td className="px-4 py-4 font-mono text-slate-200 tabular-nums whitespace-nowrap">
                        {machine.weightCapacityKg.toLocaleString()} kg
                      </td>
                      <td className="px-4 py-4 font-mono text-slate-200 tabular-nums whitespace-nowrap">
                        {machine.electricMotorHp} HP
                      </td>
                      <td className="px-4 py-4 font-mono text-slate-200 tabular-nums whitespace-nowrap">
                        {machine.hydraulicMotorHp} HP
                      </td>
                      <td className="px-4 py-4 font-mono text-slate-300 tabular-nums whitespace-nowrap">
                        {machine.machineWeightKg.toLocaleString()} kg
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-300">
                        {machine.idealApplications}
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectModelForQuote(machine.id)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#00d4aa] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#061018] transition-colors hover:bg-[#1de4bc] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>QUOTE</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-800 bg-[#0f172a] font-mono text-xs tracking-wider text-slate-300 uppercase">
                    <th className="px-5 py-4 font-semibold text-slate-400">Model Number</th>
                    {RING_ROLLING_MACHINES.map((m) => (
                      <th key={m.id} className="px-5 py-4 font-semibold text-[#00d4aa] tabular-nums">
                        {m.model}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-sm">
                  {SPEC_ROWS.map((row) => (
                    <tr key={row.label} className="transition-colors hover:bg-slate-900/60">
                      <td className="px-5 py-3.5 font-medium text-slate-200">{row.label}</td>
                      {RING_ROLLING_MACHINES.map((m) => (
                        <td
                          key={`${row.label}-${m.id}`}
                          className="px-5 py-3.5 font-mono text-slate-100 tabular-nums"
                        >
                          {row.getValue(m)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="bg-[#0d1524]">
                    <td className="px-5 py-4 text-xs font-medium text-slate-400">
                      Action &amp; Datasheet
                    </td>
                    {RING_ROLLING_MACHINES.map((m) => (
                      <td key={`action-${m.id}`} className="px-5 py-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectModelForQuote(m.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-[#00d4aa] px-3 py-1.5 font-mono text-xs font-semibold text-[#061018] hover:bg-[#1de4bc] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Quote</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                          {m.pdfUrl && (
                            <a
                              href={m.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1.5 font-mono text-xs text-slate-200 hover:border-[#00d4aa] hover:text-[#00d4aa] whitespace-nowrap shrink-0"
                            >
                              <FileDown className="h-3 w-3" aria-hidden="true" />
                              <span>PDF</span>
                            </a>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Footer Strip inside Table Container */}
          <div className="flex flex-col justify-between gap-3 border-t border-slate-800 bg-[#090f1b] px-5 py-3.5 text-xs sm:flex-row sm:items-center">
            <p className="text-slate-400">
              * All specifications can be customized based on ring size, material grade, and
              forging weight requirements.
            </p>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href="/assets/aistudio/RR_1500_8859a223.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-200 underline decoration-slate-700 underline-offset-4 hover:text-[#00d4aa]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download 1000–1500 Spec Sheet (PDF)</span>
              </a>
              <span className="font-mono text-xs font-medium text-[#00d4aa]">
                Tailored Engineering Available
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
