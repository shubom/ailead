import React, { useEffect, useState } from 'react';
import { useDealStore } from '../store/dealStore';
import { useAutomationStore } from '../store/automationStore';
import { FiClock, FiMail, FiMessageCircle, FiAlertTriangle, FiCpu, FiShield } from 'react-icons/fi';

const Automations = () => {
  const { deals, fetchDeals } = useDealStore();
  const { 
    followups, fetchFollowups, scheduleFollowup, 
    handleObjection, isHandlingObjection, objectionStrategy, isLoading 
  } = useAutomationStore();

  const [selectedDealId, setSelectedDealId] = useState('');
  
  // Followup Form
  const [fType, setFType] = useState('email');
  const [fDate, setFDate] = useState('');
  const [fContent, setFContent] = useState('');

  // Objection Form
  const [objectionText, setObjectionText] = useState('');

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
      fetchFollowups(selectedDealId);
    }
  }, [selectedDealId, fetchFollowups]);

  const handleSchedule = async (e) => {
    e.preventDefault();
    if (!selectedDealId || !fDate || !fContent) return;
    const success = await scheduleFollowup(selectedDealId, fType, new Date(fDate).toISOString(), fContent);
    if (success) {
      setFContent('');
      setFDate('');
    }
  };

  const handleObjectionSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDealId || !objectionText) return;
    await handleObjection(selectedDealId, objectionText);
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary flex items-center gap-3">
            <FiClock className="text-primary" /> Automations & AI Agent
          </h1>
          <p className="text-textSecondary mt-1">Schedule smart follow-ups and handle client objections instantly</p>
        </div>
        
        <div className="w-64">
          <label className="block text-xs font-medium text-textSecondary mb-1">Select Deal Context</label>
          <select 
            value={selectedDealId}
            onChange={(e) => setSelectedDealId(e.target.value)}
            className="w-full bg-surface border border-border rounded-lg py-2 px-3 text-sm focus:border-primary focus:outline-none"
          >
            {deals.map(d => (
              <option key={d._id} value={d._id}>{d.title} (${d.value})</option>
            ))}
          </select>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-2 gap-8 pb-10">
        
        {/* Left Column: Follow-ups */}
        <div className="space-y-6">
          <div className="glass-panel p-6">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
              <FiMail className="text-blue-400" /> Schedule Follow-up
            </h2>
            <form onSubmit={handleSchedule} className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-medium text-textSecondary mb-1">Channel</label>
                  <select value={fType} onChange={e => setFType(e.target.value)} className="w-full bg-surface border border-border rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-primary">
                    <option value="email">Email</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-medium text-textSecondary mb-1">Date & Time</label>
                  <input type="datetime-local" required value={fDate} onChange={e => setFDate(e.target.value)} className="w-full bg-surface border border-border rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-primary text-textSecondary" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-textSecondary mb-1">Message Template</label>
                <textarea required value={fContent} onChange={e => setFContent(e.target.value)} className="w-full h-24 bg-surface border border-border rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-primary resize-none" placeholder="Hey, just following up on the proposal sent yesterday..." />
              </div>
              <button disabled={isLoading} type="submit" className="w-full btn-primary py-2 text-sm">Schedule to Queue</button>
            </form>
          </div>

          <div className="glass-panel p-6">
            <h2 className="text-lg font-bold mb-4">Queued Follow-ups</h2>
            <div className="space-y-3">
              {followups.length === 0 ? (
                <p className="text-sm text-textSecondary">No scheduled follow-ups for this deal.</p>
              ) : (
                followups.map(f => (
                  <div key={f._id} className="p-3 bg-surface/50 border border-border rounded-lg flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {f.type === 'email' ? <FiMail className="text-blue-400 text-xs" /> : <FiMessageCircle className="text-green-400 text-xs" />}
                        <span className="text-xs font-bold uppercase tracking-wider">{f.type}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-sm uppercase ${f.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : f.status === 'sent' ? 'bg-secondary/20 text-secondary' : 'bg-red-500/20 text-red-400'}`}>{f.status}</span>
                      </div>
                      <p className="text-xs text-textSecondary">{new Date(f.scheduledAt).toLocaleString()}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Objection Handler */}
        <div className="space-y-6">
          <div className="glass-panel p-6 border-t-4 border-t-accent">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
              <FiShield className="text-accent" /> AI Objection Handler
            </h2>
            <p className="text-sm text-textSecondary mb-4">Did the client push back? Enter their objection and the AI will craft a strategic rebuttal based on the deal context.</p>
            
            <form onSubmit={handleObjectionSubmit} className="space-y-4">
              <div>
                <textarea required value={objectionText} onChange={e => setObjectionText(e.target.value)} className="w-full h-20 bg-surface border border-border rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-accent resize-none font-mono" placeholder='"Your price is way too high compared to the competitors..."' />
              </div>
              <button disabled={isHandlingObjection} type="submit" className="btn-primary w-full py-2 text-sm flex justify-center items-center gap-2 bg-accent hover:bg-accent/80 shadow-accent/20">
                {isHandlingObjection ? <span className="animate-pulse">Consulting AI...</span> : <><FiCpu /> Generate Strategy</>}
              </button>
            </form>
          </div>

          {objectionStrategy && (
            <div className="glass-panel p-6 animate-fade-in-up">
              <h3 className="text-md font-bold mb-4 flex items-center gap-2 text-green-400"><FiCheck /> AI Strategy Ready</h3>
              
              <div className="mb-6">
                <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Suggested Reply (Copy/Paste)</h4>
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm text-textPrimary leading-relaxed italic">"{objectionStrategy.aiReply}"</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Internal Negotiation Strategy</h4>
                <div className="p-4 bg-surface/80 border border-border rounded-lg">
                  <p className="text-sm text-textPrimary leading-relaxed">{objectionStrategy.negotiationStrategy}</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

// Simple FiCheck for the UI
const FiCheck = () => <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><polyline points="20 6 9 17 4 12"></polyline></svg>;

export default Automations;
