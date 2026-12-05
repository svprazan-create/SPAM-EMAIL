import React from 'react';
import { Lock, ShieldCheck, EyeOff, Server, FileCode, KeyRound, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const SecurityPrivacyPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Lock className="w-6 h-6 text-sky-400" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Security & Data Privacy Framework
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          How MailGuard protects email payloads, handles API security, and ensures data confidentiality.
        </p>
      </div>

      {/* Grid of Security Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center">
            <EyeOff className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-200 text-base">In-Memory Payload Analysis</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Email content submitted for analysis is processed strictly in-memory during inference. Raw body text is never stored in permanent persistent logs or sent to external advertising third parties.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center">
            <FileCode className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-200 text-base">API Input Validation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            All REST API endpoints enforce strict schema validation to prevent injection attacks, buffer overruns, or malformed payload execution.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center justify-center">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-200 text-base">Zero Credential Exposure</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Sensitive user credentials, API keys, and environment variables are safeguarded on the server-side environment. No secret tokens are exposed to client browser bundles.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-950 text-amber-400 border border-amber-800 flex items-center justify-center">
            <KeyRound className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-200 text-base">Protected Dashboard Ready</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            The REST backend is structured to seamlessly integrate OAuth 2.0 or JWT session authentication for restricted enterprise team access.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-200 text-base">Transport Layer Security</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            All client-server communications are encrypted in transit using HTTPS / TLS 1.3 encryption protocols.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-950 text-purple-400 border border-purple-800 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-200 text-base">Realistic Security Claims</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            MailGuard provides probabilistic NLP threat scoring. It is designed to assist security teams as part of a defense-in-depth email security strategy.
          </p>
        </div>
      </div>

      {/* Compliance Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Security & Compliance Statement</span>
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
          MailGuard treats user data privacy with the highest priority. When testing email messages through our system, content is evaluated strictly for lexical and structural threat indicators. Users can clear their local prediction history log at any time with a single click.
        </p>
      </div>
    </div>
  );
};
