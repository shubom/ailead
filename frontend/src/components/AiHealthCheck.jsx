import React, { useState, useEffect } from 'react';
import { FiCpu, FiCheckCircle, FiXCircle, FiRefreshCw, FiAlertTriangle } from 'react-icons/fi';
import axios from 'axios';

const AiHealthCheck = () => {
  const [status, setStatus] = useState('checking'); // checking, online, offline
  const [model, setModel] = useState('LLaMA 3');

  const checkOllama = async () => {
    setStatus('checking');
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';
      const response = await axios.get(`${apiUrl}/ai-health`);
      setStatus(response.data.status);
      setModel(response.data.model);
    } catch (err) {
      setStatus('offline');
    }
  };

  useEffect(() => {
    checkOllama();
  }, []);

  return (
    <div className={`p-4 rounded-xl border ${status === 'online' ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'} flex items-center justify-between`}>
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${status === 'online' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
          <FiCpu className={status === 'checking' ? 'animate-spin' : ''} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-textPrimary flex items-center gap-2">
            Local AI Engine {status === 'online' ? <FiCheckCircle className="text-green-400" /> : <FiXCircle className="text-red-400" />}
          </h4>
          <p className="text-xs text-textSecondary">
            {status === 'online' ? `Running ${model} successfully.` : 'Ollama is not running. Please start Ollama locally.'}
          </p>
        </div>
      </div>
      
      <button 
        onClick={checkOllama}
        className="p-2 hover:bg-surface rounded-lg transition-colors text-textSecondary hover:text-textPrimary"
        title="Refresh Status"
      >
        <FiRefreshCw size={14} />
      </button>

      {status === 'offline' && (
        <div className="absolute top-[-50px] right-0 bg-red-600 text-white text-[10px] px-3 py-1 rounded-md animate-bounce flex items-center gap-1">
          <FiAlertTriangle /> RUN OLLAMA
        </div>
      )}
    </div>
  );
};

export default AiHealthCheck;
