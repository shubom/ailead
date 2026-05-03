import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { 
  FiBarChart2, FiMessageSquare, FiSettings, FiUsers, FiCpu, FiTrendingUp, 
  FiLogOut, FiFileText, FiZap, FiGlobe, FiDollarSign, FiShield, 
  FiAlertCircle, FiPieChart, FiClipboard, FiLayers 
} from 'react-icons/fi';
import { useAuthStore } from './store/authStore';
import { useSocketStore } from './store/socketStore';
import OnboardingGuide from './components/OnboardingGuide';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DealsPipeline from './pages/DealsPipeline';
import AiConversations from './pages/AiConversations';
import AiProposals from './pages/AiProposals';
import Automations from './pages/Automations';
import Intelligence from './pages/Intelligence';
import ClientPortal from './pages/ClientPortal';
import PaymentSuccess from './pages/PaymentSuccess';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import Integrations from './pages/Integrations';
import Settings from './pages/Settings';
import TeamManagement from './pages/TeamManagement';
import Pricing from './pages/Pricing';
import Quotations from './pages/Quotations';
import Reports from './pages/Reports';
import LandingPage from './pages/LandingPage';
import VerifyEmail from './pages/VerifyEmail';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import SecurityAudit from './pages/SecurityAudit';
import FeatureGate from './components/FeatureGate';
import KeyboardShortcutManager from './components/KeyboardShortcutManager';
import { Toaster } from 'react-hot-toast';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

