import React from 'react';
import { ShieldCheck, Cpu, Database, Server, ExternalLink } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand info */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">MailGuard</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            Enterprise-grade email threat analysis powered by Natural Language Processing and Multinomial Naive Bayes classification.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>REST API Active • 100% Uptime</span>
          </div>
        </div>

        {/* Navigation links */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Quick Navigation</h3>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => setActiveTab('landing')} className="hover:text-sky-400 transition-colors">
                Home Overview
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('dashboard')} className="hover:text-sky-400 transition-colors">
                Email Spam Analyzer
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('analytics')} className="hover:text-sky-400 transition-colors">
                Analytics & History
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('model')} className="hover:text-sky-400 transition-colors">
                Model Insights & Pipeline
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('security')} className="hover:text-sky-400 transition-colors">
                Security & Privacy Policy
              </button>
            </li>
          </ul>
        </div>

        {/* Machine Learning Specs */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">ML Architecture</h3>
          <ul className="space-y-2 text-xs text-slate-400">
            <li className="flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-sky-400" />
              <span>TF-IDF Vectorizer (500+ N-Grams)</span>
            </li>
            <li className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-sky-400" />
              <span>Multinomial Naive Bayes</span>
            </li>
            <li className="flex items-center gap-2">
              <Server className="w-3.5 h-3.5 text-sky-400" />
              <span>FastAPI / Express REST Pipeline</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Real-Time Heuristic Rule Engine</span>
            </li>
          </ul>
        </div>

        {/* Disclaimer & Compliance */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Security & Privacy</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            All submitted email content is processed strictly in-memory during analysis. No confidential passwords, credentials, or personal identifying data are exposed to external third-party servers.
          </p>
          <div className="pt-2">
            <span className="text-[11px] text-slate-500">© 2026 MailGuard System. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
