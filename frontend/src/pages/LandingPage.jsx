import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiZap, FiShield, FiTrendingUp, FiLayers, FiMessageSquare } from 'react-icons/fi';

const LandingPage = () => {
  return (
    <div className="bg-background text-textPrimary">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl md:text-2xl shadow-lg shadow-primary/20">A</div>
            <span className="text-lg md:text-xl font-bold tracking-tight">AI Deal Intel</span>
          </div>
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-textSecondary">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
            <Link to="/signup" className="btn-primary py-2 px-4 md:px-6 rounded-full text-xs md:text-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20 px-4 md:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6 md:space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] md:text-xs font-bold uppercase tracking-widest animate-fade-in">
            <FiZap /> Now Powered by LLaMA 3
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold leading-tight tracking-tighter">
            Close Deals Faster with <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">AI Intelligence</span>
          </h1>
          <p className="text-lg md:text-xl text-textSecondary max-w-2xl mx-auto leading-relaxed px-2">
            The all-in-one sales automation platform that tracks visitors, qualifies leads, and automates your follow-up funnel.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/signup" className="w-full sm:w-auto btn-primary py-4 px-8 md:px-10 rounded-full text-base md:text-lg font-bold flex items-center justify-center gap-2 shadow-xl shadow-primary/20 hover:scale-105 transition-all">
              Start Free Trial <FiArrowRight />
            </Link>
            <button className="w-full sm:w-auto py-4 px-8 md:px-10 rounded-full text-base md:text-lg font-bold bg-surface border border-border hover:bg-border transition-all">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof / Brands */}
      <section className="py-10 border-y border-border/50 opacity-40">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 grayscale">
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/Zapier_logo.svg" alt="Zapier" className="h-6" />
          <div className="flex items-center gap-2 font-bold text-2xl">Shopify</div>
          <div className="flex items-center gap-2 font-bold text-2xl italic">WordPress</div>
          <div className="flex items-center gap-2 font-bold text-2xl uppercase">RealEstate.com</div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 bg-surface/20">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Everything You Need to Scale</h2>
            <p className="text-textSecondary max-w-xl mx-auto">Stop losing leads to slow response times. Our AI works 24/7 so you don't have to.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 space-y-4 hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary text-xl">
                <FiLayers />
              </div>
              <h3 className="text-xl font-bold">Universal Tracking</h3>
              <p className="text-sm text-textSecondary leading-relaxed">Embed one line of code into any website to start tracking high-intent behaviors instantly.</p>
            </div>
            <div className="glass-panel p-8 space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary text-xl">
                <FiMessageSquare />
              </div>
              <h3 className="text-xl font-bold">AI Sales Architect</h3>
              <p className="text-sm text-textSecondary leading-relaxed">LLaMA 3 powered engine qualifies leads, handles objections, and drafts perfect replies in Hindi or English.</p>
            </div>
            <div className="glass-panel p-8 space-y-4 hover:border-accent transition-colors">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent text-xl">
                <FiTrendingUp />
              </div>
              <h3 className="text-xl font-bold">Funnel Automation</h3>
              <p className="text-sm text-textSecondary leading-relaxed">Automatically trigger WhatsApp and Email sequences based on cart abandonment or site visits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section (Section 1) */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Simple, Transparent Plans</h2>
            <p className="text-textSecondary max-w-xl mx-auto">Choose the engine that fits your company's growth stage.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Trial */}
            <div className="glass-panel p-8 space-y-8 flex flex-col">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Trial</h3>
                <p className="text-sm text-textSecondary">Perfect for testing the waters.</p>
                <div className="text-4xl font-black mt-4">$0 <span className="text-sm text-textSecondary font-normal">/14 days</span></div>
              </div>
              <ul className="space-y-4 text-sm flex-1">
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> 10 Leads Tracking</li>
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> 2 Team Members</li>
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> AI Conversation Analysis</li>
                <li className="flex items-center gap-2 text-textSecondary/50 line-through"><FiCheck /> Full Automation Engine</li>
              </ul>
              <Link to="/signup?plan=trial" className="btn-secondary py-3 text-center rounded-lg font-bold">Start Free Trial</Link>
            </div>

            {/* Pro Plan */}
            <div className="glass-panel p-8 space-y-8 flex flex-col border-primary shadow-2xl shadow-primary/10 relative overflow-hidden">
              <div className="absolute top-4 right-[-35px] bg-primary text-white text-[10px] font-bold px-10 py-1 rotate-45">MOST POPULAR</div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Pro</h3>
                <p className="text-sm text-textSecondary">For growing sales teams.</p>
                <div className="text-4xl font-black mt-4">$49 <span className="text-sm text-textSecondary font-normal">/month</span></div>
              </div>
              <ul className="space-y-4 text-sm flex-1">
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> 500 Leads /mo</li>
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> 10 Team Members</li>
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> Full Automation Engine</li>
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> WhatsApp Integration</li>
              </ul>
              <Link to="/signup?plan=pro" className="btn-primary py-3 text-center rounded-lg font-bold">Buy Pro Plan</Link>
            </div>

            {/* Enterprise */}
            <div className="glass-panel p-8 space-y-8 flex flex-col">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Enterprise</h3>
                <p className="text-sm text-textSecondary">Unlimited power for agencies.</p>
                <div className="text-4xl font-black mt-4">$199 <span className="text-sm text-textSecondary font-normal">/month</span></div>
              </div>
              <ul className="space-y-4 text-sm flex-1">
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> Unlimited Leads</li>
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> Unlimited Members</li>
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> Custom AI Training</li>
                <li className="flex items-center gap-2 text-textSecondary"><FiCheck className="text-primary" /> Dedicated Account Manager</li>
              </ul>
              <Link to="/signup?plan=agency" className="btn-secondary py-3 text-center rounded-lg font-bold">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-panel bg-gradient-to-br from-primary/20 via-background to-accent/10 p-12 rounded-[2rem] text-center space-y-8 border-primary/20">
            <h2 className="text-4xl md:text-6xl font-bold">Ready to automate your sales?</h2>
            <p className="text-textSecondary text-lg">Join 1,000+ businesses using AI Deal Intel to grow their revenue.</p>
            <Link to="/signup" className="btn-primary py-4 px-12 rounded-full text-xl font-bold inline-block shadow-2xl shadow-primary/30">
              Create Your Account Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">A</div>
              <span className="font-bold">AI Deal Intel</span>
            </div>
            <p className="text-sm text-textSecondary">© 2026 Forelsket Softwares Pvt Ltd. <br/> All rights reserved.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-3">
              <h4 className="font-bold text-sm">Product</h4>
              <ul className="text-sm text-textSecondary space-y-2">
                <li><a href="#features" className="hover:text-primary">Features</a></li>
                <li><a href="/integrations" className="hover:text-primary">Integrations</a></li>
                <li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-sm">Company</h4>
              <ul className="text-sm text-textSecondary space-y-2">
                <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
