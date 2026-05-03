import React, { useEffect, useState } from 'react';
import { useDealStore } from '../store/dealStore';
import { useIntelligenceStore } from '../store/intelligenceStore';
import { FiDollarSign, FiActivity, FiZap, FiTarget, FiAlertCircle, FiMessageSquare } from 'react-icons/fi';

const Intelligence = () => {
  const { deals, fetchDeals } = useDealStore();
  const { 
    pricingInfo, fetchPricingIntelligence, isLoadingPricing,
    ghostClients, runGhostRecovery, isLoadingGhosts
  } = useIntelligenceStore();

  const [selectedDealId, setSelectedDealId] = useState('');

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  useEffect(() => {
    if (deals.length > 0 && !selectedDealId) {
      setSelectedDealId(deals[0]._id);
    }
  }, [deals]);

  const handleFetchPricing = () => {
    if (selectedDealId) {
      fetchPricingIntelligence(selectedDealId);
    }
  };

  const handleRunGhostScan = () => {
    runGhostRecovery();
  };

  return (
    <div className="p-4 md:p-8 h-full flex flex-col space-y-8 pb-20">
      <header>
        <h1 className="text-3xl font-black text-textPrimary tracking-tight flex items-center gap-3">
          <FiZap className="text-primary animate-pulse" /> Strategic Intelligence Hub
        </h1>
        <p className="text-textSecondary mt-1 font-medium">Enterprise data modeling and revenue recovery suites</p>
      </header>

      <div className="flex-1 overflow-y-auto space-y-12 pr-2 scrollbar-hide">
        
        {/* Customer 360° Profile Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <FiTarget className="text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-textPrimary">Customer 360° Profile</h2>
              <p className="text-xs text-textSecondary font-bold uppercase tracking-widest">Holistic behavioral mapping</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Quick Profile Summary */}
            <div className="lg:col-span-1 glass-panel p-6 space-y-6">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-surface border-4 border-primary/20 mx-auto mb-4 flex items-center justify-center text-3xl font-black text-primary">
                  JD
                </div>
                <h3 className="text-lg font-bold text-textPrimary">James Douglas</h3>
                <p className="text-xs text-textSecondary font-medium">Chief Technology Officer</p>
              </div>
              <div className="space-y-4 pt-4 border-t border-border/50">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-textSecondary">Total LTV</span>
                  <span className="font-black text-secondary">$12,400</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-textSecondary">Sentiment</span>
                  <span className="font-black text-green-400">POSITIVE</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-textSecondary">Velocity</span>
                  <span className="font-black text-primary">HIGH</span>
                </div>
              </div>
            </div>

            {/* Behavioral Timeline & AI Insights */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel p-6">
                <h4 className="text-xs font-black text-textSecondary uppercase tracking-widest mb-4">Strategic AI Insights</h4>
                <div className="space-y-4">
                  <div className="p-3 bg-surface rounded-xl border border-border/50">
                    <p className="text-xs font-bold text-textPrimary mb-1">Preferred Channel</p>
                    <p className="text-xs text-textSecondary leading-relaxed">System has detected 85% higher responsiveness on **WhatsApp** compared to Email.</p>
                  </div>
                  <div className="p-3 bg-surface rounded-xl border border-border/50">
                    <p className="text-xs font-bold text-textPrimary mb-1">Buying Trigger</p>
                    <p className="text-xs text-textSecondary leading-relaxed">Reacts strongly to **Security** and **Compliance** focused messaging.</p>
                  </div>
                </div>
              </div>

              <div className="glass-panel p-6 relative overflow-hidden">
                <h4 className="text-xs font-black text-textSecondary uppercase tracking-widest mb-4">Intent Heatmap</h4>
                <div className="h-32 flex items-end gap-1 px-2">
                  {[40, 70, 90, 60, 45, 80, 100, 95, 85].map((h, i) => (
                    <div key={i} className="flex-1 bg-primary/20 rounded-t-sm relative group" style={{ height: `${h}%` }}>
                      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 px-1">
                  <span className="text-[8px] font-bold text-textSecondary uppercase">Jan</span>
                  <span className="text-[8px] font-bold text-textSecondary uppercase">Now</span>
                </div>
                <p className="text-[10px] text-textSecondary mt-4 italic font-medium">Customer intent peaked during the 'Compliance' webinar view.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Module 9: Pricing Intelligence Engine */}
        <section className="glass-panel p-6 border-l-4 border-l-secondary">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FiDollarSign className="text-secondary" /> Pricing Intelligence Engine
              </h2>
              <p className="text-sm text-textSecondary mt-1">Simulate discount strategies and profitability based on past closed-won data.</p>
            </div>
            <div className="flex items-center gap-3">
              <select 
                value={selectedDealId}
                onChange={(e) => setSelectedDealId(e.target.value)}
                className="bg-surface border border-border rounded-lg py-2 px-3 text-sm focus:border-secondary focus:outline-none"
              >
                {deals.map(d => (
                  <option key={d._id} value={d._id}>{d.title} (${d.value})</option>
                ))}
              </select>
              <button onClick={handleFetchPricing} disabled={isLoadingPricing || !selectedDealId} className="btn-primary bg-secondary hover:bg-secondary/80 flex items-center gap-2">
                {isLoadingPricing ? <span className="animate-pulse">Analyzing...</span> : <><FiTarget /> Analyze Pricing</>}
              </button>
            </div>
          </div>

          {pricingInfo && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in-up">
              <div className="bg-surface/50 p-4 rounded-xl border border-border/50">
                <p className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Suggested Range</p>
                <p className="text-2xl font-bold text-secondary">${pricingInfo.suggestedRange?.min?.toLocaleString()} - ${pricingInfo.suggestedRange?.max?.toLocaleString()}</p>
              </div>
              <div className="bg-surface/50 p-4 rounded-xl border border-border/50">
                <p className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Profitability</p>
                <p className="text-sm text-textPrimary font-medium">{pricingInfo.profitabilityPrediction}</p>
              </div>
              <div className="bg-surface/50 p-4 rounded-xl border border-border/50 md:col-span-2">
                <p className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Discount Strategy</p>
                <p className="text-sm text-textPrimary italic">"{pricingInfo.discountStrategy}"</p>
              </div>
              <div className="bg-surface/50 p-4 rounded-xl border border-border/50 md:col-span-4">
                <p className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Upsell Opportunities</p>
                <div className="flex flex-wrap gap-2">
                  {pricingInfo.upsellOpportunities?.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-secondary/10 text-secondary text-xs rounded-full border border-secondary/20">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Module 10: Ghost Client Recovery */}
        <section className="glass-panel p-6 border-l-4 border-l-red-500">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FiActivity className="text-red-500" /> Ghost Client Recovery Engine
              </h2>
              <p className="text-sm text-textSecondary mt-1">Automatically detect silent leads (7+ days inactive) and deploy AI re-engagement sequences.</p>
            </div>
            <button onClick={handleRunGhostScan} disabled={isLoadingGhosts} className="btn-primary bg-red-500 hover:bg-red-600 shadow-red-500/20 flex items-center gap-2">
              {isLoadingGhosts ? <span className="animate-pulse">Scanning DB...</span> : <><FiActivity /> Run Radar Scan</>}
            </button>
          </div>

          {ghostClients.length > 0 ? (
            <div className="space-y-4 animate-fade-in-up">
              {ghostClients.map(ghost => (
                <div key={ghost.dealId} className="bg-surface border border-red-500/30 rounded-xl p-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-2 h-full bg-red-500/50"></div>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-textPrimary">{ghost.dealTitle}</h3>
                      <p className="text-sm text-red-400 font-medium flex items-center gap-1"><FiAlertCircle /> Inactive for {ghost.daysInactive} days</p>
                    </div>
                    <button className="btn-primary py-1.5 px-4 text-xs">Deploy Sequence</button>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="p-3 bg-background/50 rounded-lg border border-border/50">
                      <p className="text-xs font-bold text-textSecondary mb-1">Generated Subject Line</p>
                      <p className="text-sm font-medium">"{ghost.recoveryStrategy.subjectLine}"</p>
                    </div>
                    <div className="p-3 bg-background/50 rounded-lg border border-border/50">
                      <p className="text-xs font-bold text-textSecondary mb-1">Alternative Offer Snippet</p>
                      <p className="text-sm text-secondary font-medium">{ghost.recoveryStrategy.alternativeOffer}</p>
                    </div>
                    <div className="lg:col-span-2 p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <p className="text-xs font-bold text-primary mb-2">Full Email Body</p>
                      <p className="text-sm text-textPrimary leading-relaxed whitespace-pre-wrap">{ghost.recoveryStrategy.emailBody}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center border border-dashed border-border rounded-xl bg-surface/20">
              <p className="text-sm text-textSecondary">No ghost clients detected. Run a scan to find leads that have gone cold.</p>
            </div>
          )}
        </section>

        {/* Module 16: AI Customer Health & Risk Matrix */}
        <section className="glass-panel p-6 border-l-4 border-l-green-400">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-bold text-textPrimary flex items-center gap-2">
                <FiActivity className="text-green-400" /> AI Customer Health Matrix
              </h2>
              <p className="text-sm text-textSecondary mt-1">Real-time churn prediction and account sentiment analysis.</p>
            </div>
            <span className="text-[10px] font-black text-textSecondary uppercase tracking-widest">Global Health: 84%</span>
          </div>

          <div className="space-y-4">
            {[
              { name: 'Skyline Ventures', score: 92, status: 'Healthy', label: 'bg-green-400/10 text-green-400' },
              { name: 'Omni Retail Inc', score: 45, status: 'At Risk', label: 'bg-red-400/10 text-red-400' },
              { name: 'TechFlow Corp', score: 78, status: 'Stingy', label: 'bg-yellow-400/10 text-yellow-400' },
              { name: 'Nexus Solutions', score: 15, status: 'Churn Warning', label: 'bg-red-500/20 text-red-500' }
            ].map((account, i) => (
              <div key={i} className="p-4 bg-surface/30 rounded-xl border border-border/50 hover:border-green-400/30 transition-all group">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center font-black text-xs text-textPrimary">
                      {account.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-textPrimary">{account.name}</p>
                      <p className="text-[10px] text-textSecondary uppercase font-black tracking-tighter">Account Score: {account.score}/100</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${account.label}`}>
                    {account.status}
                  </span>
                </div>
                <div className="w-full bg-background h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${account.score > 80 ? 'bg-green-400' : account.score > 50 ? 'bg-yellow-400' : 'bg-red-400'}`} 
                    style={{ width: `${account.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[10px] text-textSecondary mt-6 italic font-medium">
            * AI Warning: **Nexus Solutions** engagement dropped by 65% last week. Recommended action: Strategic Account Review.
          </p>
        </section>
        {/* Module 17: AI Strategic Meeting Summarizer */}
        <section className="glass-panel p-6 border-l-4 border-l-purple-400">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-textPrimary flex items-center gap-2">
                <FiMessageSquare className="text-purple-400" /> AI Strategic Summarizer
              </h2>
              <p className="text-sm text-textSecondary mt-1">Convert raw meeting transcripts into executive action items.</p>
            </div>
            <button className="btn-primary py-1.5 px-4 text-[10px] font-black uppercase tracking-widest rounded-lg">
              Summarize Now
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="block text-[10px] font-black text-textSecondary uppercase tracking-widest">Raw Transcript / Meeting Notes</label>
              <textarea 
                placeholder="Paste your Zoom/Meet transcript here..."
                className="w-full h-40 bg-background border border-border rounded-xl p-4 text-xs text-textPrimary focus:border-purple-400 outline-none resize-none"
              ></textarea>
            </div>
            <div className="bg-surface/30 rounded-xl border border-border/50 p-4 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <FiZap className="text-yellow-400" />
                <span className="text-[10px] font-black text-textPrimary uppercase tracking-widest">AI Output: Executive Summary</span>
              </div>
              <div className="space-y-3 opacity-60">
                <div className="h-2 bg-textSecondary/20 rounded w-full"></div>
                <div className="h-2 bg-textSecondary/20 rounded w-5/6"></div>
                <div className="h-2 bg-textSecondary/20 rounded w-4/6"></div>
              </div>
              <div className="pt-4 border-t border-border/50">
                <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-2">Detected Next Steps:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-xs text-textSecondary"><div className="w-1 h-1 rounded-full bg-purple-400"></div> Send technical documentation</li>
                  <li className="flex items-center gap-2 text-xs text-textSecondary"><div className="w-1 h-1 rounded-full bg-purple-400"></div> Schedule follow-up with CTO</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Intelligence;
