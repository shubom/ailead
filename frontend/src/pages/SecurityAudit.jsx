import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiShield, FiUser, FiActivity, FiClock, FiSearch } from 'react-icons/fi';

const SecurityAudit = () => {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/orgs/activity/activity`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLogs(res.data.data);
      } catch (error) {
        console.error('Failed to fetch logs');
      } finally {
        setIsLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const getActionColor = (action) => {
    if (action.includes('Delete')) return 'text-red-400 bg-red-400/10';
    if (action.includes('Update')) return 'text-yellow-400 bg-yellow-400/10';
    if (action.includes('Create')) return 'text-green-400 bg-green-400/10';
    return 'text-primary bg-primary/10';
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-black text-textPrimary tracking-tight flex items-center gap-3">
          <FiShield className="text-primary" /> Security Audit Logs
        </h1>
        <p className="text-textSecondary mt-1 font-medium">Enterprise compliance tracking and event forensic history</p>
      </header>

      <div className="glass-panel overflow-hidden border-border/50">
        <div className="p-6 border-b border-border/50 flex justify-between items-center bg-surface/30">
          <div className="flex items-center gap-3">
            <FiActivity className="text-primary" />
            <span className="text-xs font-black uppercase tracking-widest text-textPrimary">Recent Activity Events</span>
          </div>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
            <input 
              type="text" 
              placeholder="Filter by user or action..."
              className="bg-background border border-border rounded-lg py-1.5 pl-10 pr-4 text-[10px] focus:border-primary outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface/50 text-[10px] font-black text-textSecondary uppercase tracking-widest">
                <th className="px-6 py-4">Event Time</th>
                <th className="px-6 py-4">Authorized User</th>
                <th className="px-6 py-4">Action Taken</th>
                <th className="px-6 py-4">Module/Entity</th>
                <th className="px-6 py-4">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {isLoading ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-xs animate-pulse">Scanning forensic history...</td></tr>
              ) : logs.length > 0 ? (
                logs.map((log) => (
                  <tr key={log._id} className="hover:bg-surface/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-xs font-bold text-textPrimary">
                        <FiClock className="text-textSecondary" />
                        {new Date(log.createdAt).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-primary text-[10px] font-black">
                          {log.userName?.charAt(0) || 'U'}
                        </div>
                        <span className="text-xs font-bold text-textPrimary">{log.userName || 'System'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-tighter ${getActionColor(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-textSecondary font-medium">
                      {log.entityType || 'CORE_SYSTEM'}
                    </td>
                    <td className="px-6 py-4 text-[10px] text-textSecondary font-mono">
                      {log.ipAddress || '127.0.0.1'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-xs text-textSecondary">No forensic logs detected for this cycle.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SecurityAudit;
