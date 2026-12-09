export type ComplexityTier = 'focused' | 'core' | 'enterprise';
export type HorizonMonths = 12 | 24 | 36;
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'KES';
export type PresetId = 'focused-ops' | 'core-system' | 'enterprise-platform';

export interface ModelInputs {
  complexity: ComplexityTier;
  users: number;
  targetDeadlineWeeks: number;
  engineerAnnualCompUSD: number;
  monthlyDelayCostUSD: number;
  horizonMonths: HorizonMonths;
  currency: CurrencyCode;
}

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  locale: string;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1, locale: 'en-US', label: 'USD $' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, locale: 'en-IE', label: 'EUR €' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, locale: 'en-GB', label: 'GBP £' },
  KES: { code: 'KES', symbol: 'KSh', rate: 129, locale: 'en-KE', label: 'KES KSh' },
};

export const INPUT_BOUNDS = {
  users: { min: 15, max: 1500, step: 5 },
  targetDeadlineWeeks: { min: 4, max: 52, step: 1 },
  engineerAnnualCompUSD: { min: 60000, max: 240000, step: 5000 },
  monthlyDelayCostUSD: { min: 5000, max: 150000, step: 1000 },
} as const;

export interface TierSpec {
  id: ComplexityTier;
  label: string;
  shortLabel: string;
  description: string;
  inHouseRecruitWeeks: number;
  inHouseBuildWeeks: number;
  inHouseEngineers: number;
  inHouseMonthlyCloudUSD: number;
  saasSetupWeeks: number;
  saasUpfrontSetupFeeUSD: number;
  saasMonthlySeatUSD: number;
  saasMonthlyIpaasUSD: number;
  infiniraSprintWeeks: number;
  infiniraSprintFeeUSD: number;
  infiniraMonthlyPlatformUSD: number;
  infiniraMonthlyCloudUSD: number;
}

export const TIER_CONFIG: Record<ComplexityTier, TierSpec> = {
  focused: {
    id: 'focused',
    label: 'Focused Workflow',
    shortLabel: 'Focused',
    description: 'Single-department automation, approvals, and 2–3 core integrations.',
    inHouseRecruitWeeks: 6,
    inHouseBuildWeeks: 12,
    inHouseEngineers: 2,
    inHouseMonthlyCloudUSD: 900,
    saasSetupWeeks: 4,
    saasUpfrontSetupFeeUSD: 18000,
    saasMonthlySeatUSD: 65,
    saasMonthlyIpaasUSD: 750,
    infiniraSprintWeeks: 4,
    infiniraSprintFeeUSD: 32000,
    infiniraMonthlyPlatformUSD: 2400,
    infiniraMonthlyCloudUSD: 650,
  },
  core: {
    id: 'core',
    label: 'Multi-System Core',
    shortLabel: 'Core System',
    description: 'Cross-departmental operations hub with RBAC, ERP sync, and AI agents.',
    inHouseRecruitWeeks: 10,
    inHouseBuildWeeks: 24,
    inHouseEngineers: 4,
    inHouseMonthlyCloudUSD: 2400,
    saasSetupWeeks: 8,
    saasUpfrontSetupFeeUSD: 48000,
    saasMonthlySeatUSD: 95,
    saasMonthlyIpaasUSD: 1800,
    infiniraSprintWeeks: 6,
    infiniraSprintFeeUSD: 64000,
    infiniraMonthlyPlatformUSD: 4800,
    infiniraMonthlyCloudUSD: 1400,
  },
  enterprise: {
    id: 'enterprise',
    label: 'Enterprise High-Scale',
    shortLabel: 'Enterprise',
    description: 'Mission-critical global platform, VPC isolation, audit trails, and high throughput.',
    inHouseRecruitWeeks: 14,
    inHouseBuildWeeks: 40,
    inHouseEngineers: 6,
    inHouseMonthlyCloudUSD: 5800,
    saasSetupWeeks: 12,
    saasUpfrontSetupFeeUSD: 115000,
    saasMonthlySeatUSD: 135,
    saasMonthlyIpaasUSD: 4200,
    infiniraSprintWeeks: 8,
    infiniraSprintFeeUSD: 118000,
    infiniraMonthlyPlatformUSD: 8500,
    infiniraMonthlyCloudUSD: 3200,
  },
};

export interface ExecutivePreset {
  id: PresetId;
  title: string;
  subtitle: string;
  inputs: Omit<ModelInputs, 'horizonMonths' | 'currency'>;
}

