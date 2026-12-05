import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Search,
  Filter,
  Trash2,
  ShieldAlert,
  ShieldCheck,
  RefreshCw,
  Eye,
  Calendar,
  AlertCircle,
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  AreaChart,
  Area
} from 'recharts';
import { getAnalytics, getPredictionHistory, deleteHistoryItem, clearHistory } from '../services/api';
import { AnalyticsSummary, PredictionResult } from '../types';
import { ResultCard } from '../components/ResultCard';

export const AnalyticsPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [history, setHistory] = useState<PredictionResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterRisk, setFilterRisk] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date' | 'confidence'>('date');
  const [selectedRecord, setSelectedRecord] = useState<PredictionResult | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const loadData = async () => {
    setLoading(true);
    try {
      const [anData, histData] = await Promise.all([
        getAnalytics(),
        getPredictionHistory()
      ]);
      setAnalytics(anData);
      setHistory(histData);
    } catch (err) {
      console.error('Error loading analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Delete this prediction record?')) {
      await deleteHistoryItem(id);
      loadData();
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('Are you sure you want to clear all prediction history?')) {
      await clearHistory();
      loadData();
    }
  };

  // Filter & Search Logic
  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.senderEmail && item.senderEmail.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.body.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType =
      filterType === 'ALL' || item.prediction === filterType;

    const matchesRisk =
      filterRisk === 'ALL' || item.riskLevel === filterRisk;

    return matchesSearch && matchesType && matchesRisk;
  });

  // Sorting
  filteredHistory.sort((a, b) => {
    if (sortBy === 'confidence') {
      return b.confidence - a.confidence;
    }
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  // Pagination
  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage) || 1;
  const paginatedItems = filteredHistory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Donut chart data
  const pieData = analytics
    ? [
        { name: 'Spam Detected', value: analytics.spamDetected, color: '#ef4444' },
        { name: 'Legitimate', value: analytics.legitimateEmails, color: '#10b981' }
      ]
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sky-400" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Analytics & Detection History
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            System performance statistics, confidence distributions, and historic classification records.
          </p>
        </div>

        <button
          onClick={loadData}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-colors w-fit"
        >
          <RefreshCw className="w-3.5 h-3.5 text-sky-400" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Top Stat Cards */}
      {analytics && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Scanned</span>
            <div className="text-2xl font-bold font-mono text-white">{analytics.totalAnalyzed}</div>
            <span className="text-[10px] text-slate-500">Recorded sessions</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
            <span className="text-[11px] font-semibold text-red-400 uppercase tracking-wider">Spam Threats</span>
            <div className="text-2xl font-bold font-mono text-red-400">{analytics.spamDetected}</div>
            <span className="text-[10px] text-slate-500">Flagged messages</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
            <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">Legitimate</span>
            <div className="text-2xl font-bold font-mono text-emerald-400">{analytics.legitimateEmails}</div>
            <span className="text-[10px] text-slate-500">Clean messages</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
            <span className="text-[11px] font-semibold text-sky-400 uppercase tracking-wider">Spam Rate</span>
            <div className="text-2xl font-bold font-mono text-sky-400">{analytics.spamRate}%</div>
            <span className="text-[10px] text-slate-500">Of total messages</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
            <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider">Avg Confidence</span>
            <div className="text-2xl font-bold font-mono text-indigo-400">{analytics.avgConfidence}%</div>
            <span className="text-[10px] text-slate-500">Model certainty</span>
          </div>
        </div>
      )}

      {/* Visual Analytics Charts Grid */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Chart 1: Donut Distribution */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-sky-400" />
              <span>Spam vs Legitimate Ratio</span>
            </h3>
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-red-500"></span>
                <span className="text-slate-300">Spam ({analytics.spamDetected})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-emerald-500"></span>
                <span className="text-slate-300">Legitimate ({analytics.legitimateEmails})</span>
              </div>
            </div>
          </div>

          {/* Chart 2: Activity Trend */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Detection Activity Over Time</span>
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.activityOverTime}>
                  <XAxis dataKey="date" stroke="#64748b" fontSize={10} />
                  <YAxis stroke="#64748b" fontSize={10} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="spam" name="Spam" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} />
                  <Area type="monotone" dataKey="legitimate" name="Legitimate" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <span className="text-[11px] text-slate-400 block text-center">Daily volume breakdown</span>
          </div>

          {/* Chart 3: Top Spam Keywords */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 md:col-span-2 lg:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Top Detected Spam Keywords</span>
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.topSpamKeywords} layout="vertical">
                  <XAxis type="number" stroke="#64748b" fontSize={10} />
                  <YAxis dataKey="word" type="category" stroke="#64748b" fontSize={10} width={70} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Bar dataKey="count" name="Frequency" fill="#0284c7" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <span className="text-[11px] text-slate-400 block text-center">Most frequent trigger vocabulary</span>
          </div>
        </div>
      )}

      {/* Prediction History Table Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
        {/* Table Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white">Prediction History Log</h2>
            <p className="text-xs text-slate-400">Search, filter, and inspect past email classification details.</p>
          </div>

          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/80 text-red-300 text-xs font-medium border border-red-800/80 transition-colors w-fit"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          )}
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
          {/* Search Box */}
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by subject, sender, or keyword..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-sans"
            />
          </div>

          {/* Type Filter */}
          <div className="sm:col-span-3 flex items-center gap-2">
            <span className="text-slate-400 shrink-0">Type:</span>
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-sky-500"
            >
              <option value="ALL">All Predictions</option>
              <option value="SPAM">Spam Only</option>
              <option value="LEGITIMATE">Legitimate Only</option>
            </select>
          </div>

          {/* Risk Filter */}
          <div className="sm:col-span-2 flex items-center gap-2">
            <span className="text-slate-400 shrink-0">Risk:</span>
            <select
              value={filterRisk}
              onChange={(e) => {
                setFilterRisk(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-sky-500"
            >
              <option value="ALL">All Risks</option>
              <option value="HIGH">High Risk</option>
              <option value="MEDIUM">Medium Risk</option>
              <option value="LOW">Low Risk</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="sm:col-span-2 flex items-center gap-2">
            <span className="text-slate-400 shrink-0">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-sky-500"
            >
              <option value="date">Most Recent</option>
              <option value="confidence">Highest Confidence</option>
            </select>
          </div>
        </div>

        {/* Table Data */}
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Subject & Sender</th>
                <th className="py-3 px-4">Prediction</th>
                <th className="py-3 px-4">Confidence</th>
                <th className="py-3 px-4">Risk Level</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-900/50">
              {paginatedItems.length > 0 ? (
                paginatedItems.map((item) => {
                  const isSpam = item.prediction === 'SPAM';
                  return (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedRecord(item)}
                      className="hover:bg-slate-800/60 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-semibold text-slate-200 truncate">{item.subject}</div>
                        <div className="text-[11px] text-slate-400 truncate font-mono">
                          {item.senderEmail || 'Unknown Sender'}
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold font-mono inline-flex items-center gap-1 ${
                            isSpam
                              ? 'bg-red-950 text-red-400 border border-red-800'
                              : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          }`}
                        >
                          {isSpam ? <ShieldAlert className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                          {item.prediction}
                        </span>
                      </td>

                      <td className="py-3 px-4 font-mono font-bold text-slate-200">
                        {item.confidence}%
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                            item.riskLevel === 'HIGH'
                              ? 'bg-red-950 text-red-400 border-red-800'
                              : item.riskLevel === 'MEDIUM'
                              ? 'bg-amber-950 text-amber-400 border-amber-800'
                              : 'bg-emerald-950 text-emerald-400 border-emerald-800'
                          }`}
                        >
                          {item.riskLevel}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-slate-400 font-mono text-[11px]">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedRecord(item);
                            }}
                            className="p-1.5 rounded hover:bg-slate-700 text-sky-400"
                            title="View Full Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => handleDelete(item.id, e)}
                            className="p-1.5 rounded hover:bg-slate-700 text-slate-400 hover:text-red-400"
                            title="Delete Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500 italic">
                    No prediction history found matching filter parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
            <span>
              Showing page {currentPage} of {totalPages} ({filteredHistory.length} items)
            </span>
            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="p-2 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono">{currentPage}</span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="p-2 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Record Modal Inspection View */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sky-400" />
                <span>Historical Classification Detail</span>
              </h3>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ResultCard result={selectedRecord} />
          </div>
        </div>
      )}
    </div>
  );
};
