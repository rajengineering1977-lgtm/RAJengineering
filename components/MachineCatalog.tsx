'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, FileText } from 'lucide-react';
import {
  KEY_FEATURES,
  RING_ROLLING_MACHINES,
  type RingRollingMachine,
} from '@/lib/machines';

interface MachineCatalogProps {
  onSelectModelForQuote: (modelId: string) => void;
}

export default function MachineCatalog({ onSelectModelForQuote }: MachineCatalogProps) {
  const [selectedId, setSelectedId] = useState<string>(RING_ROLLING_MACHINES[2].id);
  const activeMachine: RingRollingMachine =
    RING_ROLLING_MACHINES.find((m) => m.id === selectedId) ?? RING_ROLLING_MACHINES[0];

  return (
    <section id="machines" className="border-b border-slate-800/80 bg-[#080d18] py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#00d4aa] uppercase">
              Product Range · Horizontal Ring Rolling
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Plane &amp; Profile Ring Rolling Machines
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Configured for horizontal ring rolling across four heavy-duty capacities from 250 mm
              to 2,000 mm ring outer diameter, with customized tooling for your forged ring profile.
            </p>
          </div>

          {/* Interactive Model Selector Segmented Control */}
          <div
            role="tablist"
            aria-label="Select Ring Rolling Machine Model"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0b111e] p-1 self-start"
          >
            {RING_ROLLING_MACHINES.map((machine) => {
              const isSelected = machine.id === activeMachine.id;
              return (
                <button
                  key={machine.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(machine.id)}
                  className={`rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#00d4aa] text-[#061018] font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  Model {machine.model}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Model Deep Dive Card */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 rounded-xl border border-slate-800 bg-[#0d1524] p-5 sm:p-7 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-800 bg-[#070b13] lg:col-span-5 lg:aspect-auto lg:min-h-[360px]">
            <Image
              src={activeMachine.image}
              alt={activeMachine.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060b14]/85 via-transparent to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs font-semibold text-[#00d4aa]">
                  {activeMachine.seriesCode}
                </div>
                <div className="text-sm font-semibold text-white">
                  Ring Size {activeMachine.ringSizeLabel}
                </div>
              </div>
              {activeMachine.pdfUrl && (
                <a
                  href={activeMachine.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#060b14]/90 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#00d4aa] hover:text-[#00d4aa] whitespace-nowrap shrink-0"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Spec PDF</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Model {activeMachine.model} Horizontal Ring Rolling Machine
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {activeMachine.rollingType} · Ideal for {activeMachine.idealApplications}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                <div>
                  <div className="text-xs text-slate-400">Capacity (Min – Max)</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
                    {activeMachine.minCapacityMm} – {activeMachine.maxCapacityMm} mm
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Weight Capacity</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
                    {activeMachine.weightCapacityKg.toLocaleString()} kg
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Machine Weight</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
                    {activeMachine.machineWeightKg.toLocaleString()} kg
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Electric Motor</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-[#00d4aa] tabular-nums">
                    {activeMachine.electricMotorHp} HP
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Hydraulic Motor</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
                    {activeMachine.hydraulicMotorHp} HP
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Cooling Motor</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
                    {activeMachine.coolingMotorHp} HP
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Sliding Capacity</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
                    {activeMachine.slidingCapacityMm} mm
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Rolling Width</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
                    {activeMachine.rollingWidthMm} mm
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Footprint (L × W × H)</div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                    {activeMachine.machineLengthMm} × {activeMachine.machineWidthMm} ×{' '}
                    {activeMachine.machineHeightMm} mm
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
              <div className="text-xs text-slate-400">
                Hydraulic Jack Capacity:{' '}
                <span className="font-mono font-medium text-slate-200 tabular-nums">
                  {activeMachine.hydraulicJackTon} Ton
                </span>{' '}
                · Gearbox:{' '}
                <span className="font-mono font-medium text-slate-200 tabular-nums">
                  {activeMachine.gearBoxCapacityKg.toLocaleString()} kg
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectModelForQuote(activeMachine.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#00d4aa] px-4 py-2 text-xs font-semibold text-[#061018] transition-colors duration-150 hover:bg-[#1de4bc] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Quote Model {activeMachine.model}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 7 Engineering Key Features (Clean Editorial Numbering) */}
        <div className="mt-12">
          <h3 className="font-display text-lg font-semibold text-white">
            Core Engineering Capabilities
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_FEATURES.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-lg border border-slate-800/90 bg-[#0b111e] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-[#00d4aa] tabular-nums">
                    0{index + 1}.
                  </span>
                  <Check className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                </div>
                <h4 className="mt-2 font-display text-sm font-semibold text-white">
                  {feature.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{feature.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
