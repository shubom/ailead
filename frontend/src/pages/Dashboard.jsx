import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../services/api';
import { 
  FiTrendingUp, FiUsers, FiMessageSquare, FiDollarSign, 
  FiActivity, FiZap, FiArrowUpRight, FiArrowDownRight,
  FiCalendar, FiLayout, FiTarget, FiBox
} from 'react-icons/fi';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';

const Dashboard = () => {
  const { user, organization } = useAuthStore();
  const [isAutoMode, setIsAutoMode] = useState(false);
  const [isChartVisible, setIsChartVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsChartVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const [stats, setStats] = useState({
    leads: { total: 1284, change: 12.5, trend: 'up' },
    conversions: { total: 42, change: -2.4, trend: 'down' },
    revenue: { total: 84200, change: 8.2, trend: 'up' },
    potential: { total: 154000, change: 15.8, trend: 'up' },
    recoverable: { total: 12500, change: -5.2, trend: 'down' }
  });

  const chartData = [
    { name: 'Mon', value: 4000 },
    { name: 'Tue', value: 3000 },
    { name: 'Wed', value: 5000 },
    { name: 'Thu', value: 2780 },
    { name: 'Fri', value: 1890 },
    { name: 'Sat', value: 2390 },
    { name: 'Sun', value: 3490 },
  ];

  const recentActivity = [
    { id: 1, type: 'lead', user: 'Sarah Jenkins', action: 'became a new lead', time: '2 mins ago', icon: <FiUsers className="text-blue-400" /> },
    { id: 2, type: 'sale', user: 'TechFlow Corp', action: 'completed purchase', time: '15 mins ago', icon: <FiDollarSign className="text-green-400" /> },
    { id: 3, type: 'ai', user: 'AI Engine', action: 'generated a quotation', time: '1 hour ago', icon: <FiZap className="text-yellow-400" /> },
    { id: 4, type: 'msg', user: 'David Smith', action: 'replied via WhatsApp', time: '2 hours ago', icon: <FiMessageSquare className="text-purple-400" /> },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-textPrimary tracking-tight">Revenue Intelligence</h1>
          <p className="text-textSecondary mt-1 flex items-center gap-2">
            <FiCalendar className="text-primary" /> {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {/* Auto Mode Toggle */}
          <div className="flex items-center gap-3 px-4 py-2 bg-surface/50 border border-border rounded-xl">
            <span className="text-xs font-black uppercase tracking-widest text-textSecondary">Auto-Conversion</span>
            <button 
              onClick={() => setIsAutoMode(!isAutoMode)}
              className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${isAutoMode ? 'bg-secondary shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-border'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${isAutoMode ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>

          <div className="px-4 py-2 bg-surface border border-border rounded-xl text-xs font-bold text-textSecondary flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            AI Engine: Active
          </div>
          <button className="btn-primary py-2 px-6 rounded-xl text-sm font-black uppercase tracking-widest shadow-lg shadow-primary/20">
            Export Report
          </button>
        </div>
      </header>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 border-l-4 border-l-primary relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <p className="text-xs font-black text-textSecondary uppercase tracking-widest mb-1">Monthly Revenue Goal</p>
          <div className="flex items-end justify-between">
            <div>
              <h3 className="text-3xl font-black text-textPrimary tracking-tighter">$150,000</h3>
              <p className="text-[10px] text-primary font-bold mt-1">74.2% REACHED</p>
            </div>
            <FiTarget className="text-3xl text-primary/20" />
          </div>
          <div className="w-full bg-surface h-1.5 rounded-full mt-4 overflow-hidden">
            <div className="bg-primary h-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: '74.2%' }}></div>
          </div>
        </div>
        {[
          { label: 'Total Revenue', value: `$${stats.revenue.total.toLocaleString()}`, change: stats.revenue.change, trend: stats.revenue.trend, icon: <FiDollarSign />, color: 'from-green-500/20 to-transparent' },
          { label: 'Potential Pipeline', value: `$${stats.potential.total.toLocaleString()}`, change: stats.potential.change, trend: stats.potential.trend, icon: <FiTrendingUp />, color: 'from-blue-500/20 to-transparent' },
          { label: 'Recoverable Revenue', value: `$${stats.recoverable.total.toLocaleString()}`, change: stats.recoverable.change, trend: stats.recoverable.trend, icon: <FiZap />, color: 'from-yellow-500/20 to-transparent' },
          { label: 'Active Deals', value: stats.conversions.total, change: stats.conversions.change, trend: stats.conversions.trend, icon: <FiTarget />, color: 'from-purple-500/20 to-transparent' },
        ].map((stat, i) => (
          <div key={i} className={`glass-panel p-6 overflow-hidden relative group hover:border-primary/50 transition-all duration-500`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-4">
                <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-primary shadow-inner">
                  {stat.icon}
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.trend === 'up' ? <FiArrowUpRight /> : <FiArrowDownRight />}
                  {Math.abs(stat.change)}%
                </div>
              </div>
              <p className="text-xs font-black text-textSecondary uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-3xl font-black text-textPrimary tracking-tighter">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass-panel p-6 flex flex-col md:flex-row items-center gap-6 bg-gradient-to-r from-primary/5 to-transparent">
          <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary text-3xl shrink-0">
            <FiZap className="animate-pulse" />
          </div>
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-bold text-textPrimary">AI Revenue Insight</h4>
            <p className="text-sm text-textSecondary">
              You lost <span className="text-red-400 font-bold">$4,200</span> last week due to follow-up delays longer than 2 hours. 
              <span className="text-primary font-bold cursor-pointer hover:underline ml-1">Enable Auto-Conversion</span> to recover this revenue.
            </p>
          </div>
          <div className="md:ml-auto">
            <button className="btn-primary py-2 px-6 rounded-xl text-xs font-bold whitespace-nowrap">Fix Now</button>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4 border-l-4 border-l-secondary">
          <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
            <FiTarget />
          </div>
          <div>
            <p className="text-[10px] font-black text-textSecondary uppercase tracking-widest">Top Channel</p>
            <p className="text-sm font-bold text-textPrimary">Instagram Ads (42%)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-panel p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-textPrimary flex items-center gap-3">
              <FiActivity className="text-primary" /> Growth Analytics
            </h3>
            <select className="bg-surface border border-border rounded-lg px-3 py-1.5 text-xs text-textSecondary outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full relative overflow-hidden" style={{ minHeight: '300px' }}>
            {isChartVisible ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              </div>
            )}
          </div>
        </div>

        {/* Real-time Activity Feed */}
        <div className="glass-panel p-8">
          <h3 className="text-xl font-bold text-textPrimary mb-8 flex items-center gap-3">
            <FiZap className="text-yellow-400" /> Live Feed
          </h3>
          <div className="space-y-6">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex gap-4 group cursor-pointer">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center relative z-10 group-hover:border-primary transition-colors">
                    {activity.icon}
                  </div>
                  {activity.id !== recentActivity.length && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[1px] h-full bg-border/50"></div>
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-bold text-textPrimary group-hover:text-primary transition-colors">{activity.user}</p>
                    <span className="text-[10px] text-textSecondary uppercase font-black">{activity.time}</span>
                  </div>
                  <p className="text-xs text-textSecondary mt-0.5">{activity.action}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 text-xs font-black uppercase tracking-widest text-primary hover:bg-primary/5 rounded-xl transition-colors">
            View All Logs
          </button>
        </div>
      </div>

      {/* Feature Access Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 text-2xl shadow-lg">
            <FiBox />
          </div>
          <div>
            <p className="text-xs font-black text-textSecondary uppercase tracking-widest">Inventory Health</p>
            <h4 className="text-lg font-bold text-textPrimary">94.2% Optimal</h4>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 text-2xl shadow-lg">
            <FiUsers />
          </div>
          <div>
            <p className="text-xs font-black text-textSecondary uppercase tracking-widest">Team Utilization</p>
            <h4 className="text-lg font-bold text-textPrimary">82% Active</h4>
          </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-400 text-2xl shadow-lg">
            <FiLayout />
          </div>
          <div>
            <p className="text-xs font-black text-textSecondary uppercase tracking-widest">Active Channels</p>
            <h4 className="text-lg font-bold text-textPrimary">6 Connected</h4>
          </div>
          {/* Module 14: Strategic Revenue Forecast (AI Predicted) */}
          <section className="glass-panel p-6 border-l-4 border-l-secondary">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-xl font-bold text-textPrimary flex items-center gap-2">
                  <FiTrendingUp className="text-secondary" /> AI Revenue Forecast
                </h2>
                <p className="text-sm text-textSecondary mt-1">Predictive cash flow modeling based on active pipeline velocity.</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded bg-secondary/10 text-secondary text-[10px] font-black uppercase border border-secondary/20">3-Month Outlook</span>
              </div>
            </div>

            <div className="h-48 flex items-end justify-between gap-2 px-2 relative">
              <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none opacity-20">
                {[100, 75, 50, 25, 0].map(v => <div key={v} className="w-full h-px bg-border"></div>)}
              </div>
              
              {[
                { m: 'May', v: 45000, p: 48000 },
                { m: 'Jun', v: 52000, p: 61000 },
                { m: 'Jul', v: 0, p: 84000, active: true },
                { m: 'Aug', v: 0, p: 92000, active: true },
                { m: 'Sep', v: 0, p: 115000, active: true }
              ].map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center group">
                  <div className="w-full flex justify-center gap-1 items-end h-32 mb-3">
                    {d.v > 0 && <div className="w-4 bg-textSecondary/20 rounded-t-sm" style={{ height: `${(d.v / 120000) * 100}%` }}></div>}
                    <div className={`w-4 ${d.active ? 'bg-secondary' : 'bg-primary'} rounded-t-sm shadow-lg`} style={{ height: `${(d.p / 120000) * 100}%` }}></div>
                  </div>
                  <span className="text-[10px] font-black text-textSecondary uppercase tracking-tighter">{d.m}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-3 bg-surface/50 rounded-xl border border-border/50">
                <p className="text-[10px] font-black text-textSecondary uppercase mb-1">Forecast Accuracy</p>
                <p className="text-lg font-black text-textPrimary">94.2%</p>
              </div>
              <div className="p-3 bg-surface/50 rounded-xl border border-border/50">
                <p className="text-[10px] font-black text-textSecondary uppercase mb-1">Projected Q3 Growth</p>
                <p className="text-lg font-black text-green-400">+28.4%</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
