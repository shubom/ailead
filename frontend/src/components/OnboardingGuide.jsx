import React, { useState } from 'react';
import { FiCheckCircle, FiPlay, FiZap, FiArrowRight, FiCpu, FiX } from 'react-icons/fi';

const OnboardingGuide = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isOpen, setIsOpen] = useState(true);

  const steps = [
    {
      title: "AI Infrastructure Check",
      desc: "Verify Ollama or OpenAI connectivity in Settings to enable intelligence.",
      icon: <FiCpu className="text-accent" />,
      action: "Check AI"
    },
    {
      title: "Webhook Activation",
      desc: "Connect your social platforms or website to capture leads automatically.",
      icon: <FiZap className="text-yellow-400" />,
      action: "Configure"
    },
    {
      title: "First Opportunity Scan",
      desc: "Paste a transcript into the Lead Priority Engine to see AI in action.",
      icon: <FiPlay className="text-primary" />,
      action: "Start Scan"
    },
    {
      title: "Revenue Policy Setup",
      desc: "Define your margin targets and pricing logic in the Strategic Hub.",
      icon: <FiCheckCircle className="text-secondary" />,
      action: "Define Logic"
    }
  ];

  if (!isOpen) return (
    <button 
      onClick={() => setIsOpen(true)}
      className="fixed bottom-8 right-8 w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 z-[200] hover:scale-110 transition-transform"
    >
      <FiZap />
    </button>
  );

  const progress = ((activeStep) / steps.length) * 100;

  return (
    <div className="fixed bottom-8 right-8 w-80 glass-panel p-6 z-[200] animate-in slide-in-from-bottom-4 duration-500 border-t-4 border-t-primary shadow-2xl">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-black text-textPrimary text-sm uppercase tracking-widest">Setup Wizard</h3>
          <p className="text-[10px] text-textSecondary font-bold">PROVISIONING WORKSPACE</p>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-textSecondary hover:text-red-400 transition-colors">
          <FiX />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-surface h-1 rounded-full my-4 overflow-hidden">
        <div className="bg-primary h-full transition-all duration-700 shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="space-y-5 mt-6">
        {steps.map((step, i) => (
          <div key={i} className={`flex gap-4 items-start transition-all duration-300 ${i === activeStep ? 'opacity-100' : i < activeStep ? 'opacity-30' : 'opacity-10'}`}>
            <div className={`mt-1 p-1.5 rounded-lg ${i <= activeStep ? 'bg-surface border border-border' : ''}`}>
              {i < activeStep ? <FiCheckCircle className="text-secondary" /> : step.icon}
            </div>
            <div>
              <p className={`text-xs font-black uppercase tracking-tight ${i === activeStep ? 'text-textPrimary' : 'text-textSecondary'}`}>{step.title}</p>
              {i === activeStep && (
                <div className="mt-2 space-y-3">
                  <p className="text-[11px] text-textSecondary leading-relaxed font-medium">{step.desc}</p>
                  <button className="text-[10px] font-black text-primary hover:underline flex items-center gap-1">
                    {step.action} <FiArrowRight />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-border/50 flex items-center justify-between">
        <span className="text-[10px] font-bold text-textSecondary">Step {activeStep + 1} of {steps.length}</span>
        <button 
          onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
          className="btn-primary py-1.5 px-4 text-[10px] font-black uppercase tracking-widest rounded-lg"
        >
          Next Module
        </button>
      </div>
    </div>
  );
};

export default OnboardingGuide;
