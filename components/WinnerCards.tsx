'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, TrendingDown } from 'lucide-react';
import {
  formatMoneyFromUSD,
  ModelInputs,
  SimulationOutput,
} from '@/lib/tco-engine';

interface WinnerCardsProps {
  inputs: ModelInputs;
  output: SimulationOutput;
}

export default function WinnerCards({ inputs, output }: WinnerCardsProps) {
  const { currency, horizonMonths, targetDeadlineWeeks } = inputs;
  const {
    inHouse,
    saas,
    infinira,
    savingsVsInHouseUSD,
    savingsPctVsInHouse,
    savingsVsSaasUSD,
    savingsPctVsSaas,
    weeksSavedVsInHouse,
  } = output;

  const ihPositive = savingsVsInHouseUSD >= 0;
  const saasPositive = savingsVsSaasUSD >= 0;

  return (
    <section
      aria-label="Executive Financial and Speed Comparison Summary"
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {/* Card 1: Net TCO Saved vs. Building In-House */}
      <div className="rounded-xl border border-emerald-500/30 bg-[#0B1120] p-5 shadow-[inset_0_1px_0_0_rgba(16,185,129,0.12)]">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-400">
          <span>Net TCO Saved vs. In-House</span>
          <TrendingDown className="h-4 w-4 text-emerald-400 shrink-0" />
        </div>

        <div className="mt-2.5 flex items-baseline gap-2.5 flex-wrap">
          <span className="font-mono text-2xl sm:text-[26px] font-bold tracking-tight text-emerald-400 tabular-nums">
            {ihPositive
              ? formatMoneyFromUSD(savingsVsInHouseUSD, currency)
              : formatMoneyFromUSD(savingsVsInHouseUSD, currency)}
          </span>
          <span
            className={`text-xs font-semibold tabular-nums ${
              ihPositive ? 'text-emerald-300' : 'text-amber-300'
            }`}
          >
            {ihPositive
              ? `${Math.round(savingsPctVsInHouse)}% lower TCO`
              : `${Math.abs(Math.round(savingsPctVsInHouse))}% delta`}
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-400 tabular-nums">
          {horizonMonths}-mo total:{' '}
          <span className="text-slate-200 font-medium">
            {formatMoneyFromUSD(infinira.totalTcoUSD, currency)}
          </span>{' '}
          vs.{' '}
          <span className="text-rose-400 font-medium">
            {formatMoneyFromUSD(inHouse.totalTcoUSD, currency)}
          </span>{' '}
          in-house ({inHouse.engineers} engineers).
        </p>
      </div>

      {/* Card 2: Net TCO Saved vs. Rigid SaaS */}
      <div className="rounded-xl border border-cyan-500/35 bg-[#0B1120] p-5 shadow-[inset_0_1px_0_0_rgba(6,182,212,0.14)]">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-400">
          <span>Net TCO Saved vs. Rigid SaaS</span>
          <TrendingDown className="h-4 w-4 text-cyan-400 shrink-0" />
        </div>

        <div className="mt-2.5 flex items-baseline gap-2.5 flex-wrap">
          <span className="font-mono text-2xl sm:text-[26px] font-bold tracking-tight text-cyan-300 tabular-nums">
            {formatMoneyFromUSD(savingsVsSaasUSD, currency)}
          </span>
          <span
            className={`text-xs font-semibold tabular-nums ${
              saasPositive ? 'text-cyan-300' : 'text-amber-300'
            }`}
          >
            {saasPositive
              ? `${Math.round(savingsPctVsSaas)}% lower TCO`
              : `${Math.abs(Math.round(savingsPctVsSaas))}% delta`}
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-400 tabular-nums">
          Eliminates +12%/yr seat compounding and{' '}
          <span className="text-amber-300 font-medium">
            {formatMoneyFromUSD(saas.workaroundAndGlueUSD, currency)}
          </span>{' '}
          in iPaaS &amp; manual glue tax.
        </p>
      </div>

      {/* Card 3: Go-Live Speed Advantage */}
      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-400">
          <span>Go-Live Speed Advantage</span>
          <Clock className="h-4 w-4 text-indigo-400 shrink-0" />
        </div>

        <div className="mt-2.5 flex items-baseline gap-2.5 flex-wrap">
          <span className="font-mono text-2xl sm:text-[26px] font-bold tracking-tight text-slate-50 tabular-nums">
            {weeksSavedVsInHouse} Weeks Faster
          </span>
          <span className="text-xs font-medium text-cyan-300 tabular-nums">
            {infinira.totalLaunchWeeks}w vs. {inHouse.totalLaunchWeeks}w
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-xs tabular-nums">
          {infinira.meetsDeadline ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span className="text-slate-300">
                Meets {targetDeadlineWeeks}w target · In-house{' '}
                {inHouse.meetsDeadline
                  ? 'meets target'
                  : `misses by ${inHouse.totalLaunchWeeks - targetDeadlineWeeks}w`}
              </span>
            </>
          ) : (
            <>
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span className="text-slate-300">
                {infinira.totalLaunchWeeks}w sprint (fastest option vs. {saas.totalLaunchWeeks}w SaaS)
              </span>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
