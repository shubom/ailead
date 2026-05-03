import React from 'react';
import { useConfigStore } from '../store/useConfigStore';
import { FiGlobe, FiDollarSign, FiSave, FiLock, FiBell } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Settings = () => {
  const { language, setLanguage, currency, setCurrency } = useConfigStore();

  const handleSave = () => {
    toast.success('Regional settings updated successfully!');
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-textPrimary">System Settings</h1>
        <p className="text-textSecondary">Manage your platform preferences and regional localization.</p>
      </header>

      {/* Localization Module */}
      <section className="glass-panel p-6">
        <h3 className="text-lg font-bold text-textPrimary mb-6 flex items-center gap-2">
          <FiGlobe className="text-primary" /> Localization & Region
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">Display Language</label>
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-surface border border-border rounded-lg py-2.5 px-3 focus:border-primary focus:outline-none transition-colors"
            >
              <option value="en">English (US)</option>
              <option value="hi">Hindi (India)</option>
              <option value="es">Spanish (Spain)</option>
              <option value="fr">French (France)</option>
            </select>
            <p className="text-[10px] text-textSecondary mt-2 italic">* AI analysis will prioritize this language.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">Primary Currency</label>
            <select 
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full bg-surface border border-border rounded-lg py-2.5 px-3 focus:border-primary focus:outline-none transition-colors"
            >
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
            <p className="text-[10px] text-textSecondary mt-2 italic">* All deal values will be converted based on real-time rates.</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex justify-end">
          <button onClick={handleSave} className="btn-primary flex items-center gap-2 px-6">
            <FiSave /> Save Changes
          </button>
        </div>
      </section>

      {/* Branding & Appearance Module */}
      <section className="glass-panel p-6 border-l-4 border-l-accent">
        <h3 className="text-lg font-bold text-textPrimary mb-6 flex items-center gap-2">
          <FiZap className="text-accent" /> Custom Branding & Theme
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <label className="block text-[10px] font-black text-textSecondary uppercase tracking-widest mb-3">Brand Logo URL</label>
            <div className="p-4 bg-surface rounded-xl border border-border/50 text-center">
              <div className="w-16 h-16 bg-background rounded-lg border border-dashed border-border flex items-center justify-center mx-auto mb-3">
                <FiZap className="text-accent" />
              </div>
              <input 
                type="text" 
                placeholder="https://logo.com/logo.png"
                className="w-full bg-background border border-border rounded p-2 text-[10px] focus:border-accent outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-1">
            <label className="block text-[10px] font-black text-textSecondary uppercase tracking-widest mb-3">Primary Theme Color</label>
            <div className="flex flex-wrap gap-3">
              {['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'].map(color => (
                <button 
                  key={color}
                  className="w-8 h-8 rounded-full border-2 border-background shadow-lg hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                ></button>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-dashed border-border flex items-center justify-center text-[10px] font-bold cursor-pointer">+</div>
            </div>
            <p className="text-[10px] text-textSecondary mt-4 leading-relaxed font-medium">This will update all buttons, charts, and primary accents across the workspace.</p>
          </div>

          <div className="md:col-span-1">
            <label className="block text-[10px] font-black text-textSecondary uppercase tracking-widest mb-3">Dashboard Aesthetic</label>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-xl">
                <span className="text-xs font-bold text-textPrimary">Glassmorphism</span>
                <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-white"></div></div>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-xl opacity-60">
                <span className="text-xs font-bold text-textPrimary">Classic Enterprise</span>
                <div className="w-4 h-4 rounded-full border border-border"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* WhatsApp Config */}
        <section className="glass-panel p-6 space-y-4">
          <h3 className="text-lg font-bold text-textPrimary flex items-center justify-between">
            <div className="flex items-center gap-2"><FiBell className="text-green-500" /> WhatsApp API</div>
            <div className="w-10 h-5 bg-green-500/20 border border-green-500/30 rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-3.5 h-3.5 bg-green-500 rounded-full"></div>
            </div>
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-textSecondary uppercase mb-1">WhatsApp Phone ID</label>
              <input className="w-full bg-surface border border-border rounded p-2 text-sm focus:border-primary outline-none" placeholder="1058473920..." />
            </div>
            <div>
              <label className="block text-[10px] font-black text-textSecondary uppercase mb-1">Access Token</label>
              <input type="password" title="Access Token" className="w-full bg-surface border border-border rounded p-2 text-sm focus:border-primary outline-none" placeholder="EAAB..." />
            </div>
          </div>
          <p className="text-[10px] text-textSecondary italic">Automated alerts for abandoned carts and new leads will use these credentials.</p>
        </section>

        {/* Email/SMTP Config */}
        <section className="glass-panel p-6 space-y-4">
          <h3 className="text-lg font-bold text-textPrimary flex items-center justify-between">
            <div className="flex items-center gap-2"><FiLock className="text-primary" /> SMTP (Email)</div>
            <div className="w-10 h-5 bg-primary/20 border border-primary/30 rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-3.5 h-3.5 bg-primary rounded-full"></div>
            </div>
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-black text-textSecondary uppercase mb-1">Host</label>
                <input className="w-full bg-surface border border-border rounded p-2 text-sm focus:border-primary outline-none" placeholder="smtp.gmail.com" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-textSecondary uppercase mb-1">Port</label>
                <input className="w-full bg-surface border border-border rounded p-2 text-sm focus:border-primary outline-none" placeholder="587" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-textSecondary uppercase mb-1">Username</label>
              <input className="w-full bg-surface border border-border rounded p-2 text-sm focus:border-primary outline-none" placeholder="noreply@company.com" />
            </div>
          </div>
          <p className="text-[10px] text-textSecondary italic">Required for sending verification emails and quotation exports.</p>
        </section>
      </div>

      {/* API & Developer Portal Module */}
      <section className="glass-panel p-6 border-l-4 border-l-primary">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-lg font-bold text-textPrimary flex items-center gap-2">
              <FiCpu className="text-primary" /> API & Developer Portal
            </h3>
            <p className="text-[10px] text-textSecondary font-medium mt-1 uppercase tracking-widest">Enterprise External Integrations</p>
          </div>
          <button className="btn-primary py-1.5 px-4 text-[10px] font-black uppercase tracking-widest rounded-lg">
            Generate New Token
          </button>
        </div>

        <div className="bg-background/50 rounded-xl border border-border/50 overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-surface/50 border-b border-border/50">
                <th className="px-4 py-3 font-black text-textSecondary uppercase tracking-tighter">Token Name</th>
                <th className="px-4 py-3 font-black text-textSecondary uppercase tracking-tighter">Key Preview</th>
                <th className="px-4 py-3 font-black text-textSecondary uppercase tracking-tighter">Status</th>
                <th className="px-4 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-4 font-bold text-textPrimary">Production Zapier Hub</td>
                <td className="px-4 py-4 font-mono text-textSecondary text-[10px]">sk_live_••••••••••••4f2a</td>
                <td className="px-4 py-4">
                  <span className="px-2 py-0.5 rounded-full bg-green-400/10 text-green-400 font-black text-[8px] uppercase tracking-widest">Active</span>
                </td>
                <td className="px-4 py-4 text-right">
                  <button className="text-red-400/70 hover:text-red-400 font-black text-[10px] uppercase">Revoke</button>
                </td>
              </tr>
              <tr className="border-t border-border/20">
                <td className="px-4 py-4 font-bold text-textPrimary">Local Dev Testing</td>
                <td className="px-4 py-4 font-mono text-textSecondary text-[10px]">sk_test_••••••••••••92bc</td>
                <td className="px-4 py-4">
                  <span className="px-2 py-0.5 rounded-full bg-textSecondary/10 text-textSecondary font-black text-[8px] uppercase tracking-widest">Expired</span>
                </td>
                <td className="px-4 py-4 text-right">
                  <button className="text-red-400/70 hover:text-red-400 font-black text-[10px] uppercase">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[10px] text-textSecondary mt-4 italic font-medium leading-relaxed">
          * Use these tokens to authenticate with our REST API. Never share your secret keys. View the <span className="text-primary hover:underline cursor-pointer">API Documentation</span> for endpoint details.
        </p>
      </section>

      <div className="flex justify-end pt-4">
        <button onClick={handleSave} className="btn-primary flex items-center gap-2 px-10 py-3 rounded-full font-black uppercase text-xs tracking-widest">
          <FiSave /> Global Save
        </button>
      </div>
    </div>
  );
};

export default Settings;
