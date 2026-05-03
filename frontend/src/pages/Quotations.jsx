import React, { useState } from 'react';
import api from '../services/api';
import { FiFileText, FiPlus, FiSend, FiCpu, FiTrash2, FiDownload, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Quotations = () => {
  const [items, setItems] = useState([{ description: '', quantity: 1, price: 0 }]);
  const [clientName, setClientName] = useState('');
  const [dealId, setDealId] = useState('');
  const [aiDescription, setAiDescription] = useState('');
  const [generating, setGenerating] = useState(false);

  const addItem = () => setItems([...items, { description: '', quantity: 1, price: 0 }]);
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));
  
  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const generateAiIntro = async () => {
    if (items.some(i => !i.description)) {
      return toast.error('Please add item descriptions first');
    }
    setGenerating(true);
    try {
      const res = await api.post('/quotations/generate-ai', { dealId, items });
      setAiDescription(res.data.description);
      toast.success('AI description generated!');
    } catch (err) {
      toast.error('AI generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const saveQuotation = async () => {
    try {
      await api.post('/quotations', { clientName, dealId, items, aiDescription });
      toast.success('Quotation saved!');
    } catch (err) {
      toast.error('Failed to save');
    }
  };

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="p-8 space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary flex items-center gap-3">
            <FiFileText className="text-primary" /> AI Quotation Builder
          </h1>
          <p className="text-textSecondary text-sm">Generate professional, premium quotes for your deals.</p>
        </div>
        <button onClick={saveQuotation} className="btn-primary flex items-center gap-2">
          <FiSend /> Send Quotation
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Editor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 space-y-4">
            <h3 className="font-bold flex items-center gap-2"><FiPlus /> Line Items</h3>
            {items.map((item, index) => (
              <div key={index} className="grid grid-cols-12 gap-3 items-center">
                <input 
                  className="col-span-6 bg-surface border border-border rounded px-3 py-2 text-sm focus:border-primary focus:outline-none"
                  placeholder="Service Description"
                  value={item.description}
                  onChange={(e) => updateItem(index, 'description', e.target.value)}
                />
                <input 
                  type="number"
                  className="col-span-2 bg-surface border border-border rounded px-3 py-2 text-sm focus:border-primary focus:outline-none"
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value))}
                />
                <input 
                  type="number"
                  className="col-span-3 bg-surface border border-border rounded px-3 py-2 text-sm focus:border-primary focus:outline-none"
                  placeholder="Price"
                  value={item.price}
                  onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value))}
                />
                <button onClick={() => removeItem(index)} className="col-span-1 text-red-400 hover:text-red-300">
                  <FiTrash2 />
                </button>
              </div>
            ))}
            <button onClick={addItem} className="text-sm text-primary font-medium hover:underline">+ Add Another Item</button>
          </div>

          <div className="glass-panel p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold flex items-center gap-2"><FiCpu className="text-accent" /> AI Professional Intro</h3>
              <button 
                onClick={generateAiIntro} disabled={generating}
                className="btn-secondary py-1 px-3 text-xs flex items-center gap-2"
              >
                {generating ? <FiLoader className="animate-spin" /> : <FiCpu />} Generate with AI
              </button>
            </div>
            <textarea 
              className="w-full h-32 bg-surface border border-border rounded p-4 text-sm focus:border-primary focus:outline-none leading-relaxed"
              placeholder="The AI will generate a professional introduction here based on your items..."
              value={aiDescription}
              onChange={(e) => setAiDescription(e.target.value)}
            />
          </div>
        </div>

        {/* Summary / Preview Sidebar */}
        <div className="space-y-6">
          <div className="glass-panel p-6 space-y-6 border-primary/30">
            <h3 className="font-bold text-center border-b border-border pb-4">Quotation Summary</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">Subtotal</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">Tax (0%)</span>
                <span>$0</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-3 border-t border-border">
                <span>Total</span>
                <span className="text-primary">${total.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <button className="w-full btn-secondary flex items-center justify-center gap-2">
                <FiDownload /> Export PDF
              </button>
              <p className="text-[10px] text-textSecondary text-center italic">
                PDF will include your company branding and AI-generated terms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple loader icon since FiLoader was used but not imported
const FiLoader = (props) => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" {...props}>
    <line x1="12" y1="2" x2="12" y2="6"></line>
    <line x1="12" y1="18" x2="12" y2="22"></line>
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
    <line x1="2" y1="12" x2="6" y2="12"></line>
    <line x1="18" y1="12" x2="22" y2="12"></line>
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
  </svg>
);

export default Quotations;
