import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FiShield, FiBriefcase, FiUsers, FiDollarSign, FiActivity, FiGlobe } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

const SuperAdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orgs, setOrgs] = useState([]);
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    fetchStats();
    fetchOrgs();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data.data);
    } catch (err) {
      toast.error('Failed to load platform stats');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrgs = async () => {
    try {
      const res = await api.get('/admin/orgs');
      setOrgs(res.data.data);
    } catch (err) {
      toast.error('Failed to load organizations');
    }
  };

  const updatePlan = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/admin/orgs/${selectedOrg._id}`, {
        subscriptionPlan: selectedOrg.subscriptionPlan,
        limits: selectedOrg.limits
      });
      toast.success('Plan updated!');
      setShowEdit(false);
      fetchOrgs();
    } catch (err) {
      toast.error('Failed to update plan');
    }
  };

  if (loading) return <div className="p-8 text-center opacity-50">Loading Platform Intelligence...</div>;

  const cardStats = [
    { label: 'Total Companies', value: stats?.totalOrgs || 0, icon: <FiBriefcase />, color: 'text-primary' },
    { label: 'Platform Users', value: stats?.totalUsers || 0, icon: <FiUsers />, color: 'text-secondary' },
    { label: 'Active Subscriptions', value: stats?.activeSubscriptions || 0, icon: <FiActivity />, color: 'text-accent' },
    { label: 'Platform Revenue', value: `$${((stats?.totalOrgs || 0) * 49).toLocaleString()}`, icon: <FiDollarSign />, color: 'text-green-400' },
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto pb-20">
      <header>
        <div className="flex items-center gap-3 mb-2">
          <FiShield className="text-primary text-2xl" />
          <h1 className="text-3xl font-bold text-textPrimary">Platform Control Center</h1>
        </div>
        <p className="text-textSecondary text-lg">Global overview and management for AI Deal Intel SaaS.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardStats.map((stat, i) => (
          <div key={i} className="glass-panel p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-textSecondary">{stat.label}</span>
              <div className={`p-2 rounded-lg bg-surface border border-border ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
            <h3 className="text-3xl font-bold text-textPrimary">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Company Management Table */}
      <div className="glass-panel p-8">
        <h3 className="text-xl font-bold text-textPrimary mb-6 flex items-center gap-2">
          <FiBriefcase className="text-primary" /> Managed Organizations
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border text-textSecondary text-xs uppercase tracking-widest font-black">
                <th className="pb-4">Company Name</th>
                <th className="pb-4">Plan</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Limits (Users/Leads)</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {orgs.map(org => (
                <tr key={org._id} className="border-b border-border/50 hover:bg-surface/30 transition-colors">
                  <td className="py-4 font-bold text-textPrimary">{org.name}</td>
                  <td className="py-4">
                    <span className="px-2 py-1 rounded bg-primary/10 text-primary text-[10px] uppercase font-black">
                      {org.subscriptionPlan}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="px-2 py-1 rounded bg-green-400/10 text-green-400 text-[10px] uppercase font-black">
                      {org.subscriptionStatus}
                    </span>
                  </td>
                  <td className="py-4 text-textSecondary font-mono">
                    {org.limits?.userLimit || 0} / {org.limits?.leadLimit || 0}
                  </td>
                  <td className="py-4 text-right">
                    <button 
                      onClick={() => { setSelectedOrg(org); setShowEdit(true); }}
                      className="btn-secondary py-1 px-4 text-xs font-bold"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Plan Modal */}
      {showEdit && selectedOrg && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-md p-8 space-y-6">
            <h2 className="text-2xl font-bold">Edit Organization Plan</h2>
            <form onSubmit={updatePlan} className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase text-textSecondary mb-2">Subscription Plan</label>
                <select 
                  className="w-full bg-surface border border-border rounded-lg p-3 text-sm focus:border-primary outline-none"
                  value={selectedOrg.subscriptionPlan}
                  onChange={e => setSelectedOrg({...selectedOrg, subscriptionPlan: e.target.value})}
                >
                  <option value="free">Free Trial</option>
                  <option value="starter">Starter</option>
                  <option value="pro">Pro</option>
                  <option value="agency">Agency</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase text-textSecondary mb-2">User Limit</label>
                  <input 
                    type="number"
                    className="w-full bg-surface border border-border rounded-lg p-3 text-sm focus:border-primary outline-none"
                    value={selectedOrg.limits?.userLimit}
                    onChange={e => setSelectedOrg({
                      ...selectedOrg, 
                      limits: { ...selectedOrg.limits, userLimit: parseInt(e.target.value) }
                    })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-textSecondary mb-2">Lead Limit</label>
                  <input 
                    type="number"
                    className="w-full bg-surface border border-border rounded-lg p-3 text-sm focus:border-primary outline-none"
                    value={selectedOrg.limits?.leadLimit}
                    onChange={e => setSelectedOrg({
                      ...selectedOrg, 
                      limits: { ...selectedOrg.limits, leadLimit: parseInt(e.target.value) }
                    })}
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setShowEdit(false)} className="flex-1 btn-secondary">Cancel</button>
                <button type="submit" className="flex-1 btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuperAdminDashboard;
