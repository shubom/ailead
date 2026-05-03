import React, { useEffect, useState } from 'react';
import { useDealStore } from '../store/dealStore';
import { FiPlus, FiMessageSquare, FiCpu, FiPlay } from 'react-icons/fi';
import { useConfigStore } from '../store/useConfigStore';
import toast from 'react-hot-toast';

const DealsPipeline = () => {
  const { deals, fetchDeals, createDeal, analyzeConversation, isAnalyzing } = useDealStore();
  const { formatPrice } = useConfigStore();
  const [showNewDealModal, setShowNewDealModal] = useState(false);
  const [showAnalyzeModal, setShowAnalyzeModal] = useState(false);
  const [selectedDealId, setSelectedDealId] = useState(null);
  
  // Forms
  const [newDealForm, setNewDealForm] = useState({ title: '', value: '' });
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  const handleCreateDeal = async (e) => {
    e.preventDefault();
    await createDeal(newDealForm);
    setShowNewDealModal(false);
    setNewDealForm({ title: '', value: '' });
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!selectedDealId) return toast.error('Please select a deal first');
    if (!transcript.trim()) return toast.error('Please enter a conversation or transcript to analyze');
    
    const loadingToast = toast.loading('AI is processing the conversation...');
    const result = await analyzeConversation(selectedDealId, transcript);
    
    if (result) {
      toast.success('Analysis complete! Deal score updated.', { id: loadingToast });
      setShowAnalyzeModal(false);
      setTranscript('');
    } else {
      toast.error('AI analysis failed. Please check Ollama status.', { id: loadingToast });
    }
  };

  const loadExample = () => {
    setTranscript("Client: We are interested in the enterprise plan for 50 users.\nSales: That's great! It includes unlimited storage and priority support.\nClient: What is the price? We have a budget of around $5k.\nSales: For 50 users, it is $4,500 per year.\nClient: Okay, that fits. Can we see a demo next Tuesday?");
  };

  const getPriorityInfo = (prob) => {
    if (prob > 70) return { label: 'HOT 🔥', style: 'bg-red-500/10 text-red-400 border-red-500/20' };
    if (prob > 40) return { label: 'WARM ⚡', style: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' };
    return { label: 'COLD ❄️', style: 'bg-blue-500/10 text-blue-400 border-blue-500/20' };
  };

  const getStageColor = (stage) => {
    switch (stage) {
      case 'lead': return 'bg-gray-500/10 text-gray-400';
      case 'proposal': return 'bg-blue-500/10 text-blue-400';
      case 'negotiation': return 'bg-orange-500/10 text-orange-400';
      case 'closed_won': return 'bg-secondary/10 text-secondary';
      case 'closed_lost': return 'bg-red-500/10 text-red-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <div className="p-4 md:p-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary tracking-tight">Lead Priority Engine</h1>
          <p className="text-textSecondary mt-1">AI-driven prioritization for immediate revenue capture</p>
        </div>
        <button 
          onClick={() => setShowNewDealModal(true)}
          className="btn-primary flex items-center space-x-2 py-3 px-6 rounded-xl shadow-lg shadow-primary/20"
        >
          <FiPlus /> <span className="font-bold">Register New Opportunity</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {deals.map(deal => {
          const priority = getPriorityInfo(deal.probability || 0);
          return (
            <div key={deal._id} className="glass-panel p-5 hover:-translate-y-1 transition-transform duration-300 flex flex-col group border-transparent hover:border-border">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest border ${priority.style}`}>
                  {priority.label}
                </span>
                <span className="text-sm font-black text-textPrimary">{formatPrice(deal.value)}</span>
              </div>
              
              <div className="mb-4">
                <h3 className="text-lg font-bold text-textPrimary group-hover:text-primary transition-colors leading-snug">{deal.title}</h3>
                <span className={`inline-block mt-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-tighter ${getStageColor(deal.stage)}`}>
                  {deal.stage.replace('_', ' ')}
                </span>
              </div>

              {/* AI Strategic Insight */}
              {deal.probability > 60 && (
                <div className="mb-4 p-3 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">AI Recommendation</p>
                  <p className="text-xs text-textSecondary leading-relaxed italic">"Call immediately. Budget confirmed and high intent detected."</p>
                </div>
              )}
              
              <div className="mt-auto pt-4 border-t border-border/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black text-textSecondary flex items-center gap-1 uppercase">
                    <FiCpu className="text-accent" /> Conversion Prob
                  </span>
                  <span className="text-xs font-black text-textPrimary">{deal.probability || 0}%</span>
                </div>
                <div className="w-full bg-surface rounded-full h-1.5 mb-4">
                  <div 
                    className={`h-1.5 rounded-full shadow-[0_0_8px] transition-all duration-1000 ${deal.probability > 70 ? 'bg-secondary shadow-secondary/50' : deal.probability > 40 ? 'bg-yellow-400 shadow-yellow-400/50' : 'bg-red-400 shadow-red-400/50'}`} 
                    style={{ width: `${deal.probability || 0}%` }}
                  ></div>
                </div>

                <button 
                  onClick={() => { setSelectedDealId(deal._id); setShowAnalyzeModal(true); }}
                  className="w-full btn-secondary text-xs py-2.5 flex justify-center items-center gap-2 rounded-xl font-bold uppercase tracking-widest hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all"
                >
                  <FiMessageSquare /> Strategic AI Scan
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* New Deal Modal */}
      {showNewDealModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-panel w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Create New Deal</h2>
            <form onSubmit={handleCreateDeal} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1.5">Deal Title / Client</label>
                <input 
                  type="text" required
                  value={newDealForm.title} onChange={e => setNewDealForm({...newDealForm, title: e.target.value})}
                  className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none"
                  placeholder="e.g., Acme Corp API Integration"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1.5">Estimated Value ($)</label>
                <input 
                  type="number" required min="0"
                  value={newDealForm.value} onChange={e => setNewDealForm({...newDealForm, value: e.target.value})}
                  className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none"
                  placeholder="15000"
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowNewDealModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Analyze Conversation Modal */}
      {showAnalyzeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-panel w-full max-w-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <FiCpu className="text-accent text-xl" />
              <h2 className="text-xl font-bold">AI Conversation Analyzer</h2>
            </div>
            <p className="text-sm text-textSecondary mb-4">Paste the raw email thread, WhatsApp chat, or call transcript. AI will extract intent, budget, objections, and update the deal score.</p>
            
            <form onSubmit={handleAnalyze}>
              <div className="relative">
                <textarea 
                  value={transcript} onChange={e => setTranscript(e.target.value)}
                  className="w-full h-64 bg-surface border border-border rounded-lg py-3 px-4 focus:border-primary focus:outline-none resize-none font-mono text-sm text-textSecondary"
                  placeholder="Paste conversation here..."
                />
                {!transcript && (
                  <button 
                    type="button"
                    onClick={loadExample}
                    className="absolute top-4 right-4 text-[10px] bg-primary/20 text-primary px-2 py-1 rounded border border-primary/30 hover:bg-primary/30 transition-colors flex items-center gap-1"
                  >
                    <FiPlay size={10} /> Load Example
                  </button>
                )}
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowAnalyzeModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={isAnalyzing} className="btn-primary flex items-center gap-2">
                  {isAnalyzing ? <span className="animate-pulse">Analyzing...</span> : <span>Run AI Engine</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DealsPipeline;
