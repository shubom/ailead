import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { FiMail, FiLock, FiCpu, FiBriefcase, FiUser, FiCheckCircle } from 'react-icons/fi';

const Signup = () => {
  const [formData, setFormData] = useState({ orgName: '', name: '', email: '', password: '' });
  const [isRegistered, setIsRegistered] = useState(false);
  const { register, isLoading, error, clearError } = useAuthStore();
  const location = useLocation();
  const [selectedPlan, setSelectedPlan] = useState('trial');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const plan = params.get('plan');
    if (plan) setSelectedPlan(plan);
  }, [location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await register(formData.orgName, formData.name, formData.email, formData.password, selectedPlan);
    if (success) {
      setIsRegistered(true);
    }
  };

  if (isRegistered) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="glass-panel max-w-md w-full p-10 text-center space-y-6 animate-fade-in">
          <FiCheckCircle className="mx-auto text-5xl text-primary animate-bounce" />
          <h2 className="text-2xl font-bold text-textPrimary">Verify Your Email</h2>
          <p className="text-textSecondary leading-relaxed">
            We've sent an activation link to <strong>{formData.email}</strong>. 
            Please check your inbox and click the link to continue.
          </p>
          <div className="pt-4">
            <Link to="/login" className="btn-secondary py-3 px-8 rounded-full font-bold inline-block">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="glass-panel w-full max-w-md p-8 relative z-10 my-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/50 mb-4">
            <FiCpu className="text-white text-xl" />
          </div>
          <h2 className="text-2xl font-bold text-textPrimary">Create Organization</h2>
          <p className="text-textSecondary text-xs mt-1">
            Setting up <span className="text-primary font-bold uppercase">{selectedPlan}</span> Workspace
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black uppercase text-textSecondary mb-1.5">Organization Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiBriefcase className="text-textSecondary" />
              </div>
              <input
                type="text"
                name="orgName"
                value={formData.orgName}
                onChange={handleChange}
                className="w-full bg-surface border border-border rounded-lg py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="Acme Corp"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-textSecondary mb-1.5">Your Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiUser className="text-textSecondary" />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-surface border border-border rounded-lg py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-textSecondary mb-1.5">Work Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMail className="text-textSecondary" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-surface border border-border rounded-lg py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="john@acme.com"
                required
              />
            </div>
          </div>

          <div>
             <label className="block text-[10px] font-black uppercase text-textSecondary mb-1.5">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiLock className="text-textSecondary" />
              </div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-surface border border-border rounded-lg py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary py-3 mt-4 flex justify-center items-center rounded-lg font-black uppercase text-xs tracking-widest shadow-xl shadow-primary/20"
          >
            {isLoading ? "Provisioning..." : "Create Workspace"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-textSecondary">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:text-primary-hover transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
