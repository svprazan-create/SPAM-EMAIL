import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  RotateCcw,
  Send,
  Loader2,
  Sparkles,
  AlertCircle,
  FileText,
  Mail,
  User,
  CheckCircle2
} from 'lucide-react';
import { analyzeEmail, getSampleEmails } from '../services/api';
import { PredictionResult, SampleEmail } from '../types';
import { ResultCard } from '../components/ResultCard';

export const DashboardPage: React.FC = () => {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [samples, setSamples] = useState<SampleEmail[]>([]);

  useEffect(() => {
    getSampleEmails()
      .then(setSamples)
      .catch((err) => console.warn('Could not load sample emails:', err));
  }, []);

  // Word and character counts
  const charCount = subject.length + body.length;
  const wordCount = (subject + ' ' + body).trim().split(/\s+/).filter(Boolean).length;

  const handleClear = () => {
    setSubject('');
    setBody('');
    setSenderEmail('');
    setResult(null);
    setError(null);
  };

  const handleLoadSample = (sample: SampleEmail) => {
    setSubject(sample.subject);
    setBody(sample.body);
    setSenderEmail(sample.senderEmail);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!subject.trim() && !body.trim()) {
      setError('Please enter an email subject or body content to analyze.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await analyzeEmail({
        subject: subject.trim(),
        body: body.trim(),
        senderEmail: senderEmail.trim()
      });
      setResult(res);
      // Scroll smoothly down to result
      setTimeout(() => {
        const el = document.getElementById('analysis-result-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(err.message || 'Failed to complete analysis. Please verify server connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-sky-400" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Email Spam Analyzer
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Submit email text to run NLP preprocessing, TF-IDF vectorization, and Naive Bayes threat classification.
          </p>
        </div>

        {/* Quick Sample Presets */}
        {samples.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Load Preset:</span>
            </span>
            {samples.slice(0, 4).map((sample) => (
              <button
                key={sample.id}
                onClick={() => handleLoadSample(sample)}
                className={`text-xs px-2.5 py-1 rounded-md border font-medium transition-colors ${
                  sample.expectedResult === 'SPAM'
                    ? 'bg-red-950/40 text-red-300 border-red-800/60 hover:bg-red-900/50'
                    : 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60 hover:bg-emerald-900/50'
                }`}
                title={sample.title}
              >
                {sample.title.split(':')[0]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Input Form Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12">
          <form onSubmit={handleAnalyze} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            {/* Sender & Subject Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Sender Email (Optional) */}
              <div className="md:col-span-4 space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>Sender Email Address <span className="text-slate-500 font-normal">(Optional)</span></span>
                </label>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="e.g. security-alert@account-verify.xyz"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-sky-500 transition-colors font-mono"
                />
              </div>

              {/* Email Subject */}
              <div className="md:col-span-8 space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>Email Subject Line</span>
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. URGENT: Your PayPal account has been suspended"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>
            </div>

            {/* Email Body */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  <span>Email Body Content</span>
                </label>
                <div className="text-[11px] text-slate-400 font-mono">
                  <span>{wordCount} words</span> • <span>{charCount} characters</span>
                </div>
              </div>
              <textarea
                rows={7}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Paste full email body text here..."
                className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-sky-500 transition-colors leading-relaxed font-sans"
              />
            </div>

            {/* Error Message if Any */}
            {error && (
              <div className="p-3.5 rounded-lg bg-red-950/80 border border-red-800 text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Form Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Fields</span>
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-semibold text-xs transition-all shadow-md shadow-sky-950/50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing NLP Features...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Analyze Email</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Analysis Result Output Section */}
      {result && (
        <div id="analysis-result-section" className="pt-4">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Classification Result</h2>
          </div>
          <ResultCard result={result} onAnalyzeAnother={handleClear} />
        </div>
      )}
    </div>
  );
};
