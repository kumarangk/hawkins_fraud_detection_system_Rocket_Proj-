'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import TransactionQuickAccess from '@/components/common/TransactionQuickAccess';
import SecurityStatusIndicator from '@/components/common/SecurityStatusIndicator';
import AccountSummaryCards from './AccountSummaryCards';
import TransactionFilters from './TransactionFilters';
import TransactionHistoryTable from './TransactionHistoryTable';
import QuickSubmissionPanel from './QuickSubmissionPanel';
import AlertNotifications from './AlertNotifications';

interface Transaction {
  id: string;
  date: string;
  description: string;
  recipient: string;
  amount: number;
  status: 'completed' | 'pending' | 'flagged' | 'blocked';
  fraudScore: number;
}

interface Alert {
  id: string;
  type: 'verification' | 'dispute' | 'security' | 'info';
  title: string;
  message: string;
  timestamp: string;
  actionRequired: boolean;
}

interface FilterState {
  dateRange: string;
  status: string;
  minAmount: string;
  maxAmount: string;
}

const CustomerDashboardInteractive = () => {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);

  const mockTransactions: Transaction[] = [
    {
      id: 'TXN-2025-001',
      date: '12/03/2025',
      description: 'Online Purchase - Electronics Store',
      recipient: 'TechMart Inc.',
      amount: 1249.99,
      status: 'completed',
      fraudScore: 0.12
    },
    {
      id: 'TXN-2025-002',
      date: '12/02/2025',
      description: 'Wire Transfer - International Payment',
      recipient: 'Global Trading Co.',
      amount: 8500.00,
      status: 'flagged',
      fraudScore: 0.68
    },
    {
      id: 'TXN-2025-003',
      date: '12/01/2025',
      description: 'Subscription Payment - Streaming Service',
      recipient: 'StreamFlix Media',
      amount: 15.99,
      status: 'completed',
      fraudScore: 0.05
    },
    {
      id: 'TXN-2025-004',
      date: '11/30/2025',
      description: 'ATM Withdrawal - Downtown Branch',
      recipient: 'ATM-4523',
      amount: 200.00,
      status: 'completed',
      fraudScore: 0.08
    },
    {
      id: 'TXN-2025-005',
      date: '11/29/2025',
      description: 'Online Purchase - Suspicious Activity Detected',
      recipient: 'Unknown Merchant',
      amount: 3200.00,
      status: 'blocked',
      fraudScore: 0.89
    },
    {
      id: 'TXN-2025-006',
      date: '11/28/2025',
      description: 'Bill Payment - Utility Company',
      recipient: 'City Power & Light',
      amount: 145.67,
      status: 'completed',
      fraudScore: 0.03
    },
    {
      id: 'TXN-2025-007',
      date: '11/27/2025',
      description: 'Restaurant Payment - Fine Dining',
      recipient: 'Le Gourmet Restaurant',
      amount: 287.50,
      status: 'completed',
      fraudScore: 0.11
    },
    {
      id: 'TXN-2025-008',
      date: '11/26/2025',
      description: 'Online Transfer - Peer to Peer',
      recipient: 'John Smith',
      amount: 500.00,
      status: 'pending',
      fraudScore: 0.24
    }
  ];

  const mockAlerts: Alert[] = [
    {
      id: 'ALERT-001',
      type: 'verification',
      title: 'Transaction Verification Required',
      message: 'We detected an unusual transaction of $8,500.00 to Global Trading Co. Please verify if you authorized this transaction.',
      timestamp: '2 hours ago',
      actionRequired: true
    },
    {
      id: 'ALERT-002',
      type: 'security',
      title: 'Security Alert',
      message: 'A transaction was blocked due to high fraud probability. Your account remains secure.',
      timestamp: '1 day ago',
      actionRequired: false
    }
  ];

  useEffect(() => {
    setIsHydrated(true);
    setFilteredTransactions(mockTransactions);
  }, []);

  const handleFilterChange = (filters: FilterState) => {
    let filtered = [...mockTransactions];

    if (filters.status !== 'all') {
      filtered = filtered.filter(t => t.status === filters.status);
    }

    if (filters.minAmount) {
      const min = parseFloat(filters.minAmount);
      filtered = filtered.filter(t => t.amount >= min);
    }

    if (filters.maxAmount) {
      const max = parseFloat(filters.maxAmount);
      filtered = filtered.filter(t => t.amount <= max);
    }

    if (filters.dateRange !== 'all') {
      const now = new Date('2025-12-03');
      const ranges: Record<string, number> = {
        today: 0,
        week: 7,
        month: 30,
        quarter: 90
      };
      
      const daysBack = ranges[filters.dateRange];
      if (daysBack !== undefined) {
        filtered = filtered.filter(t => {
          const txDate = new Date(t.date);
          const diffTime = Math.abs(now.getTime() - txDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          return diffDays <= daysBack;
        });
      }
    }

    setFilteredTransactions(filtered);
  };

  const handleLogout = () => {
    router.push('/login');
  };

  const accountBalance = 24567.89;
  const pendingCount = mockTransactions.filter(t => t.status === 'pending').length;
  const securityStatus = mockAlerts.some(a => a.actionRequired) ? 'warning' : 'secure';

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-16 bg-card border-b border-border"></div>
        <div className="container mx-auto px-4 py-8">
          <div className="space-y-6">
            <div className="h-32 bg-muted rounded-lg animate-pulse"></div>
            <div className="h-96 bg-muted rounded-lg animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="customer" onLogout={handleLogout} />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-semibold text-text-primary mb-2">Customer Dashboard</h1>
              <p className="text-text-secondary">Manage your transactions and monitor account security</p>
            </div>
            <SecurityStatusIndicator 
              sslStatus={true} 
              sessionActive={true} 
              complianceLevel="all"
            />
          </div>

          <AlertNotifications alerts={mockAlerts} />

          <AccountSummaryCards 
            balance={accountBalance}
            pendingCount={pendingCount}
            securityStatus={securityStatus}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <TransactionFilters onFilterChange={handleFilterChange} />
              <TransactionHistoryTable transactions={filteredTransactions} />
            </div>
            
            <div className="lg:col-span-1">
              <QuickSubmissionPanel />
            </div>
          </div>
        </div>
      </main>

      <TransactionQuickAccess variant="fab" />
    </div>
  );
};

export default CustomerDashboardInteractive;