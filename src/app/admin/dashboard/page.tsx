'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface AnalyticsData {
  overview: {
    totalUsers: number;
    newUsers: number;
    totalTransactions: number;
    recentTransactions: number;
    totalRevenue: number;
    recentRevenue: number;
  };
  distributions: {
    paymentMethods: Array<{ method: string; count: number }>;
    transactionStatus: Array<{ status: string; count: number }>;
  };
  compliance: {
    failedTransactions: number;
    suspiciousTransactions: number;
    failureRate: string;
  };
  trends: {
    daily: Array<{ date: string; count: number; amount: number }>;
  };
}

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('30');
  const router = useRouter();

  useEffect(() => {
    fetchAnalytics();
  }, [period]);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        router.push('/admin/login');
        return;
      }

      const response = await fetch(`/api/admin/analytics?period=${period}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch analytics');
      }

      const data = await response.json();
      setAnalytics(data.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Failed to load analytics data</p>
          <button 
            onClick={fetchAnalytics}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <div className="flex items-center space-x-4">
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
              </select>
              <button
                onClick={() => {
                  localStorage.removeItem('adminToken');
                  router.push('/admin/login');
                }}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Users</h3>
            <p className="text-2xl font-bold text-gray-900">{analytics.overview.totalUsers}</p>
            <p className="text-sm text-green-600">+{analytics.overview.newUsers} new</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Transactions</h3>
            <p className="text-2xl font-bold text-gray-900">{analytics.overview.totalTransactions}</p>
            <p className="text-sm text-green-600">+{analytics.overview.recentTransactions} recent</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(analytics.overview.totalRevenue)}</p>
            <p className="text-sm text-green-600">+{formatCurrency(analytics.overview.recentRevenue)} recent</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Failure Rate</h3>
            <p className="text-2xl font-bold text-gray-900">{analytics.compliance.failureRate}%</p>
            <p className="text-sm text-red-600">{analytics.compliance.failedTransactions} failed</p>
          </div>
        </div>

        {/* RBI Compliance Section */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">RBI Compliance Monitoring</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-red-600">{analytics.compliance.failedTransactions}</p>
              <p className="text-sm text-gray-600">Failed Transactions</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-yellow-600">{analytics.compliance.suspiciousTransactions}</p>
              <p className="text-sm text-gray-600">High-Value Transactions (>₹2L)</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{analytics.compliance.failureRate}%</p>
              <p className="text-sm text-gray-600">Overall Failure Rate</p>
            </div>
          </div>
        </div>

        {/* Payment Methods Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Methods</h2>
            <div className="space-y-3">
              {analytics.distributions.paymentMethods.map((method, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-gray-700">{method.method}</span>
                  <span className="font-semibold">{method.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Transaction Status</h2>
            <div className="space-y-3">
              {analytics.distributions.transactionStatus.map((status, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className={`text-gray-700 ${
                    status.status === 'COMPLETED' ? 'text-green-600' :
                    status.status === 'FAILED' ? 'text-red-600' :
                    status.status === 'PENDING' ? 'text-yellow-600' : ''
                  }`}>
                    {status.status}
                  </span>
                  <span className="font-semibold">{status.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => router.push('/admin/users')}
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-left"
            >
              <h3 className="font-semibold text-gray-900">Manage Users</h3>
              <p className="text-sm text-gray-600">View and manage user accounts</p>
            </button>
            <button
              onClick={() => router.push('/admin/transactions')}
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-left"
            >
              <h3 className="font-semibold text-gray-900">View Transactions</h3>
              <p className="text-sm text-gray-600">Monitor payment transactions</p>
            </button>
            <button
              onClick={() => router.push('/admin/reports')}
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-left"
            >
              <h3 className="font-semibold text-gray-900">Generate Reports</h3>
              <p className="text-sm text-gray-600">Export compliance reports</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}