import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FiPlus, FiTrash2, FiExternalLink, FiSettings, FiGlobe, FiCode, FiCopy } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Integrations = () => {
  const [webhooks, setWebhooks] = useState([]);
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddSite, setShowAddSite] = useState(false);
  const [newSite, setNewSite] = useState({ name: '', domain: '' });
  const [showAddWebhook, setShowAddWebhook] = useState(false);
  const [newWebhook, setNewWebhook] = useState({ name: '', url: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [hooksRes, sitesRes] = await Promise.all([
        api.get('/crm/webhooks').catch(() => ({ data: { data: [] } })),
        api.get('/track/sites').catch(() => ({ data: { data: [] } }))
      ]);
      setWebhooks(hooksRes.data.data || []);
      setSites(sitesRes.data.data || []);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const registerSite = async (e) => {
    e.preventDefault();
    try {
      await api.post('/track/register', newSite);
      toast.success('Website registered!');
      setShowAddSite(false);
      setNewSite({ name: '', domain: '' });
      fetchData();
    } catch (err) {
      toast.error('Registration failed');
    }
  };

  const addWebhook = async (e) => {
    e.preventDefault();
    try {
      await api.post('/crm/webhooks', newWebhook);
      toast.success('Webhook registered!');
      setShowAddWebhook(false);
      setNewWebhook({ name: '', url: '' });
      fetchData();
    } catch (err) {
      toast.error('Failed to add webhook');
    }
  };

  const deleteWebhook = async (id) => {
    if (!window.confirm('Are you sure you want to delete this webhook?')) return;
    try {
      await api.delete(`/crm/webhooks/${id}`);
      toast.success('Webhook deleted');
      fetchData();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-textPrimary flex items-center gap-3">
          <FiSettings className="text-primary" /> Integrations & Automations
        </h1>
        <p className="text-textSecondary">Connect your AI Deal system to the tools you already use (Zapier, Facebook, etc.).</p>
      </header>

      {loading ? (
        <div className="flex justify-center items-center h-64 text-textSecondary">Loading integrations...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Website Tracking Section */}
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-textPrimary flex items-center gap-2">
                <FiGlobe className="text-secondary" /> Website Tracking
              </h3>
              <button onClick={() => setShowAddSite(true)} className="btn-primary py-1 px-3 text-xs flex items-center gap-1">
                <FiPlus /> Add Site
              </button>
            </div>

            <div className="space-y-4">
              {sites.map((site) => (
                <div key={site._id} className="p-4 bg-surface rounded-lg border border-border space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-textPrimary">{site.name}</p>
                    <span className="text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded uppercase font-bold tracking-tighter">Active</span>
                  </div>
                  <p className="text-xs text-textSecondary">{site.domain}</p>
                  <div className="pt-2 flex items-center gap-2">
                    <code className="flex-1 bg-background p-2 rounded text-[10px] text-primary truncate">
                      {`<script src="http://localhost:5000/tracker.js?site_id=${site.siteId}"></script>`}
                    </code>
                    <button 
                      onClick={() => copyToClipboard(`<script src="http://localhost:5000/tracker.js?site_id=${site.siteId}"></script>`)}
                      className="p-2 bg-surface border border-border rounded hover:text-primary transition-colors"
                    >
                      <FiCopy size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {sites.length === 0 && <p className="text-center py-4 text-textSecondary text-sm italic">No websites connected yet.</p>}
            </div>
          </div>

          {/* Webhooks Section */}
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-textPrimary flex items-center gap-2">
                <FiCode className="text-accent" /> Automation Webhooks
              </h3>
              <button onClick={() => setShowAddWebhook(true)} className="btn-primary py-1 px-3 text-xs flex items-center gap-1">
                <FiPlus /> Add Webhook
              </button>
            </div>

            <div className="space-y-4">
              {webhooks.map((hook) => (
                <div key={hook._id} className="p-4 bg-surface rounded-lg border border-border flex justify-between items-center">
                  <div>
                    <p className="font-bold text-textPrimary">{hook.name}</p>
                    <p className="text-xs text-textSecondary truncate max-w-[200px]">{hook.url}</p>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => deleteWebhook(hook._id)} className="text-textSecondary hover:text-red-400 transition-colors"><FiTrash2 /></button>
                  </div>
                </div>
              ))}
              {webhooks.length === 0 && <p className="text-center py-4 text-textSecondary text-sm italic">No webhooks configured.</p>}
            </div>
          </div>

          {/* Preset Integrations */}
          <div className="glass-panel p-6 lg:col-span-2">
            <h3 className="text-lg font-bold text-textPrimary mb-6">Marketplace</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-surface rounded-lg border border-border flex items-center gap-4 group cursor-pointer hover:border-primary transition-colors">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-2 shadow-sm">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/Zapier_logo.svg" alt="Zapier" className="w-full" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-textPrimary">Zapier</p>
                  <p className="text-xs text-textSecondary">Connect 5000+ apps</p>
                </div>
                <FiExternalLink className="text-textSecondary group-hover:text-primary" />
              </div>

              <div className="p-4 bg-surface rounded-lg border border-border flex items-center gap-4 group cursor-pointer hover:border-blue-500 transition-colors">
                <div className="w-12 h-12 bg-[#1877F2] rounded-lg flex items-center justify-center p-2 text-white text-2xl font-bold">f</div>
                <div className="flex-1">
                  <p className="font-bold text-textPrimary">Facebook Ads</p>
                  <p className="text-xs text-textSecondary">Sync leads from Forms</p>
                </div>
                <FiExternalLink className="text-textSecondary group-hover:text-blue-500" />
              </div>

              <div className="p-4 bg-surface rounded-lg border border-border flex items-center gap-4 group cursor-pointer hover:border-green-500 transition-colors">
                <div className="w-12 h-12 bg-[#25D366] rounded-lg flex items-center justify-center p-2 text-white text-2xl font-bold">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-8" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-textPrimary">WhatsApp Business</p>
                  <p className="text-xs text-textSecondary">Automated replies</p>
                </div>
                <FiExternalLink className="text-textSecondary group-hover:text-green-500" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Site Modal */}
      {showAddSite && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="glass-panel w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Connect New Website</h2>
            <form onSubmit={registerSite} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1.5">Site Name</label>
                <input 
                  type="text" required
                  value={newSite.name} onChange={e => setNewSite({...newSite, name: e.target.value})}
                  className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none"
                  placeholder="e.g., My Portfolio"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1.5">Domain URL</label>
                <input 
                  type="text" required
                  value={newSite.domain} onChange={e => setNewSite({...newSite, domain: e.target.value})}
                  className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none"
                  placeholder="e.g., https://mysite.com"
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowAddSite(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Register Site</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Webhook Modal */}
      {showAddWebhook && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="glass-panel w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Register New Webhook</h2>
            <form onSubmit={addWebhook} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1.5">Webhook Name</label>
                <input 
                  type="text" required
                  value={newWebhook.name} onChange={e => setNewWebhook({...newWebhook, name: e.target.value})}
                  className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none"
                  placeholder="e.g., Zapier Integration"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1.5">Target URL</label>
                <input 
                  type="url" required
                  value={newWebhook.url} onChange={e => setNewWebhook({...newWebhook, url: e.target.value})}
                  className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none"
                  placeholder="https://hooks.zapier.com/..."
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowAddWebhook(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Add Webhook</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Integrations;
