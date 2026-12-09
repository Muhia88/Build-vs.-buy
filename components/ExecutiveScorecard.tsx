'use client';

import React from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import {
  formatMoneyFromUSD,
  ModelInputs,
  SimulationOutput,
} from '@/lib/tco-engine';

interface ExecutiveScorecardProps {
  inputs: ModelInputs;
  output: SimulationOutput;
  onBookDemo: () => void;
}

export default function ExecutiveScorecard({
  inputs,
  output,
  onBookDemo,
}: ExecutiveScorecardProps) {
  const { currency, horizonMonths, users } = inputs;
  const { inHouse, saas, infinira } = output;

  const rows = [
    {
      dimension: 'Time-to-Production',
      inHouse: `${inHouse.totalLaunchWeeks} weeks (${inHouse.recruitWeeks}w recruiting + ${inHouse.buildWeeks}w build)`,
      saas: `${saas.totalLaunchWeeks} weeks (vendor setup & middleware config)`,
      infinira: `${infinira.totalLaunchWeeks} weeks (70% pre-built core sprint)`,
    },
    {
      dimension: `Total TCO (${horizonMonths} Months)`,
      inHouse: `${formatMoneyFromUSD(inHouse.totalTcoUSD, currency)} (${formatMoneyFromUSD(inHouse.directCostUSD, currency)} direct + ${formatMoneyFromUSD(inHouse.hiddenCostUSD, currency)} hidden)`,
      saas: `${formatMoneyFromUSD(saas.totalTcoUSD, currency)} (${formatMoneyFromUSD(saas.directCostUSD, currency)} direct + ${formatMoneyFromUSD(saas.hiddenCostUSD, currency)} glue/delay)`,
      infinira: `${formatMoneyFromUSD(infinira.totalTcoUSD, currency)} (${formatMoneyFromUSD(infinira.directCostUSD, currency)} predictable total)`,
    },
    {
      dimension: 'Custom Workflow Fit',
      inHouse: '100% bespoke, but slow to iterate as operational SOPs change',
      saas: 'Rigid templates force manual spreadsheets and process compromises',
      infinira: '100% tailored to your exact workflows and cross-team rules',
    },
    {
      dimension: 'IP & Data Sovereignty',
      inHouse: 'Full IP ownership, paired with high internal security & DevOps burden',
      saas: 'Vendor-locked schemas inside shared multi-tenant cloud',
      infinira: 'Full client data sovereignty, private VPC option & portable schemas',
    },
    {
      dimension: 'Ongoing Maintenance Burden',
      inHouse: 'Heavy — 22% annualized engineering, patching & turnover drag',
      saas: 'Fragmented — vendor controls UI while your team maintains brittle iPaaS glue',
      infinira: 'Managed core evolution — zero internal DevOps distraction',
    },
    {
      dimension: 'Per-Seat Scaling Penalty',
      inHouse: 'Zero seat fee, but cloud & support headcount scale with adoption',
      saas: `Severe — ${users.toLocaleString('en-US')} seats compounding +12%/yr on renewals`,
      infinira: 'Zero per-seat tax — flat enterprise platform rate as headcount grows',
    },
    {
      dimension: 'AI-Native Agent Readiness',
      inHouse: 'Requires 6+ extra months for LLM orchestration, evals & guardrails',
      saas: 'Bolted-on generic chatbots with steep per-seat AI add-on fees',
      infinira: 'Native agentic workflows, tool-calling & audit trails out of the box',
    },
  ];

  return (
    <section
      aria-label="3-Column Architectural Tradeoff Scorecard"
      className="rounded-xl border border-slate-800 bg-[#0B1120] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)] overflow-hidden"
    >
      <div className="flex flex-col gap-3 border-b border-slate-800 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-100">
            3-Column Executive Architectural Scorecard
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Side-by-side operational, financial, and sovereignty comparison across all 3 paths.
          </p>
        </div>

        <button
          type="button"
          onClick={onBookDemo}
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-[#060913] transition-colors hover:bg-cyan-400 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
        >
          Book Custom Scoping Call
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-[13px]">
          <thead>
            <tr className="border-b border-slate-800 bg-[#060913]/70">
              <th className="sticky left-0 z-10 w-[21%] bg-[#070B16] px-4 py-3.5 font-semibold text-slate-300">
                Strategic Dimension
              </th>
              <th className="w-[25%] px-4 py-3.5 font-semibold text-rose-300">
                Build In-House
              </th>
              <th className="w-[25%] px-4 py-3.5 font-semibold text-amber-300">
                Off-the-Shelf Rigid SaaS
              </th>
              <th className="w-[29%] border-x border-cyan-500/35 bg-cyan-500/10 px-4 py-3.5 font-semibold text-cyan-300">
                <div className="flex items-center justify-between gap-2">
                  <span>Infinira Unified System</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 whitespace-nowrap">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Recommended
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {rows.map((row) => (
              <tr
                key={row.dimension}
                className="transition-colors hover:bg-slate-900/40"
              >
                <td className="sticky left-0 z-10 bg-[#0B1120] px-4 py-3.5 font-medium text-slate-200 align-top">
                  {row.dimension}
                </td>
                <td className="px-4 py-3.5 text-slate-400 leading-relaxed tabular-nums align-top">
                  {row.inHouse}
                </td>
                <td className="px-4 py-3.5 text-slate-400 leading-relaxed tabular-nums align-top">
                  {row.saas}
                </td>
                <td className="border-x border-cyan-500/25 bg-cyan-500/[0.04] px-4 py-3.5 text-slate-100 leading-relaxed tabular-nums align-top">
                  <div className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span>{row.infinira}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