// Layout component to avoid duplicating the sidebar
const AppLayout = ({ children }) => {
  const { user, organization, logout } = useAuthStore();
  const { initSocket, disconnectSocket } = useSocketStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  useEffect(() => {
    if (user?.orgId) {
      initSocket(user.orgId);
    }
    return () => disconnectSocket();
  }, [user, initSocket, disconnectSocket]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);
  
  const navItems = [
    { path: '/', icon: <FiBarChart2 />, label: 'Dashboard' },
    { path: '/deals', icon: <FiTrendingUp />, label: 'Deals Pipeline' },
    { path: '/conversations', icon: <FiMessageSquare />, label: 'AI Analysis' },
    { path: '/proposals', icon: <FiFileText />, label: 'AI Proposals' },
    { path: '/quotations', icon: <FiClipboard />, label: 'AI Quotations' },
    { path: '/automations', icon: <FiCpu />, label: 'Automations' },
    { path: '/intelligence', icon: <FiZap />, label: 'Intelligence' },
    { path: '/team', icon: <FiUsers />, label: 'Team' },
    { path: '/reports', icon: <FiPieChart />, label: 'Reports' },
    { path: '/integrations', icon: <FiLayers />, label: 'Integrations' },
    { path: '/billing', icon: <FiDollarSign />, label: 'Billing' },
  ];

  // Role-based extra links
  if (user?.role === 'super_admin') {
    navItems.unshift({ path: '/super-admin', icon: <FiShield />, label: 'Super Admin' });
    navItems.push({ path: '/admin', icon: <FiSettings />, label: 'Admin Panel' });
    navItems.push({ path: '/audit', icon: <FiShield />, label: 'Security Audit' });
  } else if (user?.role === 'admin') {
    navItems.push({ path: '/admin', icon: <FiSettings />, label: 'Admin Panel' });
    navItems.push({ path: '/audit', icon: <FiShield />, label: 'Security Audit' });
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center justify-between border-b border-border/50">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/50">
            <FiCpu className="text-white" />
          </div>
          <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent tracking-tighter">AI DEAL INTEL</span>
        </div>
        <button className="md:hidden text-textSecondary" onClick={() => setIsMobileMenuOpen(false)}>
          <FiLogOut className="rotate-180" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide py-4">
        <nav className="px-4 space-y-1">
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive 
                  ? 'bg-primary/10 text-primary font-bold shadow-sm border border-primary/20' 
                  : 'text-textSecondary hover:bg-surface hover:text-textPrimary border border-transparent'
                }`}
              >
                <span className={`${isActive ? 'text-primary' : 'text-textSecondary group-hover:text-primary'} transition-colors`}>
                  {item.icon}
                </span>
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-border bg-surface/30">
        <div className="px-4 py-3 mb-4 bg-surface/50 border border-border/50 rounded-xl">
          <p className="text-xs font-black text-textSecondary uppercase tracking-widest mb-1">Active Org</p>
          <div className="flex justify-between items-center">
            <p className="text-sm font-bold text-textPrimary truncate">{organization?.name || 'Workspace'}</p>
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-400/10 text-green-400 border border-green-400/20">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-[8px] font-black uppercase">Live</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-1">
          <Link to="/settings" className="flex items-center space-x-3 px-4 py-2 rounded-lg text-textSecondary hover:bg-surface hover:text-textPrimary transition-all">
            <FiSettings className="text-sm" />
            <span className="font-bold text-xs">Settings</span>
          </Link>
          <button 
            onClick={logout} 
            className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-red-400/70 hover:bg-red-400/10 hover:text-red-400 transition-all text-left"
          >
            <FiLogOut className="text-sm" />
            <span className="font-bold text-xs uppercase tracking-wider">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex w-64 glass-panel border-y-0 border-l-0 rounded-none flex-col z-20">
        <SidebarContent />
      </aside>

      {/* Sidebar (Mobile Drawer) */}
      <aside className={`fixed inset-y-0 left-0 w-72 bg-background border-r border-border z-50 transform transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Global Command Header */}
        <header className="flex items-center justify-between p-4 bg-background/50 backdrop-blur-md border-b border-border z-30 px-6">
          <div className="flex items-center gap-4 flex-1">
            <button 
              className="md:hidden w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-textPrimary"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <FiLogOut className="rotate-90" />
            </button>
            
            {/* Strategic Search Bar */}
            <div className="relative hidden lg:block w-full max-w-md group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FiBarChart2 className="text-textSecondary group-focus-within:text-primary transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Search leads, deals, or strategic insights..."
                className="w-full bg-surface/50 border border-border rounded-xl py-2.5 pl-12 pr-4 text-xs font-bold text-textPrimary focus:border-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all"
              />
              <div className="absolute inset-y-0 right-4 flex items-center">
                <kbd className="text-[10px] font-black text-textSecondary bg-background px-1.5 py-0.5 rounded border border-border">⌘K</kbd>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden xl:block text-right pr-4 border-r border-border">
              <span className="text-[10px] font-black text-textSecondary uppercase tracking-widest block">System Status</span>
              <span className="text-xs font-bold text-green-400 flex items-center gap-2 justify-end">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div> Operational
              </span>
            </div>
            {/* Notification Center */}
            <div className="relative group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-textPrimary hover:border-primary/50 transition-colors">
                <FiZap className="group-hover:text-primary transition-colors" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-background text-[8px] font-black flex items-center justify-center text-white shadow-lg shadow-primary/40">3</div>
              </div>
              
              {/* Dropdown (Simplified for UI) */}
              <div className="absolute top-12 right-0 w-80 glass-panel p-4 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-300 z-[100]">
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-border/50">
                  <span className="text-[10px] font-black uppercase tracking-widest text-textSecondary">Recent Intelligence</span>
                  <span className="text-[10px] text-primary font-bold hover:underline cursor-pointer">Clear All</span>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-3 p-2 hover:bg-surface/50 rounded-lg transition-colors border-l-2 border-primary">
                    <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary shrink-0"><FiTrendingUp size={14} /></div>
                    <div>
                      <p className="text-xs font-bold text-textPrimary">Hot Lead: TechFlow Inc</p>
                      <p className="text-[10px] text-textSecondary">High intent detected in last chat.</p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-2 hover:bg-surface/50 rounded-lg transition-colors border-l-2 border-red-500">
                    <div className="w-8 h-8 rounded bg-red-500/20 flex items-center justify-center text-red-500 shrink-0"><FiAlertCircle size={14} /></div>
                    <div>
                      <p className="text-xs font-bold text-textPrimary">Deal Risk Detected</p>
                      <p className="text-[10px] text-textSecondary">Competitor mention by Acme Corp.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-8 w-px bg-border"></div>

            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-textPrimary uppercase tracking-tight">{user?.name || 'User'}</p>
                <p className="text-[10px] text-textSecondary font-bold">{user?.role?.replace('_', ' ').toUpperCase()}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-black text-sm shadow-lg shadow-primary/20">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto relative scrollbar-hide">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
          
          <div className="relative z-10 h-full">
            {children}
            <OnboardingGuide />
            <KeyboardShortcutManager />
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  const { fetchMe, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      fetchMe();
    }
  }, [fetchMe, isAuthenticated]);

  return (
    <Router>
      <Routes>
        <Route path="/home" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
        <Route path="/deals" element={<ProtectedRoute><AppLayout><FeatureGate feature="deals"><DealsPipeline /></FeatureGate></AppLayout></ProtectedRoute>} />
        <Route path="/conversations" element={<ProtectedRoute><AppLayout><FeatureGate feature="conversations"><AiConversations /></FeatureGate></AppLayout></ProtectedRoute>} />
        <Route path="/proposals" element={<ProtectedRoute><AppLayout><FeatureGate feature="proposals"><AiProposals /></FeatureGate></AppLayout></ProtectedRoute>} />
        <Route path="/quotations" element={<ProtectedRoute><AppLayout><FeatureGate feature="quotations"><Quotations /></FeatureGate></AppLayout></ProtectedRoute>} />
        <Route path="/automations" element={<ProtectedRoute><AppLayout><FeatureGate feature="automations"><Automations /></FeatureGate></AppLayout></ProtectedRoute>} />
        <Route path="/intelligence" element={<ProtectedRoute><AppLayout><FeatureGate feature="intelligence"><Intelligence /></FeatureGate></AppLayout></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AppLayout><FeatureGate feature="admin"><AdminPanel /></FeatureGate></AppLayout></ProtectedRoute>} />
        <Route path="/integrations" element={<ProtectedRoute><AppLayout><Integrations /></AppLayout></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><AppLayout><Settings /></AppLayout></ProtectedRoute>} />
        <Route path="/billing" element={<ProtectedRoute><AppLayout><Pricing /></AppLayout></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><AppLayout><FeatureGate feature="reports"><Reports /></FeatureGate></AppLayout></ProtectedRoute>} />
        <Route path="/team" element={<ProtectedRoute><AppLayout><TeamManagement /></AppLayout></ProtectedRoute>} />
        <Route path="/audit" element={<ProtectedRoute><AppLayout><SecurityAudit /></AppLayout></ProtectedRoute>} />
        <Route path="/super-admin" element={<ProtectedRoute><AppLayout><SuperAdminDashboard /></AppLayout></ProtectedRoute>} />
        
        {/* Public Routes */}
        <Route path="/portal/:id" element={<ClientPortal />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster position="top-right" toastOptions={{ style: { background: '#11111a', color: '#f8fafc', border: '1px solid #1e1e2d' } }} />
    </Router>
  );
}

export default App;
