import React, { useEffect, useState } from 'react';
import { useDealStore } from '../store/dealStore';
import { useProposalStore } from '../store/proposalStore';
import { FiFileText, FiCpu, FiCheck, FiX, FiDownload } from 'react-icons/fi';

const AiProposals = () => {
  const { deals, fetchDeals } = useDealStore();
  const { proposals, fetchProposals, generateProposal, isGenerating, isLoading } = useProposalStore();
  const [selectedDealId, setSelectedDealId] = useState('');

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  useEffect(() => {
    if (deals.length > 0 && !selectedDealId) {
      setSelectedDealId(deals[0]._id);
    }
  }, [deals]);

  useEffect(() => {
    if (selectedDealId) {
      fetchProposals(selectedDealId);
    }
  }, [selectedDealId, fetchProposals]);

  const handleGenerate = async () => {
    if (!selectedDealId) return;
    await generateProposal(selectedDealId);
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary flex items-center gap-3">
            <FiFileText className="text-primary" /> Strategic AI Quoting
          </h1>
          <p className="text-textSecondary mt-1">Enterprise-grade quotation engine with predictive margin analysis</p>
        </div>
        
        <div className="flex flex-wrap gap-4 items-end justify-end flex-1">
          <div className="w-full md:w-64">
            <label className="block text-xs font-black uppercase tracking-widest text-textSecondary mb-1">Select Deal</label>
            <select 
              value={selectedDealId}
              onChange={(e) => setSelectedDealId(e.target.value)}
              className="w-full bg-surface border border-border rounded-xl py-2.5 px-4 text-sm font-bold text-textPrimary focus:border-primary focus:outline-none shadow-inner"
            >
              {deals.map(d => (
                <option key={d._id} value={d._id}>{d.title} ({d.value})</option>
              ))}
            </select>
          </div>
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !selectedDealId}
            className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap h-[42px] px-8 rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-primary/20"
          >
            {isGenerating ? <span className="animate-pulse">Analyzing...</span> : <><FiCpu /> Generate Strategy</>}
          </button>
        </div>
      </header>

      {isLoading ? (
        <div className="flex-1 flex justify-center items-center text-textSecondary">Analyzing deal architecture...</div>
      ) : proposals.length === 0 ? (
        <div className="flex-1 glass-panel flex flex-col justify-center items-center text-center p-8">
          <div className="w-20 h-20 rounded-full bg-surface border border-border flex items-center justify-center text-4xl text-border mb-6">
            <FiFileText />
          </div>
          <h3 className="text-xl font-bold text-textPrimary">Intelligence Required</h3>
          <p className="text-textSecondary text-sm max-w-sm mt-2 font-medium">Select an opportunity to generate a high-conversion strategic proposal.</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-8 pr-2 scrollbar-hide">
          {proposals.map(proposal => (
            <div key={proposal._id} className="glass-panel p-8 border-transparent hover:border-border transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8 border-b border-border/50 pb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h2 className="text-2xl font-black text-textPrimary tracking-tight">{proposal.content.title}</h2>
                    <span className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${
                      proposal.status === 'draft' ? 'bg-gray-500/10 text-gray-400 border border-gray-500/20' :
                      proposal.status === 'sent' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                      'bg-secondary/10 text-secondary border border-secondary/20'
                    }`}>
                      {proposal.status}
                    </span>
                  </div>
                  <p className="text-xs text-textSecondary font-bold">Ref: {proposal._id.substring(18).toUpperCase()} | Timestamp: {new Date(proposal.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button className="flex-1 md:flex-none btn-secondary flex items-center justify-center gap-2 py-2.5 px-6 rounded-xl font-bold text-xs uppercase tracking-widest"><FiDownload /> Export PDF</button>
                  <button className="flex-1 md:flex-none btn-primary py-2.5 px-8 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20">Execute Send</button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Proposal Content */}
                <div className="lg:col-span-3 space-y-8">
                  <div>
                    <h3 className="text-xs font-black text-primary uppercase tracking-widest mb-3 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Executive Strategy
                    </h3>
                    <p className="text-sm text-textSecondary leading-relaxed font-medium bg-surface/30 p-4 rounded-xl border border-border/50">{proposal.content.executiveSummary}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xs font-black text-secondary uppercase tracking-widest mb-3 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Core Deliverables
                      </h3>
                      <ul className="space-y-3">
                        {proposal.content.scopeOfWork.map((item, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-textSecondary font-medium">
                            <FiCheck className="text-secondary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-6">
                      <div className="p-5 bg-accent/5 rounded-2xl border border-accent/10">
                        <h3 className="text-xs font-black text-accent uppercase tracking-widest mb-2 flex items-center gap-2">
                          <FiCpu /> AI Strategic Pricing
                        </h3>
                        <p className="text-xs text-textSecondary italic leading-relaxed">"Recommend mid-tier pricing with 10% bundle discount. High intent for 'Scale' features detected in last conversation."</p>
                      </div>
                      
                      <div className="p-5 bg-purple-500/5 rounded-2xl border border-purple-500/10">
                        <h3 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                          <FiTrendingUp /> Margin Analysis
                        </h3>
                        <div className="flex items-end justify-between">
                          <div>
                            <p className="text-2xl font-black text-textPrimary">32.4%</p>
                            <p className="text-[10px] text-textSecondary font-bold">PROJECTED MARGIN</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-green-400">OPTIMAL</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pricing Table */}
                <div className="bg-surface/50 p-6 rounded-2xl border border-border shadow-inner flex flex-col">
                  <h3 className="text-xs font-black text-textSecondary uppercase tracking-widest mb-6">Investment Matrix</h3>
                  <div className="space-y-4 flex-1">
                    {proposal.pricingTable.map((item, idx) => (
                      <div key={idx} className="space-y-1 pb-3 border-b border-border/30">
                        <div className="flex justify-between items-center">
                          <p className="text-sm font-bold text-textPrimary">{item.item}</p>
                          <p className="text-sm font-black text-textPrimary">${item.price.toLocaleString()}</p>
                        </div>
                        <p className="text-[10px] text-textSecondary font-medium line-clamp-1">{item.description}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t-2 border-dashed border-border">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-xs font-bold text-textSecondary">Total Investment</p>
                      <p className="text-xl font-black text-secondary">${proposal.totalValue.toLocaleString()}</p>
                    </div>
                    <p className="text-[10px] text-textSecondary text-center mt-4 bg-surface py-2 rounded-lg border border-border/50">Terms: Net 30</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AiProposals;
