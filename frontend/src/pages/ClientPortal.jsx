import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { FiCheck, FiDownload, FiCreditCard, FiCpu, FiShield } from 'react-icons/fi';

const ClientPortal = () => {
  const { id } = useParams();
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchProposal = async () => {
      try {
        const res = await axios.get(`/api/v1/portal/proposals/${id}`);
        setProposal(res.data.data);
      } catch (err) {
        setError('Proposal not found or has expired.');
      } finally {
        setLoading(false);
      }
    };
    fetchProposal();
  }, [id]);

  const handleAccept = async () => {
    setProcessing(true);
    try {
      await axios.patch(`/api/v1/portal/proposals/${id}/accept`);
      setProposal({ ...proposal, status: 'accepted' });
    } catch (err) {
      alert('Failed to accept proposal.');
    } finally {
      setProcessing(false);
    }
  };

  const handlePayment = async () => {
    setProcessing(true);
    try {
      const res = await axios.post(`/api/v1/portal/payments/checkout`, { proposalId: id });
      window.location.href = res.data.url;
    } catch (err) {
      alert('Payment failed to initialize.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center bg-background text-textPrimary">Loading Proposal...</div>;
  if (error) return <div className="h-screen flex items-center justify-center bg-background text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <FiCpu className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-textPrimary">{proposal.orgId.name}</h1>
              <p className="text-sm text-textSecondary">Official Proposal</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-textSecondary hover:bg-surface transition-colors">
              <FiDownload /> Download PDF
            </button>
          </div>
        </header>

        <div className="glass-panel p-8 border-t-4 border-t-primary">
          <div className="flex justify-between items-start mb-8 border-b border-border pb-6">
            <div>
              <h2 className="text-3xl font-bold text-textPrimary mb-2">{proposal.content.title}</h2>
              <p className="text-textSecondary">Date Issued: {new Date(proposal.createdAt).toLocaleDateString()}</p>
            </div>
            <div className={`px-4 py-1.5 rounded-full text-sm font-bold uppercase ${
              proposal.status === 'accepted' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'
            }`}>
              {proposal.status}
            </div>
          </div>

          <div className="space-y-8 mb-10">
            <section>
              <h3 className="text-lg font-bold text-textPrimary mb-4">Executive Summary</h3>
              <p className="text-textSecondary leading-relaxed whitespace-pre-wrap">{proposal.content.executiveSummary}</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-textPrimary mb-4">Scope of Work</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {proposal.content.scopeOfWork.map((item, i) => (
                  <li key={i} className="flex gap-3 text-textSecondary bg-surface/30 p-3 rounded-lg border border-border/50">
                    <FiCheck className="text-secondary shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-surface/50 p-6 rounded-xl border border-border">
              <h3 className="text-lg font-bold text-textPrimary mb-6">Investment Summary</h3>
              <div className="space-y-4">
                {proposal.pricingTable.map((item, i) => (
                  <div key={i} className="flex justify-between items-center pb-4 border-b border-border/30 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-textPrimary">{item.item}</p>
                      <p className="text-sm text-textSecondary">{item.description}</p>
                    </div>
                    <p className="text-xl font-bold text-textPrimary">${item.price.toLocaleString()}</p>
                  </div>
                ))}
                <div className="pt-6 flex justify-between items-center border-t border-border">
                  <p className="text-xl font-bold text-textPrimary">Total Investment</p>
                  <p className="text-3xl font-bold text-secondary">${proposal.totalValue.toLocaleString()}</p>
                </div>
              </div>
            </section>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            {proposal.status !== 'accepted' ? (
              <button 
                onClick={handleAccept}
                disabled={processing}
                className="flex-1 bg-secondary hover:bg-secondary/80 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-secondary/20"
              >
                {processing ? 'Processing...' : <><FiCheck /> Accept Proposal</>}
              </button>
            ) : (
              <button 
                onClick={handlePayment}
                disabled={processing}
                className="flex-1 bg-primary hover:bg-primary/80 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20"
              >
                {processing ? 'Opening Stripe...' : <><FiCreditCard /> Pay Securely via Stripe</>}
              </button>
            )}
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-textSecondary">
            <FiShield /> Secure Payment Processing Powered by Stripe & AI Deal Intel
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientPortal;
