import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FiCheckCircle, FiArrowRight, FiDownload } from 'react-icons/fi';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');

  return (
    <div className="h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full glass-panel p-8 text-center animate-fade-in-up">
        <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiCheckCircle className="text-secondary text-5xl" />
        </div>
        <h1 className="text-3xl font-bold text-textPrimary mb-4">Payment Successful!</h1>
        <p className="text-textSecondary mb-8">
          Thank you for your business. Your payment has been processed successfully. 
          Session ID: {sessionId?.substring(0, 15)}...
        </p>
        
        <div className="space-y-4">
          <button className="w-full btn-primary py-3 flex items-center justify-center gap-2">
            <FiDownload /> Download Receipt
          </button>
          <Link to="/" className="w-full flex items-center justify-center gap-2 text-textSecondary hover:text-textPrimary transition-colors">
            Go to Workspace <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
