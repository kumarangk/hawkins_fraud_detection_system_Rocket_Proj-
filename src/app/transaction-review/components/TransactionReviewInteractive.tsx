'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import TransactionDetailsPanel from './TransactionDetailsPanel';
import CustomerProfilePanel from './CustomerProfilePanel';
import FraudScoreVisualization from './FraudScoreVisualization';
import LLMFraudReasoning from './LLMFraudReasoning';
import TransactionHistoryPanel from './TransactionHistoryPanel';
import DecisionControlPanel from './DecisionControlPanel';
import RelatedTransactionsPanel from './RelatedTransactionsPanel';
import EvidenceCollectionPanel from './EvidenceCollectionPanel';
import SecurityStatusIndicator from '@/components/common/SecurityStatusIndicator';

interface TransactionReviewInteractiveProps {
  transactionId: string;
}

const TransactionReviewInteractive = ({ transactionId }: TransactionReviewInteractiveProps) => {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockTransaction = {
    id: 'TXN-2025-847392',
    amount: 2847.50,
    merchant: 'Electronics World Online',
    category: 'Electronics',
    date: '12/03/2025',
    time: '14:23:15',
    location: 'New York, NY, USA',
    paymentMethod: 'Visa Credit',
    cardLast4: '4892',
    status: 'pending' as const
  };

  const mockCustomer = {
    id: 'CUST-10482',
    name: 'Michael Rodriguez',
    email: 'michael.rodriguez@email.com',
    phone: '+1 (555) 234-5678',
    accountAge: '3 years 4 months',
    totalTransactions: 287,
    averageTransaction: 156.75,
    riskScore: 0.62,
    profileImage: "https://img.rocket.new/generatedImages/rocket_gen_img_103972665-1763296698542.png",
    profileImageAlt: 'Professional headshot of Hispanic man with short black hair wearing navy blue business suit',
    accountStatus: 'active' as const
  };

  const mockRiskFactors = [
  {
    name: 'Unusual Transaction Amount',
    score: 0.85,
    description: 'Transaction amount is 18x higher than customer\'s average transaction value of $156.75. This represents a significant deviation from normal spending patterns.',
    severity: 'critical' as const
  },
  {
    name: 'Geographic Anomaly',
    score: 0.72,
    description: 'Transaction location differs from customer\'s typical spending area. Last 50 transactions were within 25 miles of home address, this transaction is 1,200 miles away.',
    severity: 'high' as const
  },
  {
    name: 'Merchant Category Risk',
    score: 0.58,
    description: 'Electronics purchases have higher fraud rates. Customer has only made 3 electronics purchases in the past year, all under $300.',
    severity: 'medium' as const
  },
  {
    name: 'Time-Based Pattern',
    score: 0.45,
    description: 'Transaction occurred during unusual hours for this customer. Typical transaction time is between 9 AM - 6 PM on weekdays.',
    severity: 'medium' as const
  }];


  const mockLLMReasoning = {
    reasoning: 'This transaction exhibits multiple high-risk indicators that warrant careful review. The primary concern is the transaction amount of $2,847.50, which represents an 1,800% increase from the customer\'s average transaction value. Additionally, the geographic location shows a significant deviation from established spending patterns, with the transaction occurring 1,200 miles from the customer\'s typical transaction radius. The merchant category (electronics) combined with the high transaction value matches known fraud patterns where stolen credentials are used for high-value electronics purchases. However, the customer\'s account has been in good standing for over 3 years with no previous fraud incidents, which provides some counterbalancing evidence. The timing of the transaction falls outside the customer\'s normal spending hours but is not unusual enough to be a primary indicator. Recommendation: Flag for manual review and contact customer for verification before processing.',
    confidence: 0.68,
    keyIndicators: [
    'Transaction amount 18x higher than average',
    'Geographic location 1,200 miles from normal area',
    'High-value electronics purchase pattern match',
    'Transaction timing outside normal hours'],

    patternMatches: [
    'Similar to Case #FR-2024-3847: Stolen credentials used for electronics',
    'Matches Pattern P-482: Sudden high-value purchase after account dormancy',
    'Geographic anomaly consistent with 73% of confirmed fraud cases']

  };

  const mockTransactionHistory = [
  {
    id: 'TXN-2025-847391',
    date: '12/01/2025',
    merchant: 'Local Coffee Shop',
    amount: 12.50,
    status: 'approved' as const,
    fraudScore: 0.08
  },
  {
    id: 'TXN-2025-847390',
    date: '11/28/2025',
    merchant: 'Grocery Store Plus',
    amount: 87.32,
    status: 'approved' as const,
    fraudScore: 0.12
  },
  {
    id: 'TXN-2025-847389',
    date: '11/25/2025',
    merchant: 'Gas Station Express',
    amount: 45.00,
    status: 'approved' as const,
    fraudScore: 0.05
  },
  {
    id: 'TXN-2025-847388',
    date: '11/22/2025',
    merchant: 'Restaurant Downtown',
    amount: 68.90,
    status: 'approved' as const,
    fraudScore: 0.09
  },
  {
    id: 'TXN-2025-847387',
    date: '11/20/2025',
    merchant: 'Online Retailer',
    amount: 124.99,
    status: 'approved' as const,
    fraudScore: 0.15
  }];


  const mockRelatedTransactions = [
  {
    id: 'TXN-2025-739284',
    date: '11/15/2025',
    merchant: 'Tech Store Online',
    amount: 2650.00,
    similarity: 0.89,
    fraudScore: 0.78,
    status: 'blocked' as const
  },
  {
    id: 'TXN-2025-628473',
    date: '10/28/2025',
    merchant: 'Electronics Depot',
    amount: 3100.00,
    similarity: 0.82,
    fraudScore: 0.85,
    status: 'blocked' as const
  },
  {
    id: 'TXN-2025-517362',
    date: '10/12/2025',
    merchant: 'Digital Gadgets Store',
    amount: 2890.00,
    similarity: 0.76,
    fraudScore: 0.71,
    status: 'flagged' as const
  }];


  const mockExistingEvidence = [
  {
    id: 'ev-001',
    type: 'note' as const,
    content: 'Initial review shows transaction originated from IP address in different state than customer\'s registered address. Device fingerprint does not match any previously used devices.',
    timestamp: '12/03/2025, 14:45',
    author: 'Sarah Chen - Senior Analyst'
  },
  {
    id: 'ev-002',
    type: 'note' as const,
    content: 'Customer has not responded to automated verification SMS sent at 14:30. Second attempt scheduled for 15:00.',
    timestamp: '12/03/2025, 14:52',
    author: 'System Automated'
  }];


  const handleDecision = (decision: 'approve' | 'flag' | 'block', reasoning: string, notes: string) => {
    console.log('Decision submitted:', { decision, reasoning, notes, transactionId });
    alert(`Decision "${decision.toUpperCase()}" has been recorded for transaction ${transactionId}.\n\nReasoning: ${reasoning}\n\nThis action has been logged in the audit trail.`);

    if (isHydrated) {
      setTimeout(() => {
        router.push('/corporate-dashboard');
      }, 2000);
    }
  };

  const handleLogout = () => {
    if (isHydrated) {
      router.push('/login');
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-16 bg-card border-b border-border"></div>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-64 bg-muted rounded-lg"></div>
            <div className="h-96 bg-muted rounded-lg"></div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="corporate" alertCount={12} onLogout={handleLogout} />

      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">Transaction Investigation</h1>
              <p className="text-text-secondary">Review flagged transaction and make informed decision</p>
            </div>
            <SecurityStatusIndicator sslStatus={true} sessionActive={true} complianceLevel="all" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <TransactionDetailsPanel transaction={mockTransaction} />
              <CustomerProfilePanel customer={mockCustomer} />
              <FraudScoreVisualization overallScore={0.62} riskFactors={mockRiskFactors} />
              <LLMFraudReasoning
                reasoning={mockLLMReasoning.reasoning}
                confidence={mockLLMReasoning.confidence}
                keyIndicators={mockLLMReasoning.keyIndicators}
                patternMatches={mockLLMReasoning.patternMatches} />

              <TransactionHistoryPanel transactions={mockTransactionHistory} />
            </div>

            <div className="space-y-6">
              <DecisionControlPanel transactionId={transactionId} onDecision={handleDecision} />
              <RelatedTransactionsPanel transactions={mockRelatedTransactions} />
              <EvidenceCollectionPanel transactionId={transactionId} existingEvidence={mockExistingEvidence} />
            </div>
          </div>
        </div>
      </main>
    </div>);

};

export default TransactionReviewInteractive;