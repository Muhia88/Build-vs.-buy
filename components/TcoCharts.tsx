'use client';

import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  formatCompactMoneyFromUSD,
  formatMoneyFromUSD,
  ModelInputs,
  SimulationOutput,
} from '@/lib/tco-engine';

interface TcoChartsProps {
  inputs: ModelInputs;
  output: SimulationOutput;
}

type ChartTab = 'trajectory' | 'anatomy';

interface TrajectoryTooltipPayloadItem {
  name: string;
  value: number;
  color: string;
  dataKey: string;
}

export default function TcoCharts({ inputs, output }: TcoChartsProps) {
  const [activeTab, setActiveTab] = useState<ChartTab>('trajectory');
  const { currency, horizonMonths, targetDeadlineWeeks } = inputs;
  const { inHouse, saas, infinira, monthlySeries } = output;

  const targetMonthIndex = Math.min(
    horizonMonths,
    Math.max(1, Math.round(targetDeadlineWeeks / 4.33))
  );
  const infiniraLaunchMonthIndex = Math.min(
    horizonMonths,
    Math.max(1, Math.round(infinira.totalLaunchWeeks / 4.33))
  );
  const inHouseLaunchMonthRaw = Math.round(inHouse.totalLaunchWeeks / 4.33);

  const anatomyData = [
    {
      path: 'Build In-House',
      direct: inHouse.directCostUSD,
      overhead: inHouse.maintenanceUSD,
      delay: inHouse.delayPenaltyUSD,
      total: inHouse.totalTcoUSD,
    },
    {
      path: 'Off-the-Shelf SaaS',
      direct: saas.directCostUSD,
      overhead: saas.workaroundAndGlueUSD,
      delay: saas.delayPenaltyUSD,
      total: saas.totalTcoUSD,
    },
    {
      path: 'Infinira System',
      direct: infinira.directCostUSD,
      overhead: 0,
      delay: infinira.delayPenaltyUSD,
      total: infinira.totalTcoUSD,
    },
  ];

  return (
    <section
      aria-label="Interactive TCO Trajectory and Cost Breakdown Charts"
      className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-100">
            {activeTab === 'trajectory'
              ? `${horizonMonths}-Month Cumulative TCO & Launch Timing`
              : `${horizonMonths}-Month Direct Cost vs. Hidden Tax Breakdown`}
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            {activeTab === 'trajectory'
              ? 'Tracks cumulative spend plus opportunity penalties across every month.'
              : 'Separates core engineering/licensing from hidden maintenance, glue tax, and deadline penalties.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Chart View Switcher"
          className="inline-flex items-center rounded-lg border border-slate-800 bg-[#060913] p-1 self-start sm:self-auto shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'trajectory'}
            onClick={() => setActiveTab('trajectory')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'trajectory'
                ? 'bg-slate-800 text-cyan-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Cumulative Trajectory
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'anatomy'}
            onClick={() => setActiveTab('anatomy')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'anatomy'
                ? 'bg-slate-800 text-cyan-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Direct vs. Hidden Tax
          </button>
        </div>
      </div>

      <div className="h-[340px] w-full min-w-0">
        {activeTab === 'trajectory' ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={monthlySeries}
              margin={{ top: 18, right: 16, left: 6, bottom: 8 }}
            >
              <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="label"
                stroke="#64748B"
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'var(--font-jetbrains)' }}
                interval={horizonMonths === 36 ? 2 : horizonMonths === 24 ? 1 : 0}
                tickLine={false}
                axisLine={{ stroke: '#1E293B' }}
              />
              <YAxis
                stroke="#64748B"
                tickFormatter={(val: number) => formatCompactMoneyFromUSD(val, currency)}
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'var(--font-jetbrains)' }}
                tickLine={false}
                axisLine={false}
                width={70}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const items = payload as unknown as TrajectoryTooltipPayloadItem[];
                  return (
                    <div className="rounded-lg border border-slate-700 bg-[#060913]/95 p-3 shadow-xl backdrop-blur-sm">
                      <div className="mb-2 text-xs font-semibold text-slate-200 font-mono">
                        Month {String(label).replace('M', '')} Cumulative TCO
                      </div>
                      <div className="space-y-1.5">
                        {items.map((entry) => (
                          <div
                            key={entry.dataKey}
                            className="flex items-center justify-between gap-5 text-xs"
                          >
                            <span className="flex items-center gap-2 text-slate-300">
                              <span
                                className="inline-block h-2 w-2 rounded-full"
                                style={{ backgroundColor: entry.color }}
                              />
                              {entry.name}
                            </span>
                            <span className="font-mono font-semibold text-slate-100 tabular-nums">
                              {formatMoneyFromUSD(entry.value, currency)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                iconType="circle"
              />
              <ReferenceLine
                x={`M${infiniraLaunchMonthIndex}`}
                stroke="#06B6D4"
                strokeDasharray="4 4"
                strokeOpacity={0.75}
                label={{
                  value: `Infinira Live (${infinira.totalLaunchWeeks}w)`,
                  position: 'insideTopLeft',
                  fill: '#22D3EE',
                  fontSize: 10,
                }}
              />
              <ReferenceLine
                x={`M${targetMonthIndex}`}
                stroke="#6366F1"
                strokeDasharray="3 3"
                strokeOpacity={0.65}
                label={{
                  value: `Target (${targetDeadlineWeeks}w)`,
                  position: 'insideTopRight',
                  fill: '#A5B4FC',
                  fontSize: 10,
                }}
              />
              {inHouseLaunchMonthRaw <= horizonMonths && (
                <ReferenceLine
                  x={`M${Math.max(1, inHouseLaunchMonthRaw)}`}
                  stroke="#EF4444"
                  strokeDasharray="4 4"
                  strokeOpacity={0.65}
                  label={{
                    value: `In-House Live (${inHouse.totalLaunchWeeks}w)`,
                    position: 'insideBottomRight',
                    fill: '#FCA5A5',
                    fontSize: 10,
                  }}
                />
              )}
              <Line
                type="monotone"
                dataKey="inHouseCumulativeUSD"
                name="Build In-House"
                stroke="#EF4444"
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: '#EF4444' }}
              />
              <Line
                type="monotone"
                dataKey="saasCumulativeUSD"
                name="Off-the-Shelf SaaS"
                stroke="#F59E0B"
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: '#F59E0B' }}
              />
              <Line
                type="monotone"
                dataKey="infiniraCumulativeUSD"
                name="Infinira Unified System"
                stroke="#06B6D4"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 5, fill: '#06B6D4' }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={anatomyData}
              margin={{ top: 16, right: 16, left: 6, bottom: 8 }}
              barSize={58}
            >
              <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="path"
                stroke="#64748B"
                tick={{ fill: '#E2E8F0', fontSize: 12, fontWeight: 500 }}
                tickLine={false}
                axisLine={{ stroke: '#1E293B' }}
              />
              <YAxis
                stroke="#64748B"
                tickFormatter={(val: number) => formatCompactMoneyFromUSD(val, currency)}
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'var(--font-jetbrains)' }}
                tickLine={false}
                axisLine={false}
                width={70}
              />
              <Tooltip
                cursor={{ fill: 'rgba(30, 41, 59, 0.35)' }}
                content={({ active, payload, label }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const row = anatomyData.find((d) => d.path === label);
                  return (
                    <div className="rounded-lg border border-slate-700 bg-[#060913]/95 p-3 shadow-xl">
                      <div className="mb-2 text-xs font-semibold text-slate-100">
                        {String(label)} ({horizonMonths}-Mo Cost Anatomy)
                      </div>
                      <div className="space-y-1.5 text-xs">
                        {payload.map((entry) => (
                          <div
                            key={String(entry.dataKey)}
                            className="flex items-center justify-between gap-5"
                          >
                            <span className="flex items-center gap-2 text-slate-300">
                              <span
                                className="inline-block h-2 w-2 rounded-sm"
                                style={{ backgroundColor: entry.color }}
                              />
                              {entry.name}
                            </span>
                            <span className="font-mono font-semibold text-slate-100 tabular-nums">
                              {formatMoneyFromUSD(Number(entry.value ?? 0), currency)}
                            </span>
                          </div>
                        ))}
                        {row && (
                          <div className="mt-2 flex items-center justify-between gap-5 border-t border-slate-800 pt-1.5 font-semibold">
                            <span className="text-slate-200">Total TCO</span>
                            <span className="font-mono text-cyan-300 tabular-nums">
                              {formatMoneyFromUSD(row.total, currency)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Bar
                dataKey="direct"
                stackId="tco"
                name="Direct Build / Platform / License"
                fill="#06B6D4"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="overhead"
                stackId="tco"
                name="Maintenance / iPaaS & Workaround Tax"
                fill="#F59E0B"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="delay"
                stackId="tco"
                name="Deadline Miss Opportunity Penalty"
                fill="#EF4444"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
