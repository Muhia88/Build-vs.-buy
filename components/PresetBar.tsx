'use client';

import React from 'react';
import {
  CURRENCIES,
  CurrencyCode,
  EXECUTIVE_PRESETS,
  HorizonMonths,
  PresetId,
} from '@/lib/tco-engine';

interface PresetBarProps {
  activePreset: PresetId | null;
  horizonMonths: HorizonMonths;
  currency: CurrencyCode;
  onSelectPreset: (presetId: PresetId) => void;
  onChangeHorizon: (horizon: HorizonMonths) => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
}

const HORIZONS: HorizonMonths[] = [12, 24, 36];
const CURRENCY_ORDER: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'KES'];

export default function PresetBar({
  activePreset,
  horizonMonths,
  currency,
  onSelectPreset,
  onChangeHorizon,
  onChangeCurrency,
}: PresetBarProps) {
  return (
    <section
      aria-label="Scenario Presets and Modeling Horizon"
      className="rounded-xl border border-slate-800 bg-[#0B1120] p-4 sm:p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)]"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1 min-w-0">
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-400">
              Executive Scenario Presets
            </span>
            {activePreset === null && (
              <span className="text-xs font-medium text-indigo-400">
                Custom modeled scope
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {EXECUTIVE_PRESETS.map((preset) => {
              const isSelected = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPreset(preset.id)}
                  className={`group text-left rounded-lg border px-3.5 py-2.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isSelected
                      ? 'border-cyan-500/70 bg-cyan-500/10 text-slate-50'
                      : 'border-slate-800 bg-[#060913]/60 text-slate-300 hover:border-slate-700 hover:bg-slate-900/80'
                  }`}
                >
                  <div className="text-sm font-semibold leading-snug text-slate-100 truncate">
                    {preset.title}
                  </div>
                  <div
                    className={`mt-0.5 text-xs tabular-nums ${
                      isSelected ? 'text-cyan-300' : 'text-slate-400'
                    }`}
                  >
                    {preset.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-4 pt-2 border-t border-slate-800/80 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5 shrink-0">
          <div>
            <div className="mb-2 text-xs font-medium text-slate-400">
              Evaluation Horizon
            </div>
            <div
              role="group"
              aria-label="Evaluation Horizon"
              className="inline-flex items-center rounded-lg border border-slate-800 bg-[#060913] p-1"
            >
              {HORIZONS.map((h) => {
                const active = horizonMonths === h;
                return (
                  <button
                    key={h}
                    type="button"
                    onClick={() => onChangeHorizon(h)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {h} Months
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs font-medium text-slate-400">
              Currency
            </div>
            <div
              role="group"
              aria-label="Currency Switcher"
              className="inline-flex items-center rounded-lg border border-slate-800 bg-[#060913] p-1"
            >
              {CURRENCY_ORDER.map((code) => {
                const active = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeCurrency(code)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-slate-800 text-cyan-300 border border-slate-700'
                        : 'text-slate-400 hover:text-slate-100 border border-transparent'
                    }`}
                  >
                    {CURRENCIES[code].label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
