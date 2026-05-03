import React, { useState } from 'react';
import { FiGlobe, FiCpu, FiUsers, FiCheck } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const SetupWizard = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const completeStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      toast.success('Onboarding complete! Welcome aboard.');
      navigate('/');
    }
  };

  return (
    <div className="fixed inset-0 bg-background z-[200] flex items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-12 text-center">
        {/* Progress Bar */}
        <div className="flex justify-center gap-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`w-12 h-1.5 rounded-full ${s <= step ? 'bg-primary' : 'bg-border'}`}></div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="w-20 h-20 bg-primary/10 rounded-3xl mx-auto flex items-center justify-center text-primary text-4xl">
              <FiGlobe />
            </div>
            <h2 className="text-3xl font-bold">Step 1: Connect Website</h2>
            <p className="text-textSecondary">Add our tracking script to your website to start identifying hot leads instantly.</p>
            <button onClick={completeStep} className="btn-primary py-3 px-10 rounded-full">Configure Later</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="w-20 h-20 bg-secondary/10 rounded-3xl mx-auto flex items-center justify-center text-secondary text-4xl">
              <FiCpu />
            </div>
            <h2 className="text-3xl font-bold">Step 2: Initialize AI</h2>
            <p className="text-textSecondary">Our LLaMA 3 engine is ready. Pick your industry to prime the sales logic.</p>
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
              <button className="p-4 glass-panel border-primary">Real Estate</button>
              <button className="p-4 glass-panel border-border">E-commerce</button>
            </div>
            <button onClick={completeStep} className="btn-primary py-3 px-10 rounded-full mt-4">Next Step</button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="w-20 h-20 bg-green-500/10 rounded-3xl mx-auto flex items-center justify-center text-green-400 text-4xl">
              <FiUsers />
            </div>
            <h2 className="text-3xl font-bold">Step 3: Invite Team</h2>
            <p className="text-textSecondary">Collaboration is key. Add your sales managers and employees to the workspace.</p>
            <button onClick={completeStep} className="btn-primary py-3 px-10 rounded-full">Finish Setup</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SetupWizard;
