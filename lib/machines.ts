export interface RingRollingMachine {
  id: string;
  model: string;
  seriesCode: string;
  ringSizeLabel: string;
  rollingType: string;
  minCapacityMm: number;
  maxCapacityMm: number;
  machineWeightKg: number;
  weightCapacityKg: number;
  electricMotorHp: number;
  hydraulicMotorHp: number;
  slidingCapacityMm: number;
  machineHeightMm: number;
  machineWidthMm: number;
  machineLengthMm: number;
  rollingWidthMm: number;
  coolingMotorHp: number;
  hydraulicJackTon: number;
  gearBoxCapacityKg: number;
  idealApplications: string;
  image: string;
  imageAlt: string;
  pdfUrl?: string;
}

export const RING_ROLLING_MACHINES: RingRollingMachine[] = [
  {
    id: '250-500',
    model: '250–500',
    seriesCode: 'RE-RR 250–500',
    ringSizeLabel: '250 – 500 mm',
    rollingType: 'Horizontal (Plane & Profile)',
    minCapacityMm: 250,
    maxCapacityMm: 500,
    machineWeightKg: 10000,
    weightCapacityKg: 300,
    electricMotorHp: 85,
    hydraulicMotorHp: 10,
    slidingCapacityMm: 250,
    machineHeightMm: 2500,
    machineWidthMm: 2400,
    machineLengthMm: 2850,
    rollingWidthMm: 200,
    coolingMotorHp: 0.5,
    hydraulicJackTon: 200,
    gearBoxCapacityKg: 500,
    idealApplications: 'Compact Flanges, Bushes, Auto Gear Blanks',
    image: '/assets/aistudio/machine_895d72ba.JPG',
    imageAlt: 'Raj Engineering 250-500 Horizontal Ring Rolling Machine',
  },
  {
    id: '500-1000',
    model: '500–1000',
    seriesCode: 'RE-RR 500–1000',
    ringSizeLabel: '250 – 1000 mm',
    rollingType: 'Horizontal (Plane & Profile)',
    minCapacityMm: 250,
    maxCapacityMm: 1000,
    machineWeightKg: 14000,
    weightCapacityKg: 500,
    electricMotorHp: 120,
    hydraulicMotorHp: 15,
    slidingCapacityMm: 300,
    machineHeightMm: 2700,
    machineWidthMm: 2700,
    machineLengthMm: 3300,
    rollingWidthMm: 250,
    coolingMotorHp: 0.5,
    hydraulicJackTon: 250,
    gearBoxCapacityKg: 750,
    idealApplications: 'Medium Bearings, Forged ANSI Flanges, Sleeves',
    image: '/assets/aistudio/watermark-removed-WhatsApp_Image_2026-10-05_at_4.49.16_PM_cf8fd16c.jpg',
    imageAlt: 'Raj Engineering 500-1000 Ring Rolling Machine die head and main frame',
  },
  {
    id: '1000-1500',
    model: '1000–1500',
    seriesCode: 'RE-RR 1000–1500',
    ringSizeLabel: '500 – 1500 mm',
    rollingType: 'Horizontal (Plane & Profile)',
    minCapacityMm: 500,
    maxCapacityMm: 1500,
    machineWeightKg: 20000,
    weightCapacityKg: 750,
    electricMotorHp: 150,
    hydraulicMotorHp: 20,
    slidingCapacityMm: 350,
    machineHeightMm: 3300,
    machineWidthMm: 2750,
    machineLengthMm: 3350,
    rollingWidthMm: 280,
    coolingMotorHp: 0.5,
    hydraulicJackTon: 275,
    gearBoxCapacityKg: 1000,
    idealApplications: 'Oil & Gas Flanges, Power Gen Rings, Heavy Bushes',
    image: '/assets/aistudio/compny_f9a0ae97.JPG',
    imageAlt: 'Raj Engineering 1000-1500 Ring Rolling Machine on factory floor',
    pdfUrl: '/assets/aistudio/RR_1500_8859a223.pdf',
  },
  {
    id: '1500-2000',
    model: '1500–2000',
    seriesCode: 'RE-RR 1500–2000',
    ringSizeLabel: '500 – 2000 mm',
    rollingType: 'Horizontal (Plane & Profile)',
    minCapacityMm: 500,
    maxCapacityMm: 2000,
    machineWeightKg: 24000,
    weightCapacityKg: 1000,
    electricMotorHp: 200,
    hydraulicMotorHp: 30,
    slidingCapacityMm: 400,
    machineHeightMm: 3500,
    machineWidthMm: 3000,
    machineLengthMm: 3550,
    rollingWidthMm: 350,
    coolingMotorHp: 0.5,
    hydraulicJackTon: 300,
    gearBoxCapacityKg: 1250,
    idealApplications: 'Heavy Forged Rings, Slew Bearings, Wind & Turbine Rings',
    image: '/assets/aistudio/compny3_0f4d8d79.JPG',
    imageAlt: 'Raj Engineering 1500-2000 Heavy-Duty Horizontal Ring Rolling Machine',
  },
];

