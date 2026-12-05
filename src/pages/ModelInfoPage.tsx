import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2,
  Database,
  BarChart2,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  RefreshCw,
  Terminal
} from 'lucide-react';
import { getModelInfo } from '../services/api';
import { ModelMetrics } from '../types';

export const ModelInfoPage: React.FC = () => {
  const [modelData, setModelData] = useState<{
    modelName: string;
    architecture: string;
    version: string;
    metrics: ModelMetrics;
  } | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getModelInfo()
      .then(setModelData)
      .catch((err) => console.error('Error loading model info:', err))
      .finally(() => setLoading(false));
  }, []);

  const pipelineSteps = [
    {
      num: '01',
      title: 'Email Input Ingestion',
      desc: 'Raw email subject line, body text, and sender metadata are accepted via REST payload.'
    },
    {
      num: '02',
      title: 'Text Preprocessing',
      desc: 'Lowercasing, Link & URL extraction, uppercase character density check, and special symbol normalization.'
    },
    {
      num: '03',
      title: 'Tokenization & Stopwords',
      desc: 'Alphanumeric regex tokenization removing common English stopwords (e.g. "the", "and", "is").'
    },
    {
      num: '04',
      title: 'TF-IDF Vectorization',
      desc: 'Converts tokens into TF-IDF term weight vectors using Inverse Document Frequency log scaling.'
    },
    {
      num: '05',
      title: 'Naive Bayes Classification',
      desc: 'Multinomial Naive Bayes evaluates class prior probabilities P(Spam) vs P(Ham) with Laplace smoothing.'
    },
    {
      num: '06',
      title: 'Probability & Risk Output',
      desc: 'Normalizes log-odds probabilities to confidence percentages and computes threat risk level badges.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-sky-400" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Model Insights & ML Architecture
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Technical pipeline breakdown, feature vectorization methodology, and live classification benchmarks.
          </p>
        </div>

        {modelData && (
          <div className="flex items-center gap-2 text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{modelData.version}</span>
          </div>
        )}
      </div>

      {/* Model Performance Metrics Cards */}
      {modelData && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-sky-400" />
            <span>Model Evaluation Benchmarks</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-1">
              <span className="text-xs text-slate-400 uppercase font-semibold">Model Accuracy</span>
              <div className="text-3xl font-extrabold font-mono text-emerald-400">
                {(modelData.metrics.accuracy * 100).toFixed(1)}%
              </div>
              <span className="text-[10px] text-slate-500">Overall correctness rate</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-1">
              <span className="text-xs text-slate-400 uppercase font-semibold">Precision</span>
              <div className="text-3xl font-extrabold font-mono text-sky-400">
                {(modelData.metrics.precision * 100).toFixed(1)}%
              </div>
              <span className="text-[10px] text-slate-500">Low false-positive rate</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-1">
              <span className="text-xs text-slate-400 uppercase font-semibold">Recall Sensitivity</span>
              <div className="text-3xl font-extrabold font-mono text-indigo-400">
                {(modelData.metrics.recall * 100).toFixed(1)}%
              </div>
              <span className="text-[10px] text-slate-500">Spam threat detection rate</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-1">
              <span className="text-xs text-slate-400 uppercase font-semibold">F1 Benchmark Score</span>
              <div className="text-3xl font-extrabold font-mono text-amber-400">
                {(modelData.metrics.f1Score * 100).toFixed(1)}%
              </div>
              <span className="text-[10px] text-slate-500">Harmonic mean precision/recall</span>
            </div>
          </div>
        </div>
      )}

      {/* NLP Pipeline Visual Flowchart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
        <div className="space-y-1 border-b border-slate-800 pb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-400" />
            <span>End-to-End NLP & ML Pipeline Architecture</span>
          </h2>
          <p className="text-xs text-slate-400">
            How an incoming raw email message is transformed and analyzed step-by-step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pipelineSteps.map((step, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-sky-400 bg-sky-950 border border-sky-800 px-2 py-0.5 rounded">
                  STEP {step.num}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Stage {idx + 1}/6</span>
              </div>
              <h3 className="font-bold text-slate-200 text-sm pt-1">{step.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Methodology Explanations & Confusion Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Methodology Text Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>Core Algorithm & Technical Mechanics</span>
            </h3>

            <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
              <div className="space-y-1">
                <h4 className="font-bold text-slate-200 text-sm">1. TF-IDF Feature Extraction</h4>
                <p>
                  Term Frequency-Inverse Document Frequency (TF-IDF) evaluates how important a word is to a document relative to a corpus.
                  TF measures frequency within the current email body, while IDF penalizes generic terms present across all emails.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-slate-200 text-sm">2. Multinomial Naive Bayes</h4>
                <p>
                  Our server classifier computes log-likelihood probabilities across class priors with Laplace smoothing ($\alpha = 1.0$).
                  By evaluating log sums instead of direct multiplications, numerical underflow is eliminated.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-slate-200 text-sm">3. Cybersecurity Heuristic Layer</h4>
                <p>
                  Raw ML probabilities are enriched with structural features: uppercase text density, suspicious TLD extensions (e.g. <code>.xyz</code>, <code>.top</code>), embedded link density, and known spam trigger phrases.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Confusion Matrix & Vocabulary Features */}
        <div className="lg:col-span-5 space-y-6">
          {modelData && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span>Confusion Matrix Benchmark</span>
              </h3>

              <div className="grid grid-cols-2 gap-3 text-center text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800/80 space-y-1">
                  <span className="text-[10px] text-emerald-400 uppercase block font-semibold">True Positives</span>
                  <span className="text-xl font-bold text-emerald-300">
                    {modelData.metrics.confusionMatrix.truePositive}
                  </span>
                  <span className="text-[10px] text-slate-400 block">Correct Spam Flags</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">False Positives</span>
                  <span className="text-xl font-bold text-slate-200">
                    {modelData.metrics.confusionMatrix.falsePositive}
                  </span>
                  <span className="text-[10px] text-slate-400 block">False Alarms</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">False Negatives</span>
                  <span className="text-xl font-bold text-slate-200">
                    {modelData.metrics.confusionMatrix.falseNegative}
                  </span>
                  <span className="text-[10px] text-slate-400 block">Missed Spam</span>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800/80 space-y-1">
                  <span className="text-[10px] text-emerald-400 uppercase block font-semibold">True Negatives</span>
                  <span className="text-xl font-bold text-emerald-300">
                    {modelData.metrics.confusionMatrix.trueNegative}
                  </span>
                  <span className="text-[10px] text-slate-400 block">Correct Legitimate Flags</span>
                </div>
              </div>

              {/* Training Corpus Stat */}
              <div className="pt-2 text-[11px] text-slate-400 flex justify-between border-t border-slate-800">
                <span>Total Training Samples: <strong className="text-slate-200">{modelData.metrics.totalTrainingSamples}</strong></span>
                <span>Vocabulary Tokens: <strong className="text-slate-200">{modelData.metrics.vocabularySize}</strong></span>
              </div>
            </div>
          )}

          {/* Top Vocabulary Weight List */}
          {modelData && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Top Spam Vocabulary Weights</span>
              </h3>

              <div className="space-y-2 text-xs font-mono">
                {modelData.metrics.topSpamFeatures.slice(0, 6).map((feat, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-red-300">{feat.feature}</span>
                    <span className="text-slate-400 font-bold">+{feat.weight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
