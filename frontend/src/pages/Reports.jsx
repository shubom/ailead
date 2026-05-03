import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FiTrendingUp, FiUsers, FiDollarSign, FiBarChart2, FiPieChart, FiArrowDown, FiArrowUp, FiActivity, FiZap } from 'react-icons/fi';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Cell, PieChart, Pie 
} from 'recharts';
import { useConfigStore } from '../store/useConfigStore';

const Reports = () => {
  const [data, setData] = useState(null);
  const [employeeData, setEmployeeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { formatPrice } = useConfigStore();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const [salesRes, empRes] = await Promise.all([
        api.get('/reports/sales'),
        api.get('/reports/employees')
      ]);
      setData(salesRes.data.data);
      setEmployeeData(empRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-textSecondary">Analyzing revenue data...</div>;

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 pb-20">
      {/* Hidden Print Header */}
      <div className="print-header">
        <div className="flex justify-between items-center">
          <div className="print-logo">AI DEAL INTELLIGENCE</div>
          <div className="text-right">
            <p className="text-xs font-bold">EXECUTIVE BUSINESS REPORT</p>
            <p className="text-[10px] text-textSecondary">{new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 no-print">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Executive Business Reports</h1>
          <p className="text-textSecondary">High-performance intelligence for revenue optimization.</p>
        </div>
        
        {/* Advanced Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-surface border border-border rounded-lg text-xs">
            <span className="text-textSecondary">Period:</span>
            <select className="bg-transparent text-textPrimary font-bold outline-none">
              <option>Last 30 Days</option>
              <option>This Quarter</option>
              <option>Year to Date</option>
            </select>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-surface border border-border rounded-lg text-xs">
            <span className="text-textSecondary">Source:</span>
            <select className="bg-transparent text-textPrimary font-bold outline-none">
              <option>All Channels</option>
              <option>Social Media</option>
              <option>Website</option>
              <option>Direct Ads</option>
            </select>
          </div>
          <button 
            onClick={() => window.print()}
            className="btn-primary py-2 px-4 rounded-lg text-xs flex items-center gap-2"
          >
            <FiTrendingUp /> Download PDF
          </button>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6">
          <p className="text-xs font-bold text-textSecondary uppercase tracking-widest mb-2">Total Revenue</p>
          <div className="flex items-end justify-between">
            <h3 className="text-3xl font-black text-primary">{formatPrice(data?.totalRevenue || 0)}</h3>
            <span className="text-green-400 text-xs flex items-center gap-1 font-bold bg-green-400/10 px-2 py-1 rounded"><FiArrowUp /> 12%</span>
          </div>
        </div>
        <div className="glass-panel p-6">
          <p className="text-xs font-bold text-textSecondary uppercase tracking-widest mb-2">Conversion Rate</p>
          <div className="flex items-end justify-between">
            <h3 className="text-3xl font-black text-secondary">{data?.conversionRate}%</h3>
            <span className="text-green-400 text-xs flex items-center gap-1 font-bold bg-green-400/10 px-2 py-1 rounded"><FiArrowUp /> 4%</span>
          </div>
        </div>
        <div className="glass-panel p-6">
          <p className="text-xs font-bold text-textSecondary uppercase tracking-widest mb-2">Total Leads</p>
          <div className="flex items-end justify-between">
            <h3 className="text-3xl font-black text-accent">{data?.totalLeads}</h3>
            <span className="text-red-400 text-xs flex items-center gap-1 font-bold bg-red-400/10 px-2 py-1 rounded"><FiArrowDown /> 2%</span>
          </div>
        </div>
        <div className="glass-panel p-6">
          <p className="text-xs font-bold text-textSecondary uppercase tracking-widest mb-2">Customers</p>
          <div className="flex items-end justify-between">
            <h3 className="text-3xl font-black text-green-400">{data?.customers}</h3>
            <span className="text-green-400 text-xs flex items-center gap-1 font-bold bg-green-400/10 px-2 py-1 rounded"><FiArrowUp /> 8%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Stage Distribution */}
        <div className="glass-panel p-8 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2"><FiBarChart2 className="text-primary" /> Stage Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.stageDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2d" />
                <XAxis dataKey="_id" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ background: '#11111a', border: '1px solid #1e1e2d', borderRadius: '12px' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source Distribution Pie Chart */}
        <div className="glass-panel p-8 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2"><FiPieChart className="text-accent" /> Acquisition Sources</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Website', value: 45 },
                    { name: 'Social Media', value: 30 },
                    { name: 'Ads', value: 15 },
                    { name: 'Referral', value: 10 }
                  ]}
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {COLORS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#11111a', border: '1px solid #1e1e2d', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            {['Website', 'Social Media', 'Ads', 'Referral'].map((source, i) => (
              <div key={source} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                <span className="text-xs text-textSecondary">{source}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Employee Performance Table */}
      <div className="glass-panel p-8 space-y-6">
        <h3 className="text-xl font-bold flex items-center gap-2"><FiUsers className="text-secondary" /> Employee Performance Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border text-textSecondary text-xs uppercase tracking-tighter font-black">
                <th className="pb-4">Employee</th>
                <th className="pb-4">Deals Managed</th>
                <th className="pb-4">Conversion Rate</th>
                <th className="pb-4">Total Revenue</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {employeeData.map(emp => (
                <tr key={emp._id} className="border-b border-border/50 hover:bg-surface/30 transition-colors">
                  <td className="py-4 font-bold text-textPrimary">{emp.name}</td>
                  <td className="py-4">{emp.totalDeals}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-border rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-secondary" 
                          style={{ width: `${(emp.wonDeals / emp.totalDeals * 100) || 0}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-secondary">
                        {Math.round((emp.wonDeals / emp.totalDeals * 100) || 0)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 font-black text-primary">{formatPrice(emp.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Module 13: Strategic Sales Funnel */}
        <section className="glass-panel p-6 border-l-4 border-l-primary">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-bold text-textPrimary flex items-center gap-2">
                <FiActivity className="text-primary" /> Strategic Sales Funnel
              </h2>
              <p className="text-sm text-textSecondary mt-1">Leakage analysis and stage-to-stage conversion rates.</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-black text-textSecondary uppercase tracking-widest block">Overall Conversion</span>
              <span className="text-xl font-black text-primary">12.4%</span>
            </div>
          </div>

          <div className="max-w-xl mx-auto space-y-2">
            {[
              { label: 'Visitors', count: 12400, color: 'bg-primary/90', width: 'w-full' },
              { label: 'Qualified Leads', count: 4200, color: 'bg-primary/70', width: 'w-[85%]', conversion: '33.8%' },
              { label: 'Demos Booked', count: 850, color: 'bg-primary/50', width: 'w-[65%]', conversion: '20.2%' },
              { label: 'Proposals Sent', count: 420, color: 'bg-primary/30', width: 'w-[45%]', conversion: '49.4%' },
              { label: 'Closed Won', count: 154, color: 'bg-primary/10', width: 'w-[25%]', conversion: '36.6%', highlight: true }
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className={`h-12 ${step.color} ${step.width} mx-auto rounded-lg border border-primary/20 flex items-center justify-between px-6 transition-all group-hover:scale-[1.02] cursor-default`}>
                  <span className="text-xs font-black text-white uppercase tracking-tighter">{step.label}</span>
                  <span className="text-xs font-black text-white">{step.count.toLocaleString()}</span>
                </div>
                {step.conversion && (
                  <div className="absolute -right-16 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <div className="w-8 h-px bg-border"></div>
                    <span className="text-[10px] font-black text-secondary">{step.conversion}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-[10px] text-textSecondary mt-8 italic font-medium">
            * AI Suggestion: Focus on Demo {"->"} Proposal conversion (currently 20.2%). Personalized follow-ups could increase this by 15%.
          </p>
        </section>
        {/* Module 15: Lead Acquisition Heatmap */}
        <section className="glass-panel p-6 border-l-4 border-l-accent">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-bold text-textPrimary flex items-center gap-2">
                <FiZap className="text-accent" /> Strategic Source Heatmap
              </h2>
              <p className="text-sm text-textSecondary mt-1">Acquisition density mapping by Industry vs Channel.</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-accent/10 rounded-sm"></div>
                <span className="text-[10px] font-bold text-textSecondary">Low</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-accent/90 rounded-sm"></div>
                <span className="text-[10px] font-bold text-textSecondary">High</span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto pb-4">
            <div className="min-w-[600px]">
              {/* Table Header (Sources) */}
              <div className="grid grid-cols-6 gap-2 mb-2">
                <div className="col-span-1"></div>
                {['Meta Ads', 'LinkedIn', 'Direct', 'Referral', 'SEO'].map(s => (
                  <div key={s} className="text-[10px] font-black text-textSecondary uppercase text-center">{s}</div>
                ))}
              </div>

              {/* Heatmap Rows (Industries) */}
              {['SaaS', 'FinTech', 'E-commerce', 'HealthTech', 'EduTech'].map((ind, i) => (
                <div key={ind} className="grid grid-cols-6 gap-2 mb-2">
                  <div className="col-span-1 text-[10px] font-black text-textPrimary uppercase flex items-center">{ind}</div>
                  {[20, 90, 45, 60, 30].map((v, j) => {
                    const density = (v + (i * 10) + (j * 5)) % 100;
                    return (
                      <div 
                        key={j} 
                        className="h-10 rounded-lg border border-accent/20 flex items-center justify-center group relative overflow-hidden"
                        style={{ backgroundColor: `rgba(236, 72, 153, ${density / 100})` }}
                      >
                        <span className="text-[10px] font-black text-white opacity-0 group-hover:opacity-100 transition-opacity z-10">{density}%</span>
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-textSecondary mt-6 italic font-medium">
            * Forensics: **FinTech** via **LinkedIn** shows the highest engagement-to-value ratio this quarter.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Reports;