export const EXECUTIVE_PRESETS: ExecutivePreset[] = [
  {
    id: 'focused-ops',
    title: 'Focused Ops Automation',
    subtitle: '40 Users · 8w Target',
    inputs: {
      complexity: 'focused',
      users: 40,
      targetDeadlineWeeks: 8,
      engineerAnnualCompUSD: 115000,
      monthlyDelayCostUSD: 15000,
    },
  },
  {
    id: 'core-system',
    title: 'Multi-Department Core System',
    subtitle: '180 Users · 12w Target',
    inputs: {
      complexity: 'core',
      users: 180,
      targetDeadlineWeeks: 12,
      engineerAnnualCompUSD: 145000,
      monthlyDelayCostUSD: 42000,
    },
  },
  {
    id: 'enterprise-platform',
    title: 'Enterprise Mission-Critical Platform',
    subtitle: '650 Users · 16w Target',
    inputs: {
      complexity: 'enterprise',
      users: 650,
      targetDeadlineWeeks: 16,
      engineerAnnualCompUSD: 175000,
      monthlyDelayCostUSD: 95000,
    },
  },
];

export const DEFAULT_INPUTS: ModelInputs = {
  ...EXECUTIVE_PRESETS[1].inputs,
  horizonMonths: 24,
  currency: 'USD',
};

export interface MonthlyPoint {
  month: number;
  label: string;
  inHouseCumulativeUSD: number;
  saasCumulativeUSD: number;
  infiniraCumulativeUSD: number;
}

export interface InHouseBreakdown {
  recruitWeeks: number;
  buildWeeks: number;
  totalLaunchWeeks: number;
  engineers: number;
  buildPayrollUSD: number;
  maintenanceUSD: number;
  cloudUSD: number;
  delayPenaltyUSD: number;
  directCostUSD: number;
  hiddenCostUSD: number;
  totalTcoUSD: number;
  meetsDeadline: boolean;
}

export interface SaasBreakdown {
  setupWeeks: number;
  totalLaunchWeeks: number;
  setupFeeUSD: number;
  licensesUSD: number;
  ipaasUSD: number;
  manualWorkaroundUSD: number;
  workaroundAndGlueUSD: number;
  delayPenaltyUSD: number;
  directCostUSD: number;
  hiddenCostUSD: number;
  totalTcoUSD: number;
  meetsDeadline: boolean;
}

export interface InfiniraBreakdown {
  sprintWeeks: number;
  totalLaunchWeeks: number;
  sprintFeeUSD: number;
  platformUSD: number;
  cloudUSD: number;
  delayPenaltyUSD: number;
  directCostUSD: number;
  hiddenCostUSD: number;
  totalTcoUSD: number;
  meetsDeadline: boolean;
}

export interface SimulationOutput {
  tier: TierSpec;
  inHouse: InHouseBreakdown;
  saas: SaasBreakdown;
  infinira: InfiniraBreakdown;
  savingsVsInHouseUSD: number;
  savingsPctVsInHouse: number;
  savingsVsSaasUSD: number;
  savingsPctVsSaas: number;
  weeksSavedVsInHouse: number;
  weeksSavedVsSaas: number;
  monthlySeries: MonthlyPoint[];
}

const WEEKS_PER_MONTH = 4.33;

