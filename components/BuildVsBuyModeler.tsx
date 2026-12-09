'use client';

import React, { useCallback, useMemo, useState, useSyncExternalStore } from 'react';
import { Check, FileDown, Link2 } from 'lucide-react';
import {
  CurrencyCode,
  DEFAULT_INPUTS,
  detectActivePreset,
  EXECUTIVE_PRESETS,
  HorizonMonths,
  ModelInputs,
  parseInputsFromQuery,
  PresetId,
  runTcoSimulation,
  sanitizeInputs,
  serializeInputsToQuery,
} from '@/lib/tco-engine';
import Navbar from '@/components/Navbar';
import PresetBar from '@/components/PresetBar';
import ControlPanel from '@/components/ControlPanel';
import WinnerCards from '@/components/WinnerCards';
import TcoCharts from '@/components/TcoCharts';
import ExecutiveScorecard from '@/components/ExecutiveScorecard';
import PrintMemo from '@/components/PrintMemo';
import BookDemoModal from '@/components/BookDemoModal';
import Footer from '@/components/Footer';

const URL_SYNC_EVENT = 'infinira:urlchange';

function subscribeUrlSearch(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('popstate', callback);
  window.addEventListener(URL_SYNC_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(URL_SYNC_EVENT, callback);
  };
}

function getUrlSearchSnapshot() {
  if (typeof window === 'undefined') return '';
  return window.location.search;
}

function getUrlSearchServerSnapshot() {
  return '';
}

function writeUrlInputs(nextInputs: ModelInputs) {
  if (typeof window === 'undefined') return;
  const qs = serializeInputsToQuery(nextInputs);
  const nextUrl = `${window.location.pathname}?${qs}`;
  window.history.replaceState(null, '', nextUrl);
  window.dispatchEvent(new Event(URL_SYNC_EVENT));
}

export default function BuildVsBuyModeler() {
  const search = useSyncExternalStore(
    subscribeUrlSearch,
    getUrlSearchSnapshot,
    getUrlSearchServerSnapshot
  );

  const inputs = useMemo(
    () => (search ? parseInputsFromQuery(search) : DEFAULT_INPUTS),
    [search]
  );

  const [copied, setCopied] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const simulation = useMemo(() => runTcoSimulation(inputs), [inputs]);
  const activePreset = useMemo(() => detectActivePreset(inputs), [inputs]);

  const handleUpdate = useCallback(
    (patch: Partial<ModelInputs>) => {
      writeUrlInputs(sanitizeInputs({ ...inputs, ...patch }));
    },
    [inputs]
  );

  const handleSelectPreset = useCallback(
    (presetId: PresetId) => {
      const preset = EXECUTIVE_PRESETS.find((p) => p.id === presetId);
      if (!preset) return;
      writeUrlInputs(
        sanitizeInputs({
          ...preset.inputs,
          horizonMonths: inputs.horizonMonths,
          currency: inputs.currency,
        })
      );
    },
    [inputs.horizonMonths, inputs.currency]
  );

  const handleResetDefault = useCallback(() => {
    writeUrlInputs(DEFAULT_INPUTS);
  }, []);

  const handleChangeHorizon = useCallback(
    (horizonMonths: HorizonMonths) => {
      writeUrlInputs({ ...inputs, horizonMonths });
    },
    [inputs]
  );

  const handleChangeCurrency = useCallback(
    (currency: CurrencyCode) => {
      writeUrlInputs({ ...inputs, currency });
    },
    [inputs]
  );

  const handleCopyLink = useCallback(async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2800);
  }, []);

  const handlePrintMemo = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }, []);

  return (
    <>
      <div className="min-h-screen bg-[#060913] text-slate-50 relative print:hidden">
        {/* Subtle masked cyber-grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 cyber-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_82%)]"
        />

        <Navbar onBookDemo={() => setDemoModalOpen(true)} />

        <main className="relative mx-auto max-w-[1380px] px-4 pt-7 pb-10 sm:px-6 lg:px-8">
          {/* Executive Hero Header + Share/Export Actions */}
          <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="text-xs font-medium tracking-wide text-cyan-400">
                The Infinite Era · Digitalizing Systems. Innervating Worlds.
              </div>
              <h1 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-slate-50 leading-tight [text-wrap:balance]">
                Build In-House vs. Rigid SaaS vs. Infinira TCO Modeler
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 max-w-2xl">
                Compare 12–36 month Total Cost of Ownership, hiring lag, and per-seat SaaS bloat against Infinira’s 4–8 week bespoke systems powered by our 70% pre-built core architecture.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-500/60 hover:text-cyan-300 whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Link Copied for LinkedIn
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5 text-cyan-400" />
                    Copy Comparison Link
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrintMemo}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap cursor-pointer"
              >
                <FileDown className="h-3.5 w-3.5 text-indigo-400" />
                Download CFO Decision Memo (PDF)
              </button>
            </div>
          </div>

          {/* 3 Instant Presets + Horizon + Currency Bar */}
          <div className="mb-6">
            <PresetBar
              activePreset={activePreset}
              horizonMonths={inputs.horizonMonths}
              currency={inputs.currency}
              onSelectPreset={handleSelectPreset}
              onChangeHorizon={handleChangeHorizon}
              onChangeCurrency={handleChangeCurrency}
            />
          </div>

          {/* 12-Column Executive Workspace */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <ControlPanel
                inputs={inputs}
                onUpdate={handleUpdate}
                onResetDefault={handleResetDefault}
              />
            </div>

            <div className="lg:col-span-8 space-y-6 min-w-0">
              <WinnerCards inputs={inputs} output={simulation} />
              <TcoCharts inputs={inputs} output={simulation} />
              <ExecutiveScorecard
                inputs={inputs}
                output={simulation}
                onBookDemo={() => setDemoModalOpen(true)}
              />
            </div>
          </div>
        </main>

        <Footer />

        {/* Non-blocking clipboard toast */}
        {copied && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-[#0B1120] px-4 py-2.5 text-xs font-medium text-emerald-300 shadow-xl"
          >
            <Check className="h-4 w-4 text-emerald-400 shrink-0" />
            Comparison link copied — ready to share on LinkedIn.
          </div>
        )}

        <BookDemoModal
          open={demoModalOpen}
          inputs={inputs}
          output={simulation}
          onClose={() => setDemoModalOpen(false)}
          onDownloadMemo={handlePrintMemo}
        />
      </div>

      {/* Dedicated White-Background Print CFO Memo */}
      <PrintMemo inputs={inputs} output={simulation} />
    </>
  );
}
