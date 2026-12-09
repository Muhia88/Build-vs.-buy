'use client';

import React, { useState } from 'react';
import { Info, RotateCcw } from 'lucide-react';
import {
  ComplexityTier,
  CURRENCIES,
  convertFromUSD,
  convertToUSD,
  INPUT_BOUNDS,
  ModelInputs,
  TIER_CONFIG,
} from '@/lib/tco-engine';

interface ControlPanelProps {
  inputs: ModelInputs;
  onUpdate: (patch: Partial<ModelInputs>) => void;
  onResetDefault: () => void;
}

interface TooltipButtonProps {
  label: string;
  text: string;
}

function TooltipHint({ label, text }: TooltipButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        aria-label={`Explain ${label}`}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onBlur={() => setOpen(false)}
        className="inline-flex items-center justify-center rounded p-1 text-slate-400 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 cursor-pointer"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {open && (
        <div
          role="tooltip"
          className="absolute left-0 bottom-full z-30 mb-2 w-64 rounded-lg border border-slate-700 bg-[#060913] p-3 text-xs leading-relaxed text-slate-200 shadow-xl"
        >
          {text}
        </div>
      )}
    </div>
  );
}

interface SyncedInputProps {
  id: string;
  label: string;
  tooltip: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  minLabel: string;
  maxLabel: string;
  onChange: (nextVal: number) => void;
}

