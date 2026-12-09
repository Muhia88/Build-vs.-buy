'use client';

import React, { useSyncExternalStore } from 'react';
import {
  CURRENCIES,
  formatMoneyFromUSD,
  ModelInputs,
  SimulationOutput,
} from '@/lib/tco-engine';

interface PrintMemoProps {
  inputs: ModelInputs;
  output: SimulationOutput;
}

const emptySubscribe = () => () => {};

export default function PrintMemo({ inputs, output }: PrintMemoProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const generatedDate = isClient
    ? new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(new Date())
    : '';

  const { currency, horizonMonths, users, targetDeadlineWeeks } = inputs;
  const {
    tier,
    inHouse,
    saas,
    infinira,
    savingsVsInHouseUSD,
    savingsPctVsInHouse,
    savingsVsSaasUSD,
    savingsPctVsSaas,
    weeksSavedVsInHouse,
  } = output;

  return (
    <div className="hidden print:block bg-white text-slate-900 font-sans">
      {/* Header */}
      <header className="flex items-start justify-between border-b-2 border-slate-900 pb-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-600">
            INFINIRA — THE INFINITE ERA
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
            Executive System Build vs. Buy Strategy Analysis
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Digitalizing Systems. Innervating Worlds. · 70% Pre-Built Core Architecture Assessment
          </p>
        </div>

        <div className="text-right text-xs text-slate-600 tabular-nums">
          <div className="font-semibold text-slate-900">CFO Decision Memo</div>
          {generatedDate && <div>Generated: {generatedDate}</div>}
          <div>
            Horizon: {horizonMonths} Months · {CURRENCIES[currency].label}
          </div>
        </div>
      </header>

      {/* Section 1: Modeled Inputs */}
      <section className="mt-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          1. Modeled Enterprise Scope &amp; Financial Assumptions
        </h2>
        <div className="mt-2 grid grid-cols-5 gap-2 border border-slate-300 rounded-md p-3 bg-slate-50 text-xs tabular-nums">
          <div>
            <div className="text-slate-500">Complexity Tier</div>
            <div className="mt-0.5 font-semibold text-slate-900">{tier.label}</div>
          </div>
          <div>
            <div className="text-slate-500">Active Users</div>
            <div className="mt-0.5 font-semibold text-slate-900">
              {users.toLocaleString('en-US')} seats
            </div>
          </div>
          <div>
            <div className="text-slate-500">Target Go-Live</div>
            <div className="mt-0.5 font-semibold text-slate-900">{targetDeadlineWeeks} weeks</div>
          </div>
          <div>
            <div className="text-slate-500">Engineer Comp</div>
            <div className="mt-0.5 font-semibold text-slate-900">
              {formatMoneyFromUSD(inputs.engineerAnnualCompUSD, currency)}/yr
            </div>
          </div>
          <div>
            <div className="text-slate-500">Monthly Delay Cost</div>
            <div className="mt-0.5 font-semibold text-slate-900">
              {formatMoneyFromUSD(inputs.monthlyDelayCostUSD, currency)}/mo
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Winner Summary */}
      <section className="mt-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          2. Executive Impact Summary ({horizonMonths}-Month Horizon)
        </h2>
        <div className="mt-2 grid grid-cols-3 gap-3 tabular-nums">
          <div className="rounded-md border border-slate-300 p-3">
            <div className="text-[11px] text-slate-500">Net Savings vs. Building In-House</div>
            <div className="mt-1 text-xl font-bold text-slate-950 font-mono">
              {formatMoneyFromUSD(savingsVsInHouseUSD, currency)}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-700">
              {Math.round(savingsPctVsInHouse)}% TCO reduction vs. {inHouse.engineers}-engineer build
            </div>
          </div>

          <div className="rounded-md border border-slate-300 p-3">
            <div className="text-[11px] text-slate-500">Net Savings vs. Rigid SaaS</div>
            <div className="mt-1 text-xl font-bold text-slate-950 font-mono">
              {formatMoneyFromUSD(savingsVsSaasUSD, currency)}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-700">
              {Math.round(savingsPctVsSaas)}% TCO reduction (zero per-seat tax)
            </div>
          </div>

          <div className="rounded-md border border-slate-300 p-3">
            <div className="text-[11px] text-slate-500">Time-to-Production Advantage</div>
            <div className="mt-1 text-xl font-bold text-slate-950 font-mono">
              {weeksSavedVsInHouse} Weeks Faster
            </div>
            <div className="mt-0.5 text-[11px] text-slate-700">
              Infinira {infinira.totalLaunchWeeks}w vs. In-House {inHouse.totalLaunchWeeks}w &amp; SaaS {saas.totalLaunchWeeks}w
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 3-Way TCO & Timeline Table */}
      <section className="mt-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          3. 3-Way Total Cost of Ownership &amp; Launch Timeline Breakdown
        </h2>
        <table className="mt-2 w-full border-collapse border border-slate-300 text-xs tabular-nums">
          <thead>
            <tr className="bg-slate-100 text-left">
              <th className="border border-slate-300 px-3 py-2 font-semibold">Metric</th>
              <th className="border border-slate-300 px-3 py-2 font-semibold">Build In-House</th>
              <th className="border border-slate-300 px-3 py-2 font-semibold">
                Off-the-Shelf Rigid SaaS
              </th>
              <th className="border border-slate-300 px-3 py-2 font-semibold bg-slate-200">
                Infinira Unified System
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-300 px-3 py-2 font-medium">Time-to-Launch</td>
              <td className="border border-slate-300 px-3 py-2">
                {inHouse.totalLaunchWeeks} weeks ({inHouse.recruitWeeks}w hiring + {inHouse.buildWeeks}w build)
              </td>
              <td className="border border-slate-300 px-3 py-2">{saas.totalLaunchWeeks} weeks</td>
              <td className="border border-slate-300 px-3 py-2 font-semibold bg-slate-50">
                {infinira.totalLaunchWeeks} weeks (70% pre-built core)
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-3 py-2 font-medium">
                Target Deadline ({targetDeadlineWeeks}w)
              </td>
              <td className="border border-slate-300 px-3 py-2">
                {inHouse.meetsDeadline
                  ? 'Meets deadline'
                  : `Misses by ${inHouse.totalLaunchWeeks - targetDeadlineWeeks} weeks`}
              </td>
              <td className="border border-slate-300 px-3 py-2">
                {saas.meetsDeadline
                  ? 'Meets deadline'
                  : `Misses by ${saas.totalLaunchWeeks - targetDeadlineWeeks} weeks`}
              </td>
              <td className="border border-slate-300 px-3 py-2 font-semibold bg-slate-50">
                {infinira.meetsDeadline
                  ? 'Meets deadline'
                  : `Fastest sprint (${infinira.totalLaunchWeeks}w)`}
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-3 py-2 font-medium">
                Direct Engineering / Platform / Licensing
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono">
                {formatMoneyFromUSD(inHouse.directCostUSD, currency)}
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono">
                {formatMoneyFromUSD(saas.directCostUSD, currency)}
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono font-semibold bg-slate-50">
                {formatMoneyFromUSD(infinira.directCostUSD, currency)}
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-3 py-2 font-medium">
                Hidden Maintenance / Glue Tax / Delay Penalty
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono">
                {formatMoneyFromUSD(inHouse.hiddenCostUSD, currency)}
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono">
                {formatMoneyFromUSD(saas.hiddenCostUSD, currency)}
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono font-semibold bg-slate-50">
                {formatMoneyFromUSD(infinira.hiddenCostUSD, currency)}
              </td>
            </tr>
            <tr className="bg-slate-50 font-bold">
              <td className="border border-slate-300 px-3 py-2">
                Total {horizonMonths}-Month TCO
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono">
                {formatMoneyFromUSD(inHouse.totalTcoUSD, currency)}
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono">
                {formatMoneyFromUSD(saas.totalTcoUSD, currency)}
              </td>
              <td className="border border-slate-300 px-3 py-2 font-mono bg-slate-200">
                {formatMoneyFromUSD(infinira.totalTcoUSD, currency)}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 4: Risk & Sovereignty Summary */}
      <section className="mt-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          4. Strategic Risk, Sovereignty &amp; Scaling Summary
        </h2>
        <div className="mt-2 grid grid-cols-3 gap-3 text-[11px] leading-relaxed text-slate-700">
          <div className="border border-slate-300 rounded-md p-2.5">
            <div className="font-bold text-slate-950 mb-1">Build In-House Risk</div>
            High recruiting lag ({inHouse.recruitWeeks} weeks) delays value capture, while post-launch 22% annualized DevOps maintenance diverts engineering capacity from core product differentiation.
          </div>
          <div className="border border-slate-300 rounded-md p-2.5">
            <div className="font-bold text-slate-950 mb-1">Rigid SaaS Risk</div>
            Compounding +12%/yr seat inflation and 25% manual workaround glue tax lock critical workflows inside vendor schemas with steep per-seat AI add-on fees.
          </div>
          <div className="border border-slate-300 rounded-md p-2.5 bg-slate-50">
            <div className="font-bold text-slate-950 mb-1">Infinira Unified Advantage</div>
            70% pre-built core modules deliver 100% custom workflows in {infinira.totalLaunchWeeks} weeks with full data sovereignty, AI-native agents, and zero per-seat tax.
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-6 border-t border-slate-300 pt-3 flex items-center justify-between text-[11px] text-slate-600">
        <span>Prepared via Infinira Build vs. Buy Modeler (https://infinira.org/build-vs-buy)</span>
        <span>Principal Architecture Inquiries: hello@infinira.org</span>
      </footer>
    </div>
  );
}
