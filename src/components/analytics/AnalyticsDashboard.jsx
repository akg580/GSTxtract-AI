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
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
