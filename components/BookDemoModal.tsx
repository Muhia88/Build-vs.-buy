'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileDown, X } from 'lucide-react';
import {
  formatMoneyFromUSD,
  ModelInputs,
  SimulationOutput,
} from '@/lib/tco-engine';

interface BookDemoModalProps {
  open: boolean;
  inputs: ModelInputs;
  output: SimulationOutput;
  onClose: () => void;
  onDownloadMemo: () => void;
}

export default function BookDemoModal({
  open,
  inputs,
  output,
  onClose,
  onDownloadMemo,
}: BookDemoModalProps) {
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const { currency, horizonMonths, targetDeadlineWeeks, users } = inputs;
  const { tier, infinira, savingsVsInHouseUSD, savingsVsSaasUSD } = output;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailTrimmed = workEmail.trim();
    const companyTrimmed = companyName.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed);

    if (!emailValid) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }
    if (companyTrimmed.length < 2) {
      setErrorMsg('Please enter your company or organization name.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060913]/80 backdrop-blur-sm print:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-xl border border-slate-700 bg-[#0B1120] p-6 shadow-2xl">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <div className="pr-8">
              <div className="text-xs font-semibold text-cyan-400">
                Infinira Architecture Scoping
              </div>
              <h2
                id="book-demo-modal-title"
                className="mt-1 font-display text-xl font-bold text-slate-50"
              >
                Book Custom Architecture Consultation
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Your modeled scope is attached below so our principal architects can validate sprint fit in 30 minutes.
              </p>
            </div>

            {/* Pre-filled Modeled Scope Summary */}
            <div className="mt-4 rounded-lg border border-cyan-500/30 bg-[#060913] p-3.5 text-xs tabular-nums">
              <div className="font-semibold text-slate-200">
                Attached TCO Simulation Brief
              </div>
              <div className="mt-2 grid grid-cols-2 gap-y-1.5 gap-x-3 text-slate-400">
                <div>
                  Scope:{' '}
                  <span className="text-slate-100 font-medium">
                    {tier.label} ({users.toLocaleString('en-US')} users)
                  </span>
                </div>
                <div>
                  Deadline:{' '}
                  <span className="text-slate-100 font-medium">
                    {targetDeadlineWeeks}w target ({infinira.totalLaunchWeeks}w sprint)
                  </span>
                </div>
                <div>
                  Saved vs. In-House:{' '}
                  <span className="text-emerald-400 font-mono font-semibold">
                    {formatMoneyFromUSD(savingsVsInHouseUSD, currency)}
                  </span>
                </div>
                <div>
                  Saved vs. SaaS ({horizonMonths}m):{' '}
                  <span className="text-cyan-300 font-mono font-semibold">
                    {formatMoneyFromUSD(savingsVsSaasUSD, currency)}
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
              <div>
                <label
                  htmlFor="scoping-email"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Work Email <span className="text-rose-400">*</span>
                </label>
                <input
                  id="scoping-email"
                  type="email"
                  required
                  placeholder="cfo@company.com"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="scoping-company"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Company Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="scoping-company"
                    type="text"
                    required
                    placeholder="Acme Logistics Group"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="scoping-role"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Role / Title
                  </label>
                  <input
                    id="scoping-role"
                    type="text"
                    placeholder="CFO / CTO / VP Ops"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="scoping-notes"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Target Systems or Bottlenecks (Optional)
                </label>
                <textarea
                  id="scoping-notes"
                  rows={2}
                  placeholder="e.g. Consolidating ERP + approvals + AI agents before Q3..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#060913] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none resize-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {errorMsg}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-lg border border-slate-800 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-[#060913] transition-colors hover:bg-cyan-400 cursor-pointer"
                >
                  Request Scoping Session
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-3 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-slate-50">
              Scoping Brief Logged for {companyName}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 max-w-md mx-auto">
              An Infinira Principal Architect will follow up at{' '}
              <span className="font-mono text-cyan-300">{workEmail}</span> from{' '}
              <span className="font-mono text-slate-100">hello@infinira.org</span> with a tailored{' '}
              {infinira.totalLaunchWeeks}-week sprint blueprint.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  resetAndClose();
                  setTimeout(onDownloadMemo, 120);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#060913] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-cyan-500/60 hover:text-cyan-300 cursor-pointer"
              >
                <FileDown className="h-3.5 w-3.5" />
                Download CFO Decision Memo (PDF)
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-[#060913] transition-colors hover:bg-cyan-400 cursor-pointer"
              >
                Return to Modeler
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
