'use client';

import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, Calculator, Check, RotateCcw } from 'lucide-react';
import {
  MATERIAL_GRADES,
  recommendMachineForRing,
  type TransferredSizing,
} from '@/lib/machines';

interface SizingEstimatorProps {
  onTransferToQuote: (sizing: TransferredSizing) => void;
}

const DEFAULT_OD = 650;
const DEFAULT_ID = 450;
const DEFAULT_WIDTH = 180;
const DEFAULT_MATERIAL = MATERIAL_GRADES[0].id;

export default function SizingEstimator({ onTransferToQuote }: SizingEstimatorProps) {
  const [outerDiameter, setOuterDiameter] = useState<number>(DEFAULT_OD);
  const [innerDiameter, setInnerDiameter] = useState<number>(DEFAULT_ID);
  const [rollingWidth, setRollingWidth] = useState<number>(DEFAULT_WIDTH);
  const [materialId, setMaterialId] = useState<string>(DEFAULT_MATERIAL);

  const maxAllowedId = Math.max(80, outerDiameter - 40);
  const safeInnerDiameter = Math.min(innerDiameter, maxAllowedId);
  const wallThickness = Math.round((outerDiameter - safeInnerDiameter) / 2);

  const selectedMaterial = useMemo(
    () => MATERIAL_GRADES.find((g) => g.id === materialId) ?? MATERIAL_GRADES[0],
    [materialId]
  );

  // Cylindrical ring mass formula: Volume(cm³) = pi * ((OD/2)^2 - (ID/2)^2) * height / 1000
  const { finishedWeightKg, blankMassKg } = useMemo(() => {
    const rOutCm = outerDiameter / 20;
    const rInCm = safeInnerDiameter / 20;
    const heightCm = rollingWidth / 10;
    const volumeCm3 = Math.PI * (rOutCm * rOutCm - rInCm * rInCm) * heightCm;
    const finished = (volumeCm3 * selectedMaterial.densityGcm3) / 1000;
    const blank = finished * 1.1; // +10% piercing & scale allowance
    return {
      finishedWeightKg: Math.max(1, finished),
      blankMassKg: Math.max(1.1, blank),
    };
  }, [outerDiameter, safeInnerDiameter, rollingWidth, selectedMaterial.densityGcm3]);

  const recommendation = useMemo(
    () => recommendMachineForRing(outerDiameter, rollingWidth, blankMassKg),
    [outerDiameter, rollingWidth, blankMassKg]
  );

  const handleOdChange = (newOd: number) => {
    setOuterDiameter(newOd);
    if (innerDiameter > newOd - 40) {
      setInnerDiameter(Math.max(80, newOd - 40));
    }
  };

  const handleReset = () => {
    setOuterDiameter(DEFAULT_OD);
    setInnerDiameter(DEFAULT_ID);
    setRollingWidth(DEFAULT_WIDTH);
    setMaterialId(DEFAULT_MATERIAL);
  };

  const handleTransfer = () => {
    onTransferToQuote({
      outerDiameterMm: outerDiameter,
      innerDiameterMm: safeInnerDiameter,
      rollingWidthMm: rollingWidth,
      wallThicknessMm: wallThickness,
      materialLabel: selectedMaterial.label,
      finishedWeightKg: Number(finishedWeightKg.toFixed(1)),
      blankMassKg: Number(blankMassKg.toFixed(1)),
      recommendedModelId: recommendation.machine.id,
    });
  };

  return (
    <section
      id="sizing-tool"
      className="border-b border-slate-800/80 bg-[#060b14] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium tracking-wider text-[#00d4aa] uppercase">
            Engineering Sizing Tool
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Ring Rolling Sizing &amp; Capacity Estimator
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Specify your target seamless ring dimensions and material grade to instantly estimate
            finished ring weight, blank preform requirements, and recommended Raj Engineering
            machine model.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Panel: Input Target Dimensions */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b111e] p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                  <Calculator className="h-4 w-4 text-[#00d4aa]" aria-hidden="true" />
                  <span>Input Target Dimensions</span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="mt-6 space-y-6">
                {/* Outer Diameter */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="od-slider"
                      className="text-sm font-medium text-slate-200"
                    >
                      Outer Diameter (OD)
                    </label>
                    <span className="font-mono text-sm font-semibold text-[#00d4aa] tabular-nums">
                      {outerDiameter} mm
                    </span>
                  </div>
                  <input
                    id="od-slider"
                    type="range"
                    min={250}
                    max={2000}
                    step={10}
                    value={outerDiameter}
                    onChange={(e) => handleOdChange(Number(e.target.value))}
                    className="engineering-slider mt-3 w-full"
                  />
                  <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500 tabular-nums">
                    <span>250 mm</span>
                    <span>1,125 mm</span>
                    <span>2,000 mm</span>
                  </div>
                </div>

                {/* Inner Diameter */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="id-slider"
                      className="text-sm font-medium text-slate-200"
                    >
                      Inner Diameter (ID)
                    </label>
                    <span className="font-mono text-sm font-semibold text-[#00d4aa] tabular-nums">
                      {safeInnerDiameter} mm
                    </span>
                  </div>
                  <input
                    id="id-slider"
                    type="range"
                    min={80}
                    max={maxAllowedId}
                    step={10}
                    value={safeInnerDiameter}
                    onChange={(e) => setInnerDiameter(Number(e.target.value))}
                    className="engineering-slider mt-3 w-full"
                  />
                  <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500 tabular-nums">
                    <span>80 mm</span>
                    <span>Wall: {wallThickness} mm</span>
                    <span>Max: {maxAllowedId} mm</span>
                  </div>
                </div>

                {/* Rolling Width / Height */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="width-slider"
                      className="text-sm font-medium text-slate-200"
                    >
                      Rolling Width / Axial Face
                    </label>
                    <span className="font-mono text-sm font-semibold text-[#00d4aa] tabular-nums">
                      {rollingWidth} mm
                    </span>
                  </div>
                  <input
                    id="width-slider"
                    type="range"
                    min={40}
                    max={350}
                    step={5}
                    value={rollingWidth}
                    onChange={(e) => setRollingWidth(Number(e.target.value))}
                    className="engineering-slider mt-3 w-full"
                  />
                  <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500 tabular-nums">
                    <span>40 mm</span>
                    <span>200 mm</span>
                    <span>350 mm</span>
                  </div>
                </div>

                {/* Material Grade */}
                <div>
                  <label
                    htmlFor="material-grade"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Material Grade
                  </label>
                  <select
                    id="material-grade"
                    value={materialId}
                    onChange={(e) => setMaterialId(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-[#060b14] px-3.5 py-2.5 text-sm text-white focus:border-[#00d4aa] focus:outline-none focus:ring-1 focus:ring-[#00d4aa]"
                  >
                    {MATERIAL_GRADES.map((grade) => (
                      <option key={grade.id} value={grade.id}>
                        {grade.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Bottom Summary Strip inside Left Card */}
            <div className="mt-6 grid grid-cols-3 gap-3 rounded-lg border border-slate-800 bg-[#080d18] p-3.5 text-center">
              <div>
                <div className="text-[11px] text-slate-400">Wall Thickness</div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                  {wallThickness} mm
                </div>
              </div>
              <div className="border-x border-slate-800">
                <div className="text-[11px] text-slate-400">Rolling Width</div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                  {rollingWidth} mm
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Material Grade</div>
                <div className="mt-0.5 truncate px-1 font-mono text-sm font-semibold text-white">
                  {selectedMaterial.shortLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Engineering Output Summary */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b111e] p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                  Engineering Output Summary
                </span>
                <span className="font-mono text-xs font-medium text-[#00d4aa]">
                  Calculated Estimate
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-800 bg-[#080d18] p-4">
                  <div className="text-xs text-slate-400">Finished Ring Weight</div>
                  <div className="mt-1.5 flex items-baseline gap-1.5">
                    <span className="font-mono text-3xl font-bold text-white tabular-nums">
                      {finishedWeightKg.toFixed(1)}
                    </span>
                    <span className="font-mono text-sm text-slate-400">kg</span>
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500">
                    Net machined ring mass
                  </div>
                </div>

                <div className="rounded-lg border border-slate-800 bg-[#080d18] p-4">
                  <div className="text-xs text-slate-400">Est. Blank Doughnut Mass</div>
                  <div className="mt-1.5 flex items-baseline gap-1.5">
                    <span className="font-mono text-3xl font-bold text-white tabular-nums">
                      {blankMassKg.toFixed(1)}
                    </span>
                    <span className="font-mono text-sm text-slate-400">kg</span>
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500">
                    +10% piercing &amp; scale allowance
                  </div>
                </div>
              </div>

              {/* Recommended Mill Panel */}
              <div className="mt-5 rounded-lg border border-[#00d4aa]/35 bg-[#07161e] p-5">
                <div className="font-mono text-xs font-semibold tracking-wider text-[#00d4aa] uppercase">
                  Recommended Raj Engineering Mill
                </div>
                <div className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                  Model {recommendation.machine.model} Horizontal Mill
                </div>

                <div className="mt-4 space-y-2 text-xs text-slate-200 sm:text-sm">
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00d4aa]" aria-hidden="true" />
                    <span>
                      Main Drive:{' '}
                      <strong className="font-mono text-white">
                        {recommendation.machine.electricMotorHp} HP
                      </strong>{' '}
                      Electric /{' '}
                      <strong className="font-mono text-white">
                        {recommendation.machine.hydraulicMotorHp} HP
                      </strong>{' '}
                      Hydraulic · Weight Cap:{' '}
                      <strong className="font-mono text-white">
                        {recommendation.machine.weightCapacityKg.toLocaleString()} kg
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00d4aa]" aria-hidden="true" />
                    <span>
                      Target OD{' '}
                      <strong className="font-mono text-white">{outerDiameter} mm</strong> &amp;
                      Rolling Width{' '}
                      <strong className="font-mono text-white">{rollingWidth} mm</strong> (Machine
                      max {recommendation.machine.maxCapacityMm.toLocaleString()} mm OD /{' '}
                      {recommendation.machine.rollingWidthMm} mm width)
                    </span>
                  </div>
                </div>

                {recommendation.exceedsStandard && (
                  <div className="mt-4 flex items-start gap-2 rounded-md border border-amber-500/40 bg-amber-950/40 px-3 py-2.5 text-xs text-amber-200">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>
                      Custom Design Needed: {recommendation.reasons.join('; ')}. Raj Engineering
                      customizes mills to fit oversized ring weights and widths.
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleTransfer}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#00d4aa] px-5 py-3.5 font-mono text-xs font-bold tracking-wide text-[#061018] uppercase transition-colors duration-150 hover:bg-[#1de4bc] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
              >
                <span>Transfer Sizing to Quotation Request</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-center text-xs text-slate-400">
                Transfers these exact dimensions into the RFQ form for custom machine quotation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