function SyncedNumberSlider({
  id,
  label,
  tooltip,
  value,
  min,
  max,
  step,
  prefix,
  suffix,
  minLabel,
  maxLabel,
  onChange,
}: SyncedInputProps) {
  const [draft, setDraft] = useState<string>(String(value));
  const [focused, setFocused] = useState(false);

  const commitDraft = (raw: string) => {
    const cleaned = raw.replace(/[^0-9.-]/g, '');
    const parsed = Number(cleaned);
    if (!cleaned || !Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.min(max, Math.max(min, Math.round(parsed)));
    setDraft(String(clamped));
    onChange(clamped);
  };

  return (
    <div className="space-y-2.5 pt-4 border-t border-slate-800/80 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="flex items-center gap-1 text-sm font-medium text-slate-200">
          <span>{label}</span>
          <TooltipHint label={label} text={tooltip} />
        </label>

        <div className="flex items-center rounded-lg border border-slate-700/80 bg-[#060913] px-2.5 py-1.5 focus-within:border-cyan-500">
          {prefix && (
            <span className="mr-1 font-mono text-xs text-slate-400 select-none">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="text"
            inputMode="numeric"
            value={focused ? draft : value.toLocaleString('en-US')}
            onFocus={() => {
              setFocused(true);
              setDraft(String(value));
            }}
            onChange={(e) => {
              const raw = e.target.value;
              setDraft(raw);
              const parsed = Number(raw.replace(/,/g, ''));
              if (raw.trim() !== '' && Number.isFinite(parsed) && parsed >= min && parsed <= max) {
                onChange(Math.round(parsed));
              }
            }}
            onBlur={() => {
              setFocused(false);
              commitDraft(draft);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                commitDraft(draft);
                (e.currentTarget as HTMLInputElement).blur();
              }
            }}
            className="w-24 bg-transparent text-right font-mono text-sm font-semibold text-cyan-300 tabular-nums focus:outline-none"
          />
          {suffix && (
            <span className="ml-1.5 font-mono text-xs text-slate-400 select-none">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <input
        aria-label={`${label} slider`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="infinira-slider"
      />

      <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 tabular-nums">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

const TIER_ORDER: ComplexityTier[] = ['focused', 'core', 'enterprise'];

export default function ControlPanel({
  inputs,
  onUpdate,
  onResetDefault,
}: ControlPanelProps) {
  const currencyCfg = CURRENCIES[inputs.currency];
  const compMinLocal = convertFromUSD(INPUT_BOUNDS.engineerAnnualCompUSD.min, inputs.currency);
  const compMaxLocal = convertFromUSD(INPUT_BOUNDS.engineerAnnualCompUSD.max, inputs.currency);
  const compStepLocal = convertFromUSD(INPUT_BOUNDS.engineerAnnualCompUSD.step, inputs.currency);
  const compValueLocal = convertFromUSD(inputs.engineerAnnualCompUSD, inputs.currency);

  const delayMinLocal = convertFromUSD(INPUT_BOUNDS.monthlyDelayCostUSD.min, inputs.currency);
  const delayMaxLocal = convertFromUSD(INPUT_BOUNDS.monthlyDelayCostUSD.max, inputs.currency);
  const delayStepLocal = convertFromUSD(INPUT_BOUNDS.monthlyDelayCostUSD.step, inputs.currency);
  const delayValueLocal = convertFromUSD(inputs.monthlyDelayCostUSD, inputs.currency);

  const currencyPrefix = inputs.currency === 'KES' ? 'KSh' : currencyCfg.symbol;

  return (
    <aside
      aria-label="Scope and Cost Parameters"
      className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)] lg:sticky lg:top-20"
    >
      <div className="mb-5 flex items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-100">
            Scope & Financial Inputs
          </h2>
          <p className="text-xs text-slate-400">
            Adjust assumptions to recalculate live TCO.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDefault}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060913] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Complexity Tier Selector */}
      <div className="mb-5 space-y-2.5">
        <div className="flex items-center gap-1 text-sm font-medium text-slate-200">
          <span>System Complexity Tier</span>
          <TooltipHint
            label="System Complexity Tier"
            text="Determines required in-house team size (2, 4, or 6 engineers), recruiting lag (6–14 weeks), SaaS configuration effort, and Infinira sprint duration (4–8 weeks)."
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {TIER_ORDER.map((tierId) => {
            const tier = TIER_CONFIG[tierId];
            const active = inputs.complexity === tierId;
            return (
              <button
                key={tierId}
                type="button"
                onClick={() => onUpdate({ complexity: tierId })}
                className={`rounded-lg border px-2.5 py-2 text-center text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-cyan-500 bg-cyan-500/15 text-cyan-300'
                    : 'border-slate-800 bg-[#060913] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {tier.shortLabel}
              </button>
            );
          })}
        </div>
        <p className="text-xs leading-relaxed text-slate-400">
          {TIER_CONFIG[inputs.complexity].description}
        </p>
      </div>

      <div className="space-y-4">
        <SyncedNumberSlider
          id="input-users"
          label="Active End-Users / Seats"
          tooltip="Total internal operators, managers, and external portal seats. Rigid SaaS multiplies recurring licensing per seat (+12%/yr), while Infinira keeps platform pricing flat."
          value={inputs.users}
          min={INPUT_BOUNDS.users.min}
          max={INPUT_BOUNDS.users.max}
          step={INPUT_BOUNDS.users.step}
          suffix="users"
          minLabel="15 users"
          maxLabel="1,500 users"
          onChange={(val) => onUpdate({ users: val })}
        />

        <SyncedNumberSlider
          id="input-deadline"
          label="Target Go-Live Deadline"
          tooltip="Executive launch target in weeks. Any delivery path launching after this target incurs your Monthly Cost of Delay for each overdue month."
          value={inputs.targetDeadlineWeeks}
          min={INPUT_BOUNDS.targetDeadlineWeeks.min}
          max={INPUT_BOUNDS.targetDeadlineWeeks.max}
          step={INPUT_BOUNDS.targetDeadlineWeeks.step}
          suffix="wks"
          minLabel="4 wks"
          maxLabel="52 wks"
          onChange={(val) => onUpdate({ targetDeadlineWeeks: val })}
        />

        <SyncedNumberSlider
          id="input-eng-comp"
          label="Engineer Fully-Loaded Comp"
          tooltip="Annual fully-loaded cost per senior engineer (salary, payroll tax, benefits, DevOps tooling, and management overhead) used to price the In-House build team."
          value={compValueLocal}
          min={compMinLocal}
          max={compMaxLocal}
          step={compStepLocal}
          prefix={currencyPrefix}
          suffix="/yr"
          minLabel={`${currencyPrefix} ${compMinLocal.toLocaleString('en-US')}`}
          maxLabel={`${currencyPrefix} ${compMaxLocal.toLocaleString('en-US')}`}
          onChange={(localVal) =>
            onUpdate({
              engineerAnnualCompUSD: convertToUSD(localVal, inputs.currency),
            })
          }
        />

        <SyncedNumberSlider
          id="input-delay-cost"
          label="Monthly Cost of Delay"
          tooltip="Uncaptured monthly revenue, manual staff hours, or operational leakage incurred each month the new system is delayed past your target deadline."
          value={delayValueLocal}
          min={delayMinLocal}
          max={delayMaxLocal}
          step={delayStepLocal}
          prefix={currencyPrefix}
          suffix="/mo"
          minLabel={`${currencyPrefix} ${delayMinLocal.toLocaleString('en-US')}`}
          maxLabel={`${currencyPrefix} ${delayMaxLocal.toLocaleString('en-US')}`}
          onChange={(localVal) =>
            onUpdate({
              monthlyDelayCostUSD: convertToUSD(localVal, inputs.currency),
            })
          }
        />
      </div>
    </aside>
  );
}
