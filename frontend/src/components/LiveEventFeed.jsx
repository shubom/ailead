import React, { useEffect, useState } from 'react';
import { useSocketStore } from '../store/socketStore';
import { FiActivity, FiGlobe, FiTarget, FiZap } from 'react-icons/fi';

const LiveEventFeed = () => {
  const { notifications } = useSocketStore();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Combine notifications and tracking events
    if (notifications.length > 0) {
      setEvents(notifications.slice(0, 10));
    }
  }, [notifications]);

  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-textPrimary flex items-center gap-2">
          <FiActivity className="text-secondary animate-pulse" /> Live Activity Feed
        </h3>
        <span className="text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded uppercase font-bold tracking-widest">Real-time</span>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {events.map((event, i) => (
          <div key={i} className="flex gap-4 p-3 bg-surface/40 rounded-lg border border-border/50 animate-fade-in-right">
            <div className={`mt-1 p-2 rounded-lg ${
              event.type === 'HOT_LEAD' ? 'bg-red-500/10 text-red-400' : 
              event.type === 'HIGH_INTENT' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
            }`}>
              {event.type === 'HOT_LEAD' ? <FiTarget /> : 
               event.type === 'WHATSAPP_MESSAGE' ? <FiZap /> : <FiGlobe />}
            </div>
            <div>
              <p className="text-xs font-bold text-textPrimary">{event.message}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-textSecondary">{new Date().toLocaleTimeString()}</span>
                {event.type === 'HOT_LEAD' && (
                  <span className="text-[10px] font-bold text-red-400 uppercase tracking-tighter">Urgent Action Required</span>
                )}
              </div>
            </div>
          </div>
        ))}
        {events.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full opacity-30 text-center py-10">
            <FiActivity size={40} className="mb-3" />
            <p className="text-sm">Waiting for live visitors...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveEventFeed;