export interface MaterialGrade {
  id: string;
  label: string;
  shortLabel: string;
  densityGcm3: number;
}

export const MATERIAL_GRADES: MaterialGrade[] = [
  {
    id: 'bearing-steel',
    label: 'Bearing Steel (SAE 52100 / 100Cr6) (7.83 g/cm³)',
    shortLabel: 'Bearing Steel',
    densityGcm3: 7.83,
  },
  {
    id: 'carbon-steel',
    label: 'Carbon Steel (ASTM A105 / C45) (7.85 g/cm³)',
    shortLabel: 'Carbon Steel',
    densityGcm3: 7.85,
  },
  {
    id: 'alloy-steel',
    label: 'Alloy Forging Steel (4140 / 4340 / 42CrMo4) (7.85 g/cm³)',
    shortLabel: 'Alloy Steel',
    densityGcm3: 7.85,
  },
  {
    id: 'stainless-steel',
    label: 'Stainless Steel (SS 304 / 316L) (7.95 g/cm³)',
    shortLabel: 'Stainless Steel',
    densityGcm3: 7.95,
  },
  {
    id: 'duplex-alloy',
    label: 'Duplex & Nickel Superalloy (F51 / Inconel) (8.19 g/cm³)',
    shortLabel: 'Nickel / Duplex',
    densityGcm3: 8.19,
  },
];

export const KEY_FEATURES: { title: string; detail: string }[] = [
  {
    title: 'Heavy-duty construction',
    detail: 'Fabricated stress-relieved steel frame engineered for continuous high-tonnage radial forging loads.',
  },
  {
    title: 'Horizontal rolling capability',
    detail: 'Configured for stable horizontal ring rolling of both plane and contoured profile rings.',
  },
  {
    title: 'High dimensional accuracy',
    detail: 'Precision guide rolls and rigid spindle assemblies ensure tight circularity and face flatness.',
  },
  {
    title: 'Hydraulic & electrical control system',
    detail: 'Integrated proportional hydraulic clamping and industrial electrical panel control.',
  },
  {
    title: 'Suitable for various forging materials',
    detail: 'Rolls carbon steel, alloy steel, bearing steel, and stainless steel ring blanks cleanly.',
  },
  {
    title: 'High productivity and repeatability',
    detail: 'Consistent cycle times and rapid mandrel changeover for batch and custom ring runs.',
  },
  {
    title: 'Customized machine design',
    detail: 'Built to order according to your target ring outer diameter, rolling width, and weight capacity.',
  },
];

export const COMPANY_INFO = {
  name: 'Raj Engineering',
  tagline: 'Raj Engineering — Engineering Excellence, Reliable Solutions.',
  location: 'Pipaliya, Rajkot, Gujarat, India',
  mapUrl: 'https://maps.app.goo.gl/TbPVvsE2xRHnjv228',
  coordinates: {
    lat: 22.102904,
    lng: 70.7942269,
  },
  email: 'rajengineering1977@gmail.com',
  contacts: [
    {
      name: 'Raju Singh',
      phoneDisplay: '+91 70694 13104',
      phoneRaw: '917069413104',
    },
    {
      name: 'Ranjeet Singh',
      phoneDisplay: '+91 63548 45788',
      phoneRaw: '916354845788',
    },
  ],
  applications: ['Forged Heavy Ring Products', 'Flanges', 'Bush'],
  industries: ['Forging', 'Power Generation', 'Oil & Gas', 'Bearings', 'Heavy Engineering'],
};

export interface TransferredSizing {
  outerDiameterMm: number;
  innerDiameterMm: number;
  rollingWidthMm: number;
  wallThicknessMm: number;
  materialLabel: string;
  finishedWeightKg: number;
  blankMassKg: number;
  recommendedModelId: string;
}

export function recommendMachineForRing(
  odMm: number,
  rollingWidthMm: number,
  blankWeightKg: number
): {
  machine: RingRollingMachine;
  exceedsStandard: boolean;
  reasons: string[];
} {
  const reasons: string[] = [];

  for (const m of RING_ROLLING_MACHINES) {
    if (
      odMm <= m.maxCapacityMm &&
      rollingWidthMm <= m.rollingWidthMm &&
      blankWeightKg <= m.weightCapacityKg
    ) {
      return {
        machine: m,
        exceedsStandard: false,
        reasons: [],
      };
    }
  }

  const largest = RING_ROLLING_MACHINES[RING_ROLLING_MACHINES.length - 1];
  if (odMm > largest.maxCapacityMm) {
    reasons.push(`OD ${odMm} mm exceeds standard 2,000 mm`);
  }
  if (rollingWidthMm > largest.rollingWidthMm) {
    reasons.push(`Rolling width ${rollingWidthMm} mm exceeds 350 mm`);
  }
  if (blankWeightKg > largest.weightCapacityKg) {
    reasons.push(`Blank mass ${blankWeightKg.toFixed(1)} kg exceeds 1,000 kg`);
  }

  return {
    machine: largest,
    exceedsStandard: reasons.length > 0,
    reasons,
  };
}
