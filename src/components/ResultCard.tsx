import React from 'react';
import { PredictionResult } from '../types';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Clock,
  Link2,
  Tag,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  BarChart2,
  Lock
} from 'lucide-react';

interface ResultCardProps {
  result: PredictionResult;
  onAnalyzeAnother?: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onAnalyzeAnother }) => {
  const isSpam = result.prediction === 'SPAM';

  // Risk styling
  const riskStyles = {
    HIGH: 'bg-red-950/80 text-red-400 border-red-800',
    MEDIUM: 'bg-amber-950/80 text-amber-400 border-amber-800',
    LOW: 'bg-emerald-950/80 text-emerald-400 border-emerald-800'
  };

  const confidenceColor = isSpam
    ? result.confidence > 90 ? 'bg-red-500' : 'bg-amber-500'
    : 'bg-emerald-500';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl space-y-6">
      {/* Header Banner */}
      <div
        className={`p-5 rounded-xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
          isSpam
            ? 'bg-gradient-to-r from-red-950/90 via-slate-900 to-slate-900 border-red-900/80 text-red-100'
            : 'bg-gradient-to-r from-emerald-950/90 via-slate-900 to-slate-900 border-emerald-900/80 text-emerald-100'
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
              isSpam
                ? 'bg-red-600 text-white shadow-red-950/50'
                : 'bg-emerald-600 text-white shadow-emerald-950/50'
            }`}
          >
            {isSpam ? <ShieldAlert className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
          </div>

          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-extrabold text-2xl tracking-wider uppercase font-mono">
                {result.prediction}
              </span>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border ${riskStyles[result.riskLevel]}`}
              >
                RISK: {result.riskLevel}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              {result.explanation}
            </p>
          </div>
        </div>

        {/* Confidence Meter Badge */}
        <div className="bg-slate-950/80 border border-slate-800 px-5 py-3 rounded-xl flex flex-col items-center min-w-[150px] shrink-0">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            Confidence Score
          </span>
          <span
            className={`text-2xl font-black font-mono ${
              isSpam ? 'text-red-400' : 'text-emerald-400'
            }`}
          >
            {result.confidence}%
          </span>
          {/* Progress bar */}
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
            <div
              className={`h-full ${confidenceColor}`}
              style={{ width: `${result.confidence}%` }}
            />
          </div>
        </div>
      </div>

      {/* Analysis Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Detected Indicators Column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Indicators List */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-sky-400" />
              <span>Detected Threat & Content Indicators</span>
            </h4>

            <div className="space-y-2">
              {result.indicators.length > 0 ? (
                result.indicators.map((ind, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-3"
                  >
                    {ind.type === 'suspicious' && <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />}
                    {ind.type === 'warning' && <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
                    {ind.type === 'positive' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                    {ind.type === 'info' && <HelpCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />}

                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">
                        {ind.label}
                      </span>
                      <span className="text-xs text-slate-400 leading-tight">
                        {ind.description}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic">No suspicious indicators found.</p>
              )}
            </div>
          </div>

          {/* Classification Reasons */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-indigo-400" />
              <span>Classification Analysis Reasons</span>
            </h4>
            <ul className="space-y-1.5 list-disc list-inside text-xs text-slate-300 leading-relaxed">
              {result.reasons.map((reason, i) => (
                <li key={i}>{reason}</li>
              ))}
            </ul>
          </div>

          {/* Detected TF-IDF Keywords */}
          {result.keywords.length > 0 && (
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Tag className="w-4 h-4 text-sky-400" />
                <span>Significant TF-IDF Vocabulary Tokens Detected</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className={`text-xs px-2.5 py-1 rounded-md font-mono border flex items-center gap-1.5 ${
                      kw.category === 'spam'
                        ? 'bg-red-950/60 text-red-300 border-red-800/80'
                        : 'bg-emerald-950/60 text-emerald-300 border-emerald-800/80'
                    }`}
                  >
                    <span>{kw.word}</span>
                    <span className="text-[10px] opacity-75 font-semibold">
                      [{kw.tfidfScore}]
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Email Metadata Stats */}
        <div className="space-y-4">
          <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 pb-2 border-b border-slate-800 flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-400" />
              <span>Email Structure Metadata</span>
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span className="text-slate-400">Total Word Count</span>
                <span className="font-mono text-slate-200 font-semibold">{result.stats.wordCount} words</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span className="text-slate-400">Character Length</span>
                <span className="font-mono text-slate-200 font-semibold">{result.stats.characterCount} chars</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span className="text-slate-400">Embedded Link Count</span>
                <span className={`font-mono font-semibold ${result.stats.linkCount > 0 ? 'text-amber-400' : 'text-slate-200'}`}>
                  {result.stats.linkCount} links
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span className="text-slate-400">Capitalization Ratio</span>
                <span className="font-mono text-slate-200 font-semibold">
                  {(result.stats.uppercaseRatio * 100).toFixed(1)}%
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-slate-800/50">
                <span className="text-slate-400">Spam Trigger Phrases</span>
                <span className={`font-mono font-semibold ${result.stats.suspiciousPhraseCount > 0 ? 'text-red-400' : 'text-slate-200'}`}>
                  {result.stats.suspiciousPhraseCount} found
                </span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Timestamp</span>
                <span className="font-mono text-slate-400 text-[11px]">
                  {new Date(result.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>

          {/* Security Note Box */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/90 text-slate-400 text-xs flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[11px]">
              This evaluation was generated server-side using MailGuard's Multinomial Naive Bayes model. Result is stored locally in your session history.
            </p>
          </div>

          {onAnalyzeAnother && (
            <button
              onClick={onAnalyzeAnother}
              className="w-full py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs transition-colors border border-slate-700 text-center"
            >
              Analyze Another Email
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
