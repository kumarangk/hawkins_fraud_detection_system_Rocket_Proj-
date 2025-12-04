'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import WhatsAppApprovalModal from './WhatsAppApprovalModal';

const QuickSubmissionPanel = () => {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    recipient: '',
    description: ''
  });
  const [fraudProbability, setFraudProbability] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const calculateFraudScore = () => {
    const amount = parseFloat(formData.amount);
    if (isNaN(amount)) return 0;

    let score = 0;
    if (amount > 5000) score += 0.3;
    if (amount > 10000) score += 0.2;
    if (formData.recipient.toLowerCase().includes('international')) score += 0.15;
    if (formData.description.length < 10) score += 0.1;

    return Math.min(score, 0.95);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'amount' && value) {
      setIsCalculating(true);
      setTimeout(() => {
        setFraudProbability(calculateFraudScore());
        setIsCalculating(false);
      }, 500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.amount && formData.recipient && formData.description) {
      const newTransactionId = `TXN${Date.now().toString().slice(-8)}`;
      setTransactionId(newTransactionId);
      setShowApprovalModal(true);
    }
  };

  const handleApprovalApproved = () => {
    setShowApprovalModal(false);
    setShowSuccessMessage(true);
    
    // Reset form and hide success message after 3 seconds
    setTimeout(() => {
      setFormData({ amount: '', recipient: '', description: '' });
      setFraudProbability(null);
      setShowSuccessMessage(false);
      setTransactionId('');
    }, 3000);
  };

  const handleApprovalDeclined = () => {
    setShowApprovalModal(false);
    setTransactionId('');
    // You could show an error message here
  };

  const handleApprovalTimeout = () => {
    setShowApprovalModal(false);
    setTransactionId('');
    // You could show a timeout message here
  };

  const isFormValid = formData.amount && formData.recipient && formData.description;

  if (!isHydrated) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="w-48 h-6 bg-muted rounded animate-pulse mb-4"></div>
        <div className="space-y-4">
          <div className="h-10 bg-muted rounded animate-pulse"></div>
          <div className="h-10 bg-muted rounded animate-pulse"></div>
          <div className="h-20 bg-muted rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="PlusCircleIcon" size={24} className="text-primary" variant="solid" />
          <h2 className="text-xl font-semibold text-text-primary">Quick Transaction</h2>
        </div>
        <p className="text-sm text-text-secondary mb-6">Submit a new transaction quickly</p>

        {showSuccessMessage && (
          <div className="mb-4 bg-success/10 border border-success rounded-lg p-4">
            <div className="flex items-center gap-2">
              <Icon name="CheckCircleIcon" size={20} className="text-success" variant="solid" />
              <div>
                <p className="text-sm font-semibold text-success">Transaction Approved!</p>
                <p className="text-xs text-text-secondary">Your payment has been processed successfully</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Amount (USD) <span className="text-error">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">$</span>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', e.target.value)}
                placeholder="0.00"
                className="w-full pl-8 pr-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Recipient <span className="text-error">*</span>
            </label>
            <input
              type="text"
              value={formData.recipient}
              onChange={(e) => handleInputChange('recipient', e.target.value)}
              placeholder="Enter recipient name or account"
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Description <span className="text-error">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Enter transaction description"
              rows={3}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              required
            />
          </div>

          {fraudProbability !== null && (
            <div className={`p-4 rounded-md ${
              fraudProbability < 0.3 ? 'bg-success/10' : 
              fraudProbability < 0.7 ? 'bg-warning/10': 'bg-error/10'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <Icon 
                  name={fraudProbability < 0.3 ? 'CheckCircleIcon' : fraudProbability < 0.7 ? 'ExclamationTriangleIcon' : 'XCircleIcon'} 
                  size={18} 
                  className={fraudProbability < 0.3 ? 'text-success' : fraudProbability < 0.7 ? 'text-warning' : 'text-error'}
                  variant="solid"
                />
                <span className={`text-sm font-medium ${
                  fraudProbability < 0.3 ? 'text-success' : 
                  fraudProbability < 0.7 ? 'text-warning': 'text-error'
                }`}>
                  Fraud Probability: {(fraudProbability * 100).toFixed(1)}%
                </span>
              </div>
              <p className="text-xs text-text-secondary">
                {fraudProbability < 0.3 && 'Low risk transaction - likely to be approved'}
                {fraudProbability >= 0.3 && fraudProbability < 0.7 && 'Medium risk - may require additional verification'}
                {fraudProbability >= 0.7 && 'High risk - will be flagged for review'}
              </p>
            </div>
          )}

          {isCalculating && (
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Icon name="ArrowPathIcon" size={16} className="animate-spin" />
              <span>Calculating fraud probability...</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground font-medium text-sm rounded-md shadow-sm hover:shadow-md hover:bg-primary/90 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon name="PaperAirplaneIcon" size={18} variant="solid" />
            <span>Continue to Full Submission</span>
          </button>
        </form>
      </div>

      <WhatsAppApprovalModal
        isOpen={showApprovalModal}
        transactionId={transactionId}
        amount={formData.amount}
        recipient={formData.recipient}
        phoneNumber="+919790285216"
        onApproved={handleApprovalApproved}
        onDeclined={handleApprovalDeclined}
        onTimeout={handleApprovalTimeout}
      />
    </>
  );
};

export default QuickSubmissionPanel;