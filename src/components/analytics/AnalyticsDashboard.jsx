<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import databaseService from '../../services/databaseService';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, FileText, DollarSign, CheckCircle, Loader } from 'lucide-react';

const AnalyticsDashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month'); // week, month, year

  useEffect(() => {
    loadStats();
  }, [user, timeRange]);

  const loadStats = async () => {
    try {
      setLoading(true);
      if (user?.id) {
        const data = await databaseService.getInvoiceStats(user.id);
        setStats(data || {});
      }
    } catch (error) {
      console.error('Error loading stats:', error);
      setStats({});
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <Loader className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  // Sample data for charts (in production, use real data from databaseService)
  const dailyData = [
    { date: 'Mon', invoices: 4, amount: 24000 },
    { date: 'Tue', invoices: 3, amount: 18000 },
    { date: 'Wed', invoices: 5, amount: 32000 },
    { date: 'Thu', invoices: 6, amount: 38000 },
    { date: 'Fri', invoices: 8, amount: 52000 },
    { date: 'Sat', invoices: 2, amount: 15000 },
    { date: 'Sun', invoices: 1, amount: 8000 },
  ];

  const confidenceData = [
    { name: '90-100%', value: 45, fill: '#10B981' },
    { name: '70-90%', value: 30, fill: '#3B82F6' },
    { name: '50-70%', value: 20, fill: '#F59E0B' },
    { name: '<50%', value: 5, fill: '#EF4444' },
  ];

  const topVendors = [
    { vendor: 'Tech Corp', invoices: 12, amount: 145000 },
    { vendor: 'Supply Inc', invoices: 8, amount: 98000 },
    { vendor: 'Services Ltd', invoices: 6, amount: 72000 },
    { vendor: 'Others', invoices: 5, amount: 65000 },
  ];

  // Calculate totals
  const totalInvoices = stats.totalInvoices || 31;
  const totalAmount = stats.totalAmount || 327000;
  const averageAmount = stats.averageAmount || (totalAmount / totalInvoices).toFixed(0);
  const averageConfidence = stats.averageConfidence || 82.5;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600 mb-4">Track your invoice processing metrics</p>
          
          {/* Time Range Selector */}
          <div className="flex gap-2">
            {['week', 'month', 'year'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  timeRange === range
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-600'
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Invoices */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Invoices</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{totalInvoices}</p>
              </div>
              <FileText className="w-12 h-12 text-blue-100" />
            </div>
            <p className="text-green-600 text-sm mt-4">↑ 12% from last month</p>
          </div>

          {/* Total Amount */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total GST Amount</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  ₹{(totalAmount / 100000).toFixed(1)}L
                </p>
              </div>
              <DollarSign className="w-12 h-12 text-green-100" />
            </div>
            <p className="text-green-600 text-sm mt-4">↑ 8% from last month</p>
          </div>

          {/* Average Amount */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg Invoice Amount</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  ₹{parseInt(averageAmount).toLocaleString('en-IN')}
                </p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-100" />
            </div>
            <p className="text-gray-600 text-sm mt-4">Stable</p>
          </div>

          {/* Avg Confidence */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg Confidence</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">
                  {averageConfidence.toFixed(1)}%
                </p>
              </div>
              <CheckCircle className="w-12 h-12 text-orange-100" />
            </div>
            <p className="text-green-600 text-sm mt-4">High accuracy</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Daily Invoices Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Daily Invoice Processing</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="invoices"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6', r: 5 }}
                  activeDot={{ r: 7 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="amount"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ fill: '#10B981', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Confidence Score Distribution */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Confidence Score Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={confidenceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {confidenceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Vendors */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Top Vendors</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topVendors}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="vendor" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar
                yAxisId="left"
                dataKey="invoices"
                fill="#3B82F6"
                name="Invoices"
              />
              <Bar
                yAxisId="right"
                dataKey="amount"
                fill="#10B981"
                name="Amount"
              />
            </BarChart>
          </ResponsiveContainer>
=======
// src/components/analytics/AnalyticsDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth }       from '../../contexts/AuthContext';
import databaseService   from '../../services/databaseService';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const fmtINR = n => !n ? '₹0' : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(1)}K` : `₹${Math.round(n)}`;

/* ── Stat card ── */
const Stat = ({ icon, label, value, sub, accent }) => (
  <div className="card" style={{ padding: '24px 28px', borderTop: `3px solid ${accent}` }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: `${accent}14`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </div>
    </div>
    <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-3)', marginBottom: 6 }}>{label}</p>
    <p style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 32, color: 'var(--ink)', lineHeight: 1, marginBottom: 6, letterSpacing: '-0.03em' }}>{value}</p>
    {sub && <p style={{ fontSize: 13, color: 'var(--ink-4)' }}>{sub}</p>}
  </div>
);

export default function AnalyticsDashboard() {
  const { user } = useAuth();
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  const load = useCallback(async () => {
    if (!user?.id) { setLoading(false); return; }
    if (!databaseService.isConfigured) { setLoading(false); setError('Database not configured. Add Supabase credentials to .env.'); return; }
    try { setLoading(true); setError(''); setStats(await databaseService.getInvoiceStats(user.id)); }
    catch (err) { setError(`Failed to load: ${err.message}`); }
    finally { setLoading(false); }
  }, [user]);

  useEffect(() => { load(); }, [load]);

  /* ── Unauthenticated ── */
  if (!user) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
      <div className="card" style={{ maxWidth: 400, width: '100%', padding: 48, textAlign: 'center' }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--ink-4)" strokeWidth="1.5" style={{ margin: '0 auto 18px', display: 'block' }}>
          <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
        </svg>
        <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 24, color: 'var(--ink)', marginBottom: 10 }}>Sign in to view analytics</h2>
        <p style={{ fontSize: 16, color: 'var(--ink-3)', lineHeight: 1.6 }}>Analytics are based on your saved invoices.</p>
      </div>
    </div>
  );

  /* ── Loading ── */
  if (loading) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--flame)" strokeWidth="2" style={{ animation: 'spin-slow 1s linear infinite', margin: '0 auto 14px', display: 'block' }}>
          <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
          <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
          <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
          <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
        </svg>
        <p style={{ fontSize: 16, color: 'var(--ink-3)' }}>Loading analytics…</p>
      </div>
    </div>
  );

  const s = stats || { totalInvoices: 0, totalValue: 0, totalGST: 0, averageAmount: 0, avgConfidence: 0, avgCompliance: 0, monthlyData: [], topVendors: [], confidenceData: [], riskBreakdown: {} };

  const riskData = Object.entries(s.riskBreakdown || {}).filter(([, v]) => v > 0).map(([k, v]) => ({
    name: k, value: v,
    fill: k === 'CLEAR' ? 'var(--jade)' : k === 'LOW' ? '#3B82F6' : k === 'MEDIUM' ? 'var(--amber)' : '#DC2626',
  }));

  const iconSvg = (path, stroke = 'currentColor') => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2">{path}</svg>
  );

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div className="bg-mesh"/>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="page-wrap" style={{ paddingTop: 48, paddingBottom: 80 }}>

          {/* Header */}
          <div style={{ marginBottom: 40 }}>
            <div className="eyebrow">Insights</div>
            <h1 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(28px, 5vw, 42px)', color: 'var(--ink)', marginBottom: 8, letterSpacing: '-0.035em' }}>
              Analytics Dashboard
            </h1>
            <p style={{ fontSize: 16, color: 'var(--ink-3)' }}>Real-time metrics from your processed invoices</p>
          </div>

          {error && (
            <div style={{ marginBottom: 28, padding: '14px 20px', borderRadius: 12, background: 'rgba(217,119,6,0.06)', border: '1px solid rgba(217,119,6,0.2)', fontSize: 15, color: 'var(--amber)', fontWeight: 500 }}>
              ⚠ {error}
            </div>
          )}

          {/* Empty state */}
          {s.totalInvoices === 0 && !error ? (
            <div className="card" style={{ padding: 64, textAlign: 'center' }}>
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="var(--ink-4)" strokeWidth="1.5" style={{ margin: '0 auto 20px', display: 'block' }}>
                <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 22, color: 'var(--ink)', marginBottom: 10 }}>No data yet</h3>
              <p style={{ fontSize: 16, color: 'var(--ink-3)' }}>Process some invoices and your stats will appear here automatically.</p>
            </div>
          ) : (
            <>
              {/* Stat cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 32 }}>
                <Stat accent="var(--flame)" label="Total Invoices" value={s.totalInvoices}
                  sub={`${s.totalInvoices} processed`}
                  icon={iconSvg(<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>, 'var(--flame)')}/>
                <Stat accent="var(--jade)" label="Total Value" value={fmtINR(s.totalValue)}
                  sub={`GST collected: ${fmtINR(s.totalGST)}`}
                  icon={iconSvg(<><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>, 'var(--jade)')}/>
                <Stat accent="var(--amber)" label="Avg Invoice" value={fmtINR(s.averageAmount)}
                  sub="per invoice"
                  icon={iconSvg(<><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>, 'var(--amber)')}/>
                <Stat accent="#8B5CF6" label="Avg Confidence" value={`${(s.avgConfidence || 0).toFixed(1)}%`}
                  sub={`Avg compliance: ${(s.avgCompliance || 0).toFixed(0)}/100`}
                  icon={iconSvg(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>, '#8B5CF6')}/>
              </div>

              {/* Monthly trend */}
              {s.monthlyData?.length > 0 && (
                <div className="card" style={{ padding: '28px 28px 24px', marginBottom: 24 }}>
                  <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 20, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.02em' }}>
                    Monthly Invoice Trend
                  </h2>
                  <ResponsiveContainer width="100%" height={280}>
                    <LineChart data={s.monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={`rgba(17,24,39,0.06)`}/>
                      <XAxis dataKey="month" tick={{ fontSize: 13, fill: 'var(--ink-3)', fontFamily: 'Manrope, sans-serif' }} axisLine={false} tickLine={false}/>
                      <YAxis yAxisId="left" tick={{ fontSize: 13, fill: 'var(--ink-3)', fontFamily: 'Manrope, sans-serif' }} axisLine={false} tickLine={false}/>
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 13, fill: 'var(--ink-3)', fontFamily: 'Manrope, sans-serif' }} tickFormatter={fmtINR} axisLine={false} tickLine={false}/>
                      <Tooltip contentStyle={{ fontFamily: 'Manrope, sans-serif', fontSize: 14, borderRadius: 10, border: '1px solid var(--line)' }} formatter={(val, name) => name === 'amount' ? fmtINR(val) : val}/>
                      <Line yAxisId="left"  type="monotone" dataKey="invoices" stroke="var(--flame)"  strokeWidth={2.5} dot={{ fill: 'var(--flame)',  r: 4, strokeWidth: 0 }} name="Invoices"/>
                      <Line yAxisId="right" type="monotone" dataKey="amount"   stroke="var(--jade)"   strokeWidth={2.5} dot={{ fill: 'var(--jade)',   r: 4, strokeWidth: 0 }} name="Amount"/>
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Charts row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginBottom: 24 }}>
                {/* Confidence distribution */}
                {s.confidenceData?.length > 0 && (
                  <div className="card" style={{ padding: '28px 28px 20px' }}>
                    <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 20, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.02em' }}>
                      Confidence Distribution
                    </h2>
                    <ResponsiveContainer width="100%" height={240}>
                      <PieChart>
                        <Pie data={s.confidenceData} cx="50%" cy="50%" outerRadius={85} dataKey="value"
                          label={({ name, percent }) => `${name} (${(percent*100).toFixed(0)}%)`}
                          labelLine={false}>
                          {s.confidenceData.map((e, i) => <Cell key={i} fill={e.fill}/>)}
                        </Pie>
                        <Tooltip contentStyle={{ fontFamily: 'Manrope, sans-serif', fontSize: 14, borderRadius: 10, border: '1px solid var(--line)' }}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {/* Risk breakdown */}
                {riskData.length > 0 && (
                  <div className="card" style={{ padding: '28px 28px 20px' }}>
                    <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 20, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.02em' }}>
                      Risk Breakdown
                    </h2>
                    <ResponsiveContainer width="100%" height={240}>
                      <PieChart>
                        <Pie data={riskData} cx="50%" cy="50%" outerRadius={85} dataKey="value"
                          label={({ name, percent }) => `${name} (${(percent*100).toFixed(0)}%)`}
                          labelLine={false}>
                          {riskData.map((e, i) => <Cell key={i} fill={e.fill}/>)}
                        </Pie>
                        <Tooltip contentStyle={{ fontFamily: 'Manrope, sans-serif', fontSize: 14, borderRadius: 10, border: '1px solid var(--line)' }}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* Top vendors */}
              {s.topVendors?.length > 0 && (
                <div className="card" style={{ padding: '28px 28px 20px' }}>
                  <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 20, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.02em' }}>
                    Top Vendors by Invoice Value
                  </h2>
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={s.topVendors} layout="vertical" barCategoryGap="25%">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(17,24,39,0.06)" horizontal={false}/>
                      <XAxis type="number" tick={{ fontSize: 13, fill: 'var(--ink-3)', fontFamily: 'Manrope, sans-serif' }} tickFormatter={fmtINR} axisLine={false} tickLine={false}/>
                      <YAxis type="category" dataKey="vendor" width={140} tick={{ fontSize: 13, fill: 'var(--ink-3)', fontFamily: 'Manrope, sans-serif' }} axisLine={false} tickLine={false}/>
                      <Tooltip contentStyle={{ fontFamily: 'Manrope, sans-serif', fontSize: 14, borderRadius: 10, border: '1px solid var(--line)' }} formatter={fmtINR}/>
                      <Bar dataKey="amount" fill="var(--flame)" name="Amount" radius={[0, 6, 6, 0]}/>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </>
          )}

>>>>>>> 0ee8af4 (changes done)
        </div>
      </div>
    </div>
  );
<<<<<<< HEAD
};

export default AnalyticsDashboard;
=======
}
>>>>>>> 0ee8af4 (changes done)
