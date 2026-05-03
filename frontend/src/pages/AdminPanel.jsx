import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { FiUsers, FiDollarSign, FiSettings, FiShield, FiActivity } from 'react-icons/fi';

const AdminPanel = () => {
  const [stats, setStats] = useState({ users: 0, revenue: 0, activeSubs: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real SaaS, this would call a SuperAdmin-only endpoint
    const fetchAdminStats = async () => {
      try {
        const res = await api.get('/auth/admin/stats'); // Placeholder
        setStats(res.data.data);
      } catch (err) {
        // Fallback for demo
        setStats({ users: 12, revenue: 4500, activeSubs: 8 });
      } finally {
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-textPrimary flex items-center gap-3">
          <FiShield className="text-secondary" /> Master Admin Panel
        </h1>
        <p className="text-textSecondary">Platform owner view: Monitor growth, revenue, and system health.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 border-l-4 border-l-primary">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-textSecondary uppercase tracking-widest">Total Users</span>
            <FiUsers className="text-primary text-xl" />
          </div>
          <h3 className="text-3xl font-bold text-textPrimary">{stats.users}</h3>
          <p className="text-xs text-green-400 mt-2">+12% from last month</p>
        </div>

        <div className="glass-panel p-6 border-l-4 border-l-secondary">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-textSecondary uppercase tracking-widest">Total Revenue</span>
            <FiDollarSign className="text-secondary text-xl" />
          </div>
          <h3 className="text-3xl font-bold text-textPrimary">${stats.revenue?.toLocaleString()}</h3>
          <p className="text-xs text-green-400 mt-2">+25% increase</p>
        </div>

        <div className="glass-panel p-6 border-l-4 border-l-accent">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-textSecondary uppercase tracking-widest">Active Subs</span>
            <FiSettings className="text-accent text-xl" />
          </div>
          <h3 className="text-3xl font-bold text-textPrimary">{stats.activeSubs}</h3>
          <p className="text-xs text-textSecondary mt-2">Retention Rate: 94%</p>
        </div>

        {/* Infrastructure Health Card */}
        <div className="glass-panel p-6 border-l-4 border-l-indigo-400">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-textSecondary uppercase tracking-widest">System Health</span>
            <FiActivity className="text-indigo-400 text-xl" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-textSecondary">CPU:</span>
              <span className="text-textPrimary font-bold">{stats.cpu || '0%'}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-textSecondary">RAM:</span>
              <span className="text-textPrimary font-bold">{stats.memory || '0GB'}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-textSecondary">Uptime:</span>
              <span className="text-green-400 font-bold">{stats.uptime || 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel p-6">
        <h3 className="text-lg font-bold text-textPrimary mb-6">Global Platform Settings</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-surface rounded-lg border border-border">
            <div>
              <p className="font-bold text-textPrimary">Maintenance Mode</p>
              <p className="text-xs text-textSecondary">Disable platform access for all users</p>
            </div>
            <div className="w-12 h-6 bg-border rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-4 h-4 bg-textSecondary rounded-full"></div>
            </div>
          </div>
          <div className="flex justify-between items-center p-4 bg-surface rounded-lg border border-border">
            <div>
              <p className="font-bold text-textPrimary">Global OpenAI Rate Limit</p>
              <p className="text-xs text-textSecondary">Max 1000 requests per hour total</p>
            </div>
            <input type="number" defaultValue="1000" className="w-24 bg-background border border-border rounded px-2 py-1 text-sm text-textPrimary outline-none" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
