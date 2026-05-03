import React from 'react';
import { useAuthStore } from '../store/authStore';
import { FiLock } from 'react-icons/fi';

const FeatureGate = ({ feature, children, fallback }) => {
  const { organization, user } = useAuthStore();

  // Super Admin bypasses all gates
  if (user?.role === 'super_admin') return children;

  const planFeatures = {
    free: ['dashboard', 'crm'],
    starter: ['dashboard', 'crm', 'deals'],
    pro: ['dashboard', 'crm', 'deals', 'conversations', 'proposals', 'automations', 'intelligence'],
    agency: ['dashboard', 'crm', 'deals', 'conversations', 'proposals', 'automations', 'intelligence', 'reports', 'admin']
  };

  const currentPlan = organization?.subscriptionPlan || 'free';
  const hasAccess = planFeatures[currentPlan]?.includes(feature);

  if (!hasAccess) {
    return fallback || (
      <div className="glass-panel p-12 text-center space-y-4 border-dashed border-primary/30">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary text-2xl shadow-lg">
          <FiLock />
        </div>
        <div>
          <h3 className="text-xl font-bold text-textPrimary">Premium Feature Locked</h3>
          <p className="text-textSecondary text-sm max-w-xs mx-auto mt-2">
            The {feature.toUpperCase()} module is available on the <strong>Pro</strong> and <strong>Agency</strong> plans.
          </p>
        </div>
        <button className="btn-primary py-2 px-8 rounded-xl text-xs font-black uppercase tracking-widest mt-4">
          Upgrade Plan
        </button>
      </div>
    );
  }

  return children;
};

export default FeatureGate;
