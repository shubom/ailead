import React from 'react';
import { FiCheck, FiZap, FiTarget, FiBriefcase } from 'react-icons/fi';
import { useAuthStore } from '../store/authStore';

const Pricing = () => {
  const { organization } = useAuthStore();
  const currentPlan = organization?.subscriptionPlan || 'free';

  const plans = [
    {
      name: 'Free',
      price: '0',
      features: ['100 AI Analyses/mo', 'Basic Tracking', 'Email Support', '1 Team Member'],
      icon: <FiZap className="text-gray-400" />,
      tag: 'Trial',
      btnClass: 'btn-secondary'
    },
    {
      name: 'Starter',
      price: '49',
      features: ['1,000 AI Analyses/mo', 'Full Behavior Tracking', 'WhatsApp Integration', '3 Team Members'],
      icon: <FiTarget className="text-primary" />,
      tag: 'Best for Startups',
      btnClass: 'btn-primary'
    },
    {
      name: 'Pro',
      price: '199',
      features: ['Unlimited AI Analyses', 'ChromaDB Vector Memory', 'Advanced RAG Search', 'Unlimited Team Members'],
      icon: <FiBriefcase className="text-accent" />,
      tag: 'Enterprise Ready',
      btnClass: 'btn-primary shadow-lg shadow-accent/20'
    }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="text-center mb-16">
        <h1 className="text-4xl font-bold text-textPrimary mb-4">Choose Your Growth Plan</h1>
        <p className="text-textSecondary text-lg max-w-2xl mx-auto">Scalable AI intelligence for businesses of any size. No hidden fees, cancel anytime.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => {
          const isCurrent = currentPlan.toLowerCase() === plan.name.toLowerCase();
          return (
            <div key={i} className={`glass-panel p-8 relative flex flex-col ${isCurrent ? 'ring-2 ring-primary border-primary/50' : ''}`}>
              {isCurrent && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                  Current Plan
                </div>
              )}
              
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-surface rounded-xl border border-border">
                  {plan.icon}
                </div>
                <span className="text-[10px] font-bold text-textSecondary uppercase tracking-widest bg-surface px-2 py-1 rounded border border-border">
                  {plan.tag}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-textPrimary mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-3xl font-bold text-textPrimary">${plan.price}</span>
                <span className="text-textSecondary text-sm">/month</span>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-textSecondary">
                    <FiCheck className="text-secondary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-lg font-bold transition-all hover:-translate-y-1 ${plan.btnClass}`}>
                {isCurrent ? 'Manage Plan' : `Upgrade to ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
      
      <div className="mt-16 glass-panel p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h3 className="text-xl font-bold text-textPrimary mb-2">Need a custom enterprise solution?</h3>
          <p className="text-textSecondary text-sm">Large scale tracking, dedicated Ollama clusters, and custom AI training.</p>
        </div>
        <button className="btn-secondary px-8">Contact Enterprise Sales</button>
      </div>
    </div>
  );
};

export default Pricing;
