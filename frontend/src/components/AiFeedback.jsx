import React, { useState } from 'react';
import { FiThumbsUp, FiThumbsDown, FiMessageSquare } from 'react-icons/fi';
import api from '../services/api';
import toast from 'react-hot-toast';

const AiFeedback = ({ conversationId, dealId }) => {
  const [feedback, setFeedback] = useState(null); // 'good' or 'bad'
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitFeedback = async (value) => {
    setIsSubmitting(true);
    try {
      await api.post('/data/feedback', {
        conversationId,
        dealId,
        feedback: value
      });
      setFeedback(value);
      toast.success(value === 'good' ? 'AI learned from your approval!' : 'AI noted your feedback for improvement.');
    } catch (err) {
      toast.error('Failed to save feedback');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (feedback) {
    return (
      <div className="flex items-center gap-2 text-xs text-textSecondary bg-surface/50 px-3 py-1.5 rounded-lg border border-border/50">
        <FiMessageSquare className="text-primary" />
        <span>Feedback received: <b>{feedback === 'good' ? 'Accurate' : 'Inaccurate'}</b></span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-xs text-textSecondary font-medium">Was this AI analysis helpful?</span>
      <div className="flex gap-2">
        <button 
          onClick={() => submitFeedback('good')}
          disabled={isSubmitting}
          className="p-1.5 rounded hover:bg-green-500/10 text-textSecondary hover:text-green-400 transition-colors border border-border/50"
          title="Accurate Analysis"
        >
          <FiThumbsUp size={14} />
        </button>
        <button 
          onClick={() => submitFeedback('bad')}
          disabled={isSubmitting}
          className="p-1.5 rounded hover:bg-red-500/10 text-textSecondary hover:text-red-400 transition-colors border border-border/50"
          title="Inaccurate Analysis"
        >
          <FiThumbsDown size={14} />
        </button>
      </div>
    </div>
  );
};

export default AiFeedback;
