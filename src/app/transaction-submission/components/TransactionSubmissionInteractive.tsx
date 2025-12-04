'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import SecurityStatusIndicator from '@/components/common/SecurityStatusIndicator';
import TransactionFormFields from './TransactionFormFields';
import FraudScoreIndicator from './FraudScoreIndicator';
import ProgressIndicator from './ProgressIndicator';
import SecurityBadges from './SecurityBadges';
import RecentTransactionTemplates from './RecentTransactionTemplates';
import TransactionConfirmation from './TransactionConfirmation';
import SuccessModal from './SuccessModal';

const TransactionSubmissionInteractive = () => {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);
  const [fraudScore, setFraudScore] = useState(-1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  const [formData, setFormData] = useState({
    recipientId: '',
    recipientName: '',
    recipientAccount: '',
    recipientBank: '',
    recipientRouting: '',
    amount: '',
    transactionType: '',
    description: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setIsHydrated(true);
    const prefillData = sessionStorage.getItem('transactionPrefill');
    if (prefillData) {
      try {
        const parsed = JSON.parse(prefillData);
        setFormData((prev) => ({ ...prev, ...parsed }));
        sessionStorage.removeItem('transactionPrefill');
      } catch (e) {
        console.error('Failed to parse prefill data');
      }
    }
  }, []);

  useEffect(() => {
    if (formData.amount && formData.transactionType && formData.recipientName) {
      setIsCalculating(true);
      const timer = setTimeout(() => {
        const randomScore = Math.random() * 0.8;
        setFraudScore(randomScore);
        setIsCalculating(false);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setFraudScore(-1);
    }
  }, [formData.amount, formData.transactionType, formData.recipientName]);

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleTemplateSelect = (template: any) => {
    setFormData({
      recipientId: '',
      recipientName: template.recipientName,
      recipientAccount: '',
      recipientBank: '',
      recipientRouting: '',
      amount: template.amount,
      transactionType: template.type,
      description: template.description
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.recipientName.trim()) {
      newErrors.recipientName = 'Recipient name is required';
    }

    if (!formData.recipientAccount.trim()) {
      newErrors.recipientAccount = 'Account number is required';
    } else if (formData.recipientAccount.length < 8) {
      newErrors.recipientAccount = 'Account number must be at least 8 digits';
    }

    if (!formData.recipientBank.trim()) {
      newErrors.recipientBank = 'Bank name is required';
    }

    if (!formData.recipientRouting.trim()) {
      newErrors.recipientRouting = 'Routing number is required';
    } else if (formData.recipientRouting.length !== 9) {
      newErrors.recipientRouting = 'Routing number must be exactly 9 digits';
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Valid amount is required';
    } else if (parseFloat(formData.amount) > 50000) {
      newErrors.amount = 'Amount exceeds maximum limit of $50,000';
    }

    if (!formData.transactionType) {
      newErrors.transactionType = 'Transaction type is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Transaction description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validateForm()) {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEdit = () => {
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirm = () => {
    const newTransactionId = `TXN${Date.now().toString().slice(-8)}`;
    setTransactionId(newTransactionId);
    setShowSuccessModal(true);
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    setFormData({
      recipientId: '',
      recipientName: '',
      recipientAccount: '',
      recipientBank: '',
      recipientRouting: '',
      amount: '',
      transactionType: '',
      description: ''
    });
    setCurrentStep(1);
    setFraudScore(-1);
    setErrors({});
  };

  const handleLogout = () => {
    router.push('/login');
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-16 bg-card border-b border-border"></div>
        <div className="container mx-auto px-4 py-8">
          <div className="h-96 bg-muted rounded-lg animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header userRole="customer" onLogout={handleLogout} />
      <main className="min-h-screen bg-background pt-16">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">Submit Transaction</h1>
              <p className="text-text-secondary">Securely submit your financial transaction with real-time fraud detection</p>
            </div>
            <SecurityStatusIndicator sslStatus={true} sessionActive={true} complianceLevel="all" />
          </div>

          <ProgressIndicator currentStep={currentStep} totalSteps={3} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {currentStep === 1 ? (
                <div className="p-6 bg-card border border-border rounded-lg">
                  <h2 className="text-xl font-semibold text-text-primary mb-6">Transaction Details</h2>
                  <TransactionFormFields
                    formData={formData}
                    onFormChange={handleFormChange}
                    errors={errors}
                  />
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={handleContinue}
                      className="px-8 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-smooth"
                    >
                      Continue to Review
                    </button>
                  </div>
                </div>
              ) : (
                <TransactionConfirmation
                  formData={formData}
                  fraudScore={fraudScore}
                  onConfirm={handleConfirm}
                  onEdit={handleEdit}
                />
              )}
            </div>

            <div className="space-y-6">
              <FraudScoreIndicator score={fraudScore} isCalculating={isCalculating} />
              {currentStep === 1 && (
                <RecentTransactionTemplates onTemplateSelect={handleTemplateSelect} />
              )}
            </div>
          </div>

          <SecurityBadges />
        </div>
      </main>

      <SuccessModal
        isOpen={showSuccessModal}
        transactionId={transactionId}
        amount={formData.amount}
        recipientName={formData.recipientName}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default TransactionSubmissionInteractive;