import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FiUserPlus, FiShield, FiTrash2, FiUser } from 'react-icons/fi';
import toast from 'react-hot-toast';

const TeamManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showInvite, setShowInvite] = useState(false);
  const [inviteData, setInviteData] = useState({ name: '', email: '', role: 'telecaller' });

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const res = await api.get('/orgs/members');
      setUsers(res.data.data);
    } catch (err) {
      toast.error('Failed to load team data');
    } finally {
      setLoading(false);
    }
  };

  const inviteMember = async (e) => {
    e.preventDefault();
    try {
      await api.post('/orgs/members/invite', inviteData);
      toast.success('Invitation sent!');
      setShowInvite(false);
      fetchTeam();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to invite');
    }
  };

  return (
    <div className="p-8 space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary flex items-center gap-3">
            <FiShield className="text-primary" /> Team & Permissions
          </h1>
          <p className="text-textSecondary">Manage your organization's users and their access levels (RBAC).</p>
        </div>
        <button 
          onClick={() => setShowInvite(true)}
          className="btn-primary py-2 px-6 flex items-center gap-2"
        >
          <FiUserPlus /> Invite Member
        </button>
      </header>

      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border text-textSecondary text-[10px] uppercase tracking-widest font-black">
              <th className="py-4 px-6">User</th>
              <th className="py-4 px-6">Role</th>
              <th className="py-4 px-6">Status</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-surface/30 transition-colors">
                <td className="py-4 px-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {u.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-textPrimary">{u.name}</p>
                    <p className="text-xs text-textSecondary">{u.email}</p>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${
                    u.role === 'admin' ? 'bg-primary/10 text-primary' : 
                    u.role === 'manager' ? 'bg-secondary/10 text-secondary' : 'bg-surface text-textSecondary'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className={`flex items-center gap-1 text-[10px] font-bold ${u.isVerified ? 'text-green-400' : 'text-yellow-400'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${u.isVerified ? 'bg-green-400' : 'bg-yellow-400'}`}></div>
                    {u.isVerified ? 'ACTIVE' : 'PENDING'}
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  <button className="text-textSecondary hover:text-red-400"><FiTrash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && !loading && (
          <div className="p-12 text-center text-textSecondary italic">No team members found.</div>
        )}
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-md p-8 space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <FiUserPlus className="text-primary" /> Invite Team Member
            </h2>
            <form onSubmit={inviteMember} className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase text-textSecondary mb-2">Full Name</label>
                <input 
                  type="text" required
                  className="w-full bg-surface border border-border rounded-lg p-3 text-sm focus:border-primary outline-none"
                  placeholder="John Doe"
                  value={inviteData.name}
                  onChange={e => setInviteData({...inviteData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase text-textSecondary mb-2">Email Address</label>
                <input 
                  type="email" required
                  className="w-full bg-surface border border-border rounded-lg p-3 text-sm focus:border-primary outline-none"
                  placeholder="john@company.com"
                  value={inviteData.email}
                  onChange={e => setInviteData({...inviteData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase text-textSecondary mb-2">Assign Role</label>
                <select 
                  className="w-full bg-surface border border-border rounded-lg p-3 text-sm focus:border-primary outline-none"
                  value={inviteData.role}
                  onChange={e => setInviteData({...inviteData, role: e.target.value})}
                >
                  <option value="admin">Admin (Full Access)</option>
                  <option value="manager">Manager (Reports & Pipelines)</option>
                  <option value="telecaller">Telecaller (Lead Follow-up)</option>
                </select>
              </div>
              <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setShowInvite(false)} className="flex-1 btn-secondary">Cancel</button>
                <button type="submit" className="flex-1 btn-primary">Send Invitation</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;
