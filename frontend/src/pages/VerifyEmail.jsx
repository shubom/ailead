import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { FiCheckCircle, FiXCircle, FiLoader, FiArrowRight } from 'react-icons/fi';

const VerifyEmail = () => {
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [message, setMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    if (!token) {
      setStatus('error');
      setMessage('Missing verification token.');
      return;
    }

    verifyToken(token);
  }, [location]);

  const verifyToken = async (token) => {
    try {
      await api.post('/auth/verify-email', { token });
      setStatus('success');
      setMessage('Your email has been verified successfully!');
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.message || 'Verification failed. The link may be expired.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="glass-panel max-w-md w-full p-10 text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-xl shadow-primary/20">A</div>
        </div>

        {status === 'verifying' && (
          <div className="space-y-4">
            <FiLoader className="mx-auto text-4xl text-primary animate-spin" />
            <h2 className="text-2xl font-bold text-textPrimary">Verifying Your Email</h2>
            <p className="text-textSecondary">Please wait while we activate your account...</p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-4">
            <FiCheckCircle className="mx-auto text-5xl text-green-500 animate-bounce" />
            <h2 className="text-2xl font-bold text-textPrimary">Account Activated!</h2>
            <p className="text-textSecondary">{message}</p>
            <div className="pt-4">
              <Link to="/login" className="btn-primary py-3 px-8 rounded-full font-bold flex items-center justify-center gap-2 mx-auto">
                Login to Dashboard <FiArrowRight />
              </Link>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-4">
            <FiXCircle className="mx-auto text-5xl text-red-500" />
            <h2 className="text-2xl font-bold text-textPrimary">Verification Failed</h2>
            <p className="text-textSecondary">{message}</p>
            <div className="pt-4">
              <Link to="/signup" className="text-primary font-medium hover:underline">Try Registering Again</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
