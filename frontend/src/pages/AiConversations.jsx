import React, { useEffect, useState } from 'react';
import { useDealStore } from '../store/dealStore';
import { FiMessageSquare, FiTrendingUp, FiTarget, FiAlertCircle, FiMessageCircle, FiCpu, FiDatabase } from 'react-icons/fi';
import AiHealthCheck from '../components/AiHealthCheck';
import AiFeedback from '../components/AiFeedback';
import { useConfigStore } from '../store/useConfigStore';

const AiConversations = () => {
  const { deals, fetchDeals, conversations, fetchConversations, isLoading } = useDealStore();
  const { formatPrice } = useConfigStore();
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
      fetchConversations(selectedDealId);
    }
  }, [selectedDealId, fetchConversations]);

  return (
    <div className="p-8 h-full flex flex-col">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary flex items-center gap-3">
            <FiMessageSquare className="text-primary" /> AI Deal Intelligence
          </h1>
          <p className="text-textSecondary mt-1">Review AI-extracted insights from client conversations</p>
          <div className="flex gap-2 mt-3">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 text-primary rounded-md text-[10px] font-bold border border-primary/20">
              <FiCpu /> LLaMA 3
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-secondary/10 text-secondary rounded-md text-[10px] font-bold border border-secondary/20">
              <FiDatabase /> RAG MEMORY
            </span>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <AiHealthCheck />
          <div className="w-64">
            <label className="block text-xs font-medium text-textSecondary mb-1">Filter by Deal</label>
            <select 
              value={selectedDealId}
              onChange={(e) => setSelectedDealId(e.target.value)}
              className="w-full bg-surface border border-border rounded-lg py-2 px-3 text-sm focus:border-primary focus:outline-none"
            >
              {deals.map(d => (
                <option key={d._id} value={d._id}>{d.title} ({formatPrice(d.value)})</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {isLoading ? (
        <div className="flex-1 flex justify-center items-center text-textSecondary">Loading insights...</div>
      ) : conversations.length === 0 ? (
        <div className="flex-1 glass-panel flex flex-col justify-center items-center text-center p-8">
          <FiMessageCircle className="text-4xl text-border mb-4" />
          <h3 className="text-lg font-medium text-textPrimary">No AI Analysis Found</h3>
          <p className="text-textSecondary text-sm max-w-sm mt-2">Go to the Deals Pipeline to paste a transcript and run the AI engine on this deal.</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-6">
          {conversations.map(conv => (
            <div key={conv._id} className="glass-panel p-6 border-l-4 border-l-primary">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-surface rounded-full text-xs font-mono text-textSecondary border border-border">
                    {new Date(conv.createdAt).toLocaleString()}
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium capitalize">
                    Source: {conv.source}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                 {/* Intent */}
                 <div className="bg-surface/50 rounded-lg p-4 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FiTarget className="text-blue-400" />
                      <h4 className="text-sm font-bold text-textPrimary">Client Intent</h4>
                    </div>
                    <p className="text-sm text-textSecondary">{conv.aiAnalysis.intent || 'N/A'}</p>
                 </div>
                 
                 {/* Sentiment & Urgency */}
                 <div className="bg-surface/50 rounded-lg p-4 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FiTrendingUp className="text-accent" />
                      <h4 className="text-sm font-bold text-textPrimary">Vibe Check</h4>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-textSecondary">Sentiment:</span>
                        <span className="font-medium capitalize text-textPrimary">{conv.aiAnalysis.sentiment || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-textSecondary">Urgency:</span>
                        <span className="font-medium capitalize text-textPrimary">{conv.aiAnalysis.urgency || 'N/A'}</span>
                      </div>
                    </div>
                 </div>

                 {/* Budget Hints */}
                 <div className="bg-surface/50 rounded-lg p-4 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-secondary font-bold">$</span>
                      <h4 className="text-sm font-bold text-textPrimary">Budget Info</h4>
                    </div>
                    <p className="text-sm text-textSecondary">{conv.aiAnalysis.budgetHints || 'No budget mentioned.'}</p>
                 </div>

                 {/* Objections */}
                 <div className="bg-surface/50 rounded-lg p-4 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FiAlertCircle className="text-yellow-400" />
                      <h4 className="text-sm font-bold text-textPrimary">Objections</h4>
                    </div>
                    {conv.aiAnalysis.objections && conv.aiAnalysis.objections.length > 0 ? (
                      <ul className="list-disc pl-4 text-sm text-textSecondary space-y-1">
                        {conv.aiAnalysis.objections.map((obj, i) => <li key={i}>{obj}</li>)}
                      </ul>
                    ) : (
                      <p className="text-sm text-textSecondary">None detected.</p>
                    )}
                 </div>
              </div>

              {/* AI Strategic Replies Section */}
              <div className="bg-primary/5 rounded-lg p-5 border border-primary/20">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-sm font-bold text-primary flex items-center gap-2">
                    <FiCpu /> AI Strategic Replies
                  </h4>
                  <div className="flex gap-2">
                    {['Professional', 'Empathetic', 'Urgent'].map(type => (
                      <button 
                        key={type}
                        className="px-3 py-1 bg-surface border border-border rounded text-[10px] font-bold text-textSecondary hover:border-primary hover:text-primary transition-all"
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="p-4 bg-background/50 rounded border border-border/50 relative group">
                  <p className="text-sm text-textPrimary italic">"{conv.aiAnalysis.suggestedReply || 'Select an archetype above to generate a strategic response...'}"</p>
                  <button className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 bg-surface rounded border border-border text-[10px] text-primary transition-all">Copy</button>
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <p className="text-[10px] text-textSecondary italic">Pro Tip: Use the 'Urgent' archetype if the client mentioned a hard deadline.</p>
                  <AiFeedback conversationId={conv._id} dealId={conv.dealId} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AiConversations;
