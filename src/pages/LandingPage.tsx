import React from 'react';
import {
  ShieldCheck,
  ArrowRight,
  BarChart3,
  Lock,
  Cpu,
  Zap,
  CheckCircle2,
  AlertTriangle,
  FileSearch,
  Database,
  Layers,
  Sparkles,
  Server
} from 'lucide-react';

interface LandingPageProps {
  setActiveTab: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-950/80 border border-sky-800/80 text-sky-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Cybersecurity Email Threat Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Detect Spam Before It Reaches Your Inbox.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Analyze suspicious emails using intelligent NLP-based classification and identify spam, phishing attempts, and legitimate messages in seconds.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-950/60 active:scale-[0.98]"
              >
                <span>Analyze an Email</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 font-semibold text-sm transition-all active:scale-[0.98]"
              >
                <BarChart3 className="w-4 h-4 text-sky-400" />
                <span>View Analytics</span>
              </button>
            </div>

            {/* Key Value Props Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>96.5% Model Accuracy</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Sub-25ms Inference</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>In-Memory Safe Analysis</span>
              </div>
            </div>
          </div>

          {/* Hero Right Graphic Panel */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
              {/* Terminal / Monitor Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="text-xs font-mono text-slate-400 ml-2">mailguard-engine // live status</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">
                  ONLINE
                </span>
              </div>

              {/* Simulated Threat Analysis Graphic */}
              <div className="space-y-3 font-mono text-xs">
                {/* Sample Log 1 */}
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 space-y-1">
                  <div className="flex justify-between items-center text-slate-400 text-[11px]">
                    <span>INSPECTING: "INVOICE OVERDUE #9821..."</span>
                    <span className="text-red-400 font-bold">SPAM DETECTED</span>
                  </div>
                  <div className="text-slate-300 text-[11px]">
                    TF-IDF Keywords: <span className="text-red-400">invoice, overdue, click_here</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                    <div className="bg-red-500 h-full w-[96.8%]"></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 pt-0.5">
                    <span>Confidence: 96.8%</span>
                    <span>Risk Level: HIGH</span>
                  </div>
                </div>

                {/* Sample Log 2 */}
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 space-y-1">
                  <div className="flex justify-between items-center text-slate-400 text-[11px]">
                    <span>INSPECTING: "Q3 Product Roadmap Review..."</span>
                    <span className="text-emerald-400 font-bold">LEGITIMATE</span>
                  </div>
                  <div className="text-slate-300 text-[11px]">
                    Context: <span className="text-emerald-400">roadmap, team_sprint, agenda</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                    <div className="bg-emerald-500 h-full w-[98.2%]"></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 pt-0.5">
                    <span>Confidence: 98.2%</span>
                    <span>Risk Level: LOW</span>
                  </div>
                </div>
              </div>

              {/* Action Banner inside Graphic */}
              <div className="p-3 rounded-lg bg-sky-950/40 border border-sky-900/60 flex items-center justify-between">
                <span className="text-xs text-sky-300 font-medium">Ready to test your email content?</span>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="text-xs font-semibold px-3 py-1.5 rounded bg-sky-600 text-white hover:bg-sky-500 transition-colors"
                >
                  Start Analysis
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="p-2 space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">96.5%</span>
              <span className="text-xs text-slate-400 block font-medium">Model Classification Accuracy</span>
            </div>
            <div className="p-2 space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-sky-400 font-mono">&lt; 25ms</span>
              <span className="text-xs text-slate-400 block font-medium">Average Inference Speed</span>
            </div>
            <div className="p-2 space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-indigo-400 font-mono">500+</span>
              <span className="text-xs text-slate-400 block font-medium">TF-IDF N-Gram Tokens</span>
            </div>
            <div className="p-2 space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono">100%</span>
              <span className="text-xs text-slate-400 block font-medium">Data Privacy & In-Memory</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">Process Pipeline</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How MailGuard Detects Spam</h2>
          <p className="text-sm text-slate-400">
            A multi-stage machine learning and natural language processing pipeline engineered for high precision email classification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center font-mono font-bold text-sm">
              01
            </div>
            <h3 className="font-bold text-slate-200 text-sm">Text Normalization</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Strips formatting noise, extracts links, measures capitalization ratios, and normalizes character encoding.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center font-mono font-bold text-sm">
              02
            </div>
            <h3 className="font-bold text-slate-200 text-sm">Tokenization & TF-IDF</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Filters English stopwords and computes Term Frequency-Inverse Document Frequency scores across n-gram phrases.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center font-mono font-bold text-sm">
              03
            </div>
            <h3 className="font-bold text-slate-200 text-sm">Naive Bayes Inference</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Evaluates log-likelihood probabilities across trained spam vs ham document distributions with Laplace smoothing.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center font-mono font-bold text-sm">
              04
            </div>
            <h3 className="font-bold text-slate-200 text-sm">Risk & Indicator Output</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Combines ML confidence scores with cybersecurity heuristic triggers to generate actionable risk levels and reasons.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">Capabilities</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Engineered for Cybersecurity Standards</h2>
          <p className="text-sm text-slate-400">
            Built to deliver explainable, audit-ready threat classification rather than opaque black-box predictions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-200 text-base">Real-Time NLP Classification</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Evaluates subject lines, message bodies, and sender metadata in milliseconds using server-side TF-IDF vectorization.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center">
              <FileSearch className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-200 text-base">Explainable Threat Reasons</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every prediction is accompanied by explicit threat indicators, capitalization ratios, embedded link counts, and key vocabulary tags.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-200 text-base">Audit Analytics & History</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Track prediction trends over time, inspect historical evaluation results, filter by risk level, and export evaluation data.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Stack Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <h2 className="text-xl font-bold text-white">Full-Stack Technology Stack</h2>
              <p className="text-xs text-slate-400 mt-1">
                Robust architecture built on proven web and machine learning standards.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('model')}
              className="text-xs font-semibold px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 w-fit"
            >
              View Model Insights Page
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block">Frontend</span>
              <span className="text-slate-200 font-bold block">React 19 & Tailwind</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block">Backend API</span>
              <span className="text-slate-200 font-bold block">Node Express REST</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block">NLP Engine</span>
              <span className="text-slate-200 font-bold block">TF-IDF Vectorizer</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block">ML Model</span>
              <span className="text-slate-200 font-bold block">Naive Bayes Log-Odds</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block">Persistence</span>
              <span className="text-slate-200 font-bold block">JSON / Local Store</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-indigo-950 border border-sky-900/60 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-2xl font-extrabold text-white">Protect Your Communication Workflow</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Try analyzing a suspicious email or test our pre-loaded phishing samples now.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('dashboard')}
            className="px-6 py-3.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-all shrink-0 shadow-lg"
          >
            Open Spam Analyzer
          </button>
        </div>
      </section>
    </div>
  );
};
