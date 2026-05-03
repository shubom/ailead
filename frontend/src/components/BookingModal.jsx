import React, { useState } from 'react';
import api from '../services/api';
import { FiCalendar, FiVideo, FiX } from 'react-icons/fi';

const BookingModal = ({ leadId, onClose, onBooked }) => {
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/crm/bookings', { ...formData, leadId });
      onBooked();
      onClose();
    } catch (err) {
      alert('Failed to book meeting: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="glass-panel w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-textPrimary flex items-center gap-2">
            <FiCalendar className="text-secondary" /> Schedule Meeting
          </h2>
          <button onClick={onClose} className="text-textSecondary hover:text-textPrimary">
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-1.5">Start Date & Time</label>
            <input 
              type="datetime-local" required
              value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})}
              className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-1.5">End Date & Time</label>
            <input 
              type="datetime-local" required
              value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})}
              className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-1.5">Meeting Notes</label>
            <textarea 
              value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})}
              className="w-full bg-surface border border-border rounded-lg py-2 px-3 focus:border-primary focus:outline-none h-24 resize-none"
              placeholder="e.g., Demo of AI features"
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
          >
            {loading ? 'Scheduling...' : <><FiVideo /> Book Meeting</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