export function clampNumber(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function sanitizeInputs(raw: Partial<ModelInputs>): ModelInputs {
  const complexity: ComplexityTier =
    raw.complexity === 'focused' || raw.complexity === 'core' || raw.complexity === 'enterprise'
      ? raw.complexity
      : DEFAULT_INPUTS.complexity;

  const horizonMonths: HorizonMonths =
    raw.horizonMonths === 12 || raw.horizonMonths === 24 || raw.horizonMonths === 36
      ? raw.horizonMonths
      : DEFAULT_INPUTS.horizonMonths;

  const currency: CurrencyCode =
    raw.currency === 'USD' || raw.currency === 'EUR' || raw.currency === 'GBP' || raw.currency === 'KES'
      ? raw.currency
      : DEFAULT_INPUTS.currency;

  const users = Math.round(
    clampNumber(
      Number(raw.users ?? DEFAULT_INPUTS.users),
      INPUT_BOUNDS.users.min,
      INPUT_BOUNDS.users.max,
      DEFAULT_INPUTS.users
    )
  );

  const targetDeadlineWeeks = Math.round(
    clampNumber(
      Number(raw.targetDeadlineWeeks ?? DEFAULT_INPUTS.targetDeadlineWeeks),
      INPUT_BOUNDS.targetDeadlineWeeks.min,
      INPUT_BOUNDS.targetDeadlineWeeks.max,
      DEFAULT_INPUTS.targetDeadlineWeeks
    )
  );

  const engineerAnnualCompUSD = Math.round(
    clampNumber(
      Number(raw.engineerAnnualCompUSD ?? DEFAULT_INPUTS.engineerAnnualCompUSD),
      INPUT_BOUNDS.engineerAnnualCompUSD.min,
      INPUT_BOUNDS.engineerAnnualCompUSD.max,
      DEFAULT_INPUTS.engineerAnnualCompUSD
    )
  );

  const monthlyDelayCostUSD = Math.round(
    clampNumber(
      Number(raw.monthlyDelayCostUSD ?? DEFAULT_INPUTS.monthlyDelayCostUSD),
      INPUT_BOUNDS.monthlyDelayCostUSD.min,
      INPUT_BOUNDS.monthlyDelayCostUSD.max,
      DEFAULT_INPUTS.monthlyDelayCostUSD
    )
  );

  return {
    complexity,
    users,
    targetDeadlineWeeks,
    engineerAnnualCompUSD,
    monthlyDelayCostUSD,
    horizonMonths,
    currency,
  };
}

export function runTcoSimulation(rawInputs: ModelInputs): SimulationOutput {
  const inputs = sanitizeInputs(rawInputs);
  const tier = TIER_CONFIG[inputs.complexity];
  const H = inputs.horizonMonths;
  const deadlineMonths = inputs.targetDeadlineWeeks / WEEKS_PER_MONTH;

  // Path 1: Build In-House
  const inHouseTotalLaunchWeeks = tier.inHouseRecruitWeeks + tier.inHouseBuildWeeks;
  const inHouseRecruitMonths = tier.inHouseRecruitWeeks / WEEKS_PER_MONTH;
  const inHouseBuildMonths = tier.inHouseBuildWeeks / WEEKS_PER_MONTH;
  const inHouseLaunchMonths = inHouseTotalLaunchWeeks / WEEKS_PER_MONTH;
  const totalInitialBuildPayroll =
    tier.inHouseEngineers * inputs.engineerAnnualCompUSD * (tier.inHouseBuildWeeks / 52);
  const annualMaintenanceRate = 0.22;

  // Path 2: Off-the-Shelf Rigid SaaS
  const saasLaunchWeeks = tier.saasSetupWeeks;
  const saasLaunchMonths = saasLaunchWeeks / WEEKS_PER_MONTH;

  // Path 3: Infinira Unified System
  const infiniraLaunchWeeks = tier.infiniraSprintWeeks;
  const infiniraLaunchMonths = infiniraLaunchWeeks / WEEKS_PER_MONTH;

  let ihPayroll = 0;
  let ihMaint = 0;
  let ihCloud = 0;
  let ihDelay = 0;

  let saasSetup = 0;
  let saasLicenses = 0;
  let saasIpaas = 0;
  let saasManualWorkaround = 0;
  let saasDelay = 0;

  let infSprint = 0;
  let infPlatform = 0;
  let infCloud = 0;
  let infDelay = 0;

  const monthlySeries: MonthlyPoint[] = [];

  for (let m = 1; m <= H; m += 1) {
    // --- Path 1 monthly accruals ---
    const overlapBuild = Math.max(
      0,
      Math.min(m, inHouseLaunchMonths) - Math.max(m - 1, inHouseRecruitMonths)
    );
    const monthIhPayroll = totalInitialBuildPayroll * (overlapBuild / inHouseBuildMonths);

    const overlapPostLaunch = Math.max(0, m - Math.max(m - 1, inHouseLaunchMonths));
    const monthIhMaint =
      overlapPostLaunch * ((annualMaintenanceRate * totalInitialBuildPayroll) / 12);

    const overlapActiveCloud = Math.max(0, m - Math.max(m - 1, inHouseRecruitMonths));
    const monthIhCloud = overlapActiveCloud * tier.inHouseMonthlyCloudUSD;

    const overlapIhDelay = Math.max(
      0,
      Math.min(m, inHouseLaunchMonths, H) - Math.max(m - 1, deadlineMonths)
    );
    const monthIhDelay = overlapIhDelay * inputs.monthlyDelayCostUSD;

    ihPayroll += monthIhPayroll;
    ihMaint += monthIhMaint;
    ihCloud += monthIhCloud;
    ihDelay += monthIhDelay;

    // --- Path 2 monthly accruals ---
    const yearIndex = Math.floor((m - 1) / 12);
    const monthSaasSetup = m === 1 ? tier.saasUpfrontSetupFeeUSD : 0;
    const monthSaasLicense = inputs.users * tier.saasMonthlySeatUSD * Math.pow(1.12, yearIndex);
    const monthSaasIpaas = tier.saasMonthlyIpaasUSD;
    const monthSaasWorkaround = 0.25 * monthSaasLicense;
    const overlapSaasDelay = Math.max(
      0,
      Math.min(m, saasLaunchMonths, H) - Math.max(m - 1, deadlineMonths)
    );
    const monthSaasDelay = overlapSaasDelay * inputs.monthlyDelayCostUSD;

    saasSetup += monthSaasSetup;
    saasLicenses += monthSaasLicense;
    saasIpaas += monthSaasIpaas;
    saasManualWorkaround += monthSaasWorkaround;
    saasDelay += monthSaasDelay;

    // --- Path 3 monthly accruals ---
    const monthInfSprint = m === 1 ? tier.infiniraSprintFeeUSD : 0;
    const monthInfPlatform = tier.infiniraMonthlyPlatformUSD;
    const monthInfCloud = tier.infiniraMonthlyCloudUSD;
    const overlapInfDelay = Math.max(
      0,
      Math.min(m, infiniraLaunchMonths, H) - Math.max(m - 1, deadlineMonths)
    );
    const monthInfDelay = overlapInfDelay * inputs.monthlyDelayCostUSD;

    infSprint += monthInfSprint;
    infPlatform += monthInfPlatform;
    infCloud += monthInfCloud;
    infDelay += monthInfDelay;

    monthlySeries.push({
      month: m,
      label: `M${m}`,
      inHouseCumulativeUSD: Math.round(ihPayroll + ihMaint + ihCloud + ihDelay),
      saasCumulativeUSD: Math.round(
        saasSetup + saasLicenses + saasIpaas + saasManualWorkaround + saasDelay
      ),
      infiniraCumulativeUSD: Math.round(infSprint + infPlatform + infCloud + infDelay),
    });
  }

  const ihDirect = ihPayroll + ihCloud;
  const ihHidden = ihMaint + ihDelay;
  const ihTotal = ihDirect + ihHidden;

  const saasWorkaroundTotal = saasIpaas + saasManualWorkaround;
  const saasDirect = saasSetup + saasLicenses;
  const saasHidden = saasWorkaroundTotal + saasDelay;
  const saasTotal = saasDirect + saasHidden;

  const infDirect = infSprint + infPlatform + infCloud;
  const infHidden = infDelay;
  const infTotal = infDirect + infHidden;

  const savingsVsInHouseUSD = ihTotal - infTotal;
  const savingsPctVsInHouse = ihTotal > 0 ? (savingsVsInHouseUSD / ihTotal) * 100 : 0;

  const savingsVsSaasUSD = saasTotal - infTotal;
  const savingsPctVsSaas = saasTotal > 0 ? (savingsVsSaasUSD / saasTotal) * 100 : 0;

  return {
    tier,
    inHouse: {
      recruitWeeks: tier.inHouseRecruitWeeks,
      buildWeeks: tier.inHouseBuildWeeks,
      totalLaunchWeeks: inHouseTotalLaunchWeeks,
      engineers: tier.inHouseEngineers,
      buildPayrollUSD: Math.round(ihPayroll),
      maintenanceUSD: Math.round(ihMaint),
      cloudUSD: Math.round(ihCloud),
      delayPenaltyUSD: Math.round(ihDelay),
      directCostUSD: Math.round(ihDirect),
      hiddenCostUSD: Math.round(ihHidden),
      totalTcoUSD: Math.round(ihTotal),
      meetsDeadline: inHouseTotalLaunchWeeks <= inputs.targetDeadlineWeeks,
    },
    saas: {
      setupWeeks: tier.saasSetupWeeks,
      totalLaunchWeeks: saasLaunchWeeks,
      setupFeeUSD: Math.round(saasSetup),
      licensesUSD: Math.round(saasLicenses),
      ipaasUSD: Math.round(saasIpaas),
      manualWorkaroundUSD: Math.round(saasManualWorkaround),
      workaroundAndGlueUSD: Math.round(saasWorkaroundTotal),
      delayPenaltyUSD: Math.round(saasDelay),
      directCostUSD: Math.round(saasDirect),
      hiddenCostUSD: Math.round(saasHidden),
      totalTcoUSD: Math.round(saasTotal),
      meetsDeadline: saasLaunchWeeks <= inputs.targetDeadlineWeeks,
    },
    infinira: {
      sprintWeeks: tier.infiniraSprintWeeks,
      totalLaunchWeeks: infiniraLaunchWeeks,
      sprintFeeUSD: Math.round(infSprint),
      platformUSD: Math.round(infPlatform),
      cloudUSD: Math.round(infCloud),
      delayPenaltyUSD: Math.round(infDelay),
      directCostUSD: Math.round(infDirect),
      hiddenCostUSD: Math.round(infHidden),
      totalTcoUSD: Math.round(infTotal),
      meetsDeadline: infiniraLaunchWeeks <= inputs.targetDeadlineWeeks,
    },
    savingsVsInHouseUSD: Math.round(savingsVsInHouseUSD),
    savingsPctVsInHouse,
    savingsVsSaasUSD: Math.round(savingsVsSaasUSD),
    savingsPctVsSaas,
    weeksSavedVsInHouse: inHouseTotalLaunchWeeks - infiniraLaunchWeeks,
    weeksSavedVsSaas: saasLaunchWeeks - infiniraLaunchWeeks,
    monthlySeries,
  };
}

export function convertFromUSD(usdAmount: number, currency: CurrencyCode): number {
  const rate = CURRENCIES[currency].rate;
  return Math.round(usdAmount * rate);
}

export function convertToUSD(localAmount: number, currency: CurrencyCode): number {
  const rate = CURRENCIES[currency].rate;
  return Math.round(localAmount / rate);
}

export function formatMoneyFromUSD(usdAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = Math.round(usdAmount * cfg.rate);
  const absFormatted = new Intl.NumberFormat(cfg.locale, {
    maximumFractionDigits: 0,
  }).format(Math.abs(converted));
  const prefix = converted < 0 ? '-' : '';
  if (currency === 'KES') {
    return `${prefix}KSh ${absFormatted}`;
  }
  return `${prefix}${cfg.symbol}${absFormatted}`;
}

export function formatCompactMoneyFromUSD(usdAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const val = usdAmount * cfg.rate;
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  const sym = currency === 'KES' ? 'KSh ' : cfg.symbol;
  if (abs >= 1_000_000) {
    return `${sign}${sym}${(abs / 1_000_000).toFixed(1)}M`;
  }
  if (abs >= 1_000) {
    return `${sign}${sym}${Math.round(abs / 1_000)}k`;
  }
  return `${sign}${sym}${Math.round(abs)}`;
}

export function detectActivePreset(inputs: ModelInputs): PresetId | null {
  const match = EXECUTIVE_PRESETS.find(
    (p) =>
      p.inputs.complexity === inputs.complexity &&
      p.inputs.users === inputs.users &&
      p.inputs.targetDeadlineWeeks === inputs.targetDeadlineWeeks &&
      p.inputs.engineerAnnualCompUSD === inputs.engineerAnnualCompUSD &&
      p.inputs.monthlyDelayCostUSD === inputs.monthlyDelayCostUSD
  );
  return match ? match.id : null;
}

export function parseInputsFromQuery(search: string): ModelInputs {
  const params = new URLSearchParams(search);
  const rawHorizon = Number(params.get('horizon'));
  const horizonMonths: HorizonMonths | undefined =
    rawHorizon === 12 || rawHorizon === 24 || rawHorizon === 36 ? rawHorizon : undefined;

  const rawCurrency = params.get('currency')?.toUpperCase();
  const currency: CurrencyCode | undefined =
    rawCurrency === 'USD' || rawCurrency === 'EUR' || rawCurrency === 'GBP' || rawCurrency === 'KES'
      ? rawCurrency
      : undefined;

  return sanitizeInputs({
    complexity: (params.get('complexity') as ComplexityTier) || undefined,
    users: params.has('users') ? Number(params.get('users')) : undefined,
    targetDeadlineWeeks: params.has('deadline') ? Number(params.get('deadline')) : undefined,
    engineerAnnualCompUSD: params.has('comp') ? Number(params.get('comp')) : undefined,
    monthlyDelayCostUSD: params.has('delay') ? Number(params.get('delay')) : undefined,
    horizonMonths,
    currency,
  });
}

export function serializeInputsToQuery(inputs: ModelInputs): string {
  const params = new URLSearchParams();
  params.set('complexity', inputs.complexity);
  params.set('users', String(inputs.users));
  params.set('deadline', String(inputs.targetDeadlineWeeks));
  params.set('comp', String(inputs.engineerAnnualCompUSD));
  params.set('delay', String(inputs.monthlyDelayCostUSD));
  params.set('horizon', String(inputs.horizonMonths));
  params.set('currency', inputs.currency);
  return params.toString();
}
