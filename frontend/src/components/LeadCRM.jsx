import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { FiClock, FiCalendar, FiMessageCircle, FiTag, FiTrendingUp } from 'react-icons/fi';

const LeadCRM = ({ leadId }) => {
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const res = await api.get(`/crm/timeline/${leadId}`);
        setTimeline(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (leadId) fetchTimeline();
  }, [leadId]);

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-textPrimary flex items-center gap-2">
        <FiClock className="text-primary" /> Activity Timeline
      </h3>
      
      <div className="relative border-l-2 border-border ml-3 space-y-8 pb-4">
        {timeline.map((item, i) => (
          <div key={i} className="relative pl-8">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/20"></div>
            <div className="glass-panel p-4 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-textPrimary">{item.action}</span>
                <span className="text-xs text-textSecondary">{new Date(item.createdAt).toLocaleString()}</span>
              </div>
              <p className="text-sm text-textSecondary">{item.details}</p>
              <div className="mt-2 flex items-center gap-2 text-[10px] uppercase font-bold text-primary/60 tracking-widest">
                <FiTag /> {item.performedBy}
              </div>
            </div>
          </div>
        ))}
        {timeline.length === 0 && !loading && (
          <div className="pl-8 text-textSecondary italic">No activity recorded yet.</div>
        )}
      </div>
    </div>
  );
};

export default LeadCRM;
