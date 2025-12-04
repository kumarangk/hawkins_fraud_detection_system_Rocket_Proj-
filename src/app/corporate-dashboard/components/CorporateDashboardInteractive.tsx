'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import AlertNotificationBadge from '@/components/common/AlertNotificationBadge';
import SecurityStatusIndicator from '@/components/common/SecurityStatusIndicator';
import MetricsCard from './MetricsCard';
import TransactionRow from './TransactionRow';
import FilterControls from './FilterControls';
import FraudPatternChart from './FraudPatternChart';
import SystemHealthIndicator from './SystemHealthIndicator';
import Icon from '@/components/ui/AppIcon';

interface Transaction {
  id: string;
  customerName: string;
  customerImage: string;
  customerImageAlt: string;
  amount: number;
  fraudScore: number;
  timestamp: string;
  type: string;
  status: 'pending' | 'approved' | 'flagged' | 'blocked';
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

interface FilterState {
  riskLevel: string;
  status: string;
  amountRange: string;
  timeRange: string;
  searchQuery: string;
}

interface ChartDataPoint {
  hour: string;
  transactions: number;
  fraudulent: number;
}

interface HealthMetric {
  label: string;
  value: string;
  status: 'healthy' | 'warning' | 'critical';
}

const CorporateDashboardInteractive = () => {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [alertCount, setAlertCount] = useState(0);

  const mockTransactions: Transaction[] = [
  {
    id: 'TXN-2025-001',
    customerName: 'Sarah Johnson',
    customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_103b528db-1763293982935.png",
    customerImageAlt: 'Professional woman with long brown hair in white blouse smiling at camera',
    amount: 2450.00,
    fraudScore: 0.87,
    timestamp: '12/03/2025 07:32 PM',
    type: 'Wire Transfer',
    status: 'pending',
    riskLevel: 'critical'
  },
  {
    id: 'TXN-2025-002',
    customerName: 'Michael Chen',
    customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1542cfaf5-1763295130468.png",
    customerImageAlt: 'Asian man with short black hair in navy suit with confident expression',
    amount: 875.50,
    fraudScore: 0.65,
    timestamp: '12/03/2025 07:28 PM',
    type: 'Credit Card',
    status: 'pending',
    riskLevel: 'high'
  },
  {
    id: 'TXN-2025-003',
    customerName: 'Emily Rodriguez',
    customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a36548bd-1763296665300.png",
    customerImageAlt: 'Hispanic woman with curly dark hair in red blazer with warm smile',
    amount: 325.00,
    fraudScore: 0.23,
    timestamp: '12/03/2025 07:15 PM',
    type: 'Debit Card',
    status: 'approved',
    riskLevel: 'low'
  },
  {
    id: 'TXN-2025-004',
    customerName: 'David Thompson',
    customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1803997d1-1763296466773.png",
    customerImageAlt: 'Caucasian man with beard in casual blue shirt outdoors',
    amount: 1200.00,
    fraudScore: 0.72,
    timestamp: '12/03/2025 07:10 PM',
    type: 'ACH Transfer',
    status: 'flagged',
    riskLevel: 'high'
  },
  {
    id: 'TXN-2025-005',
    customerName: 'Aisha Patel',
    customerImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a6cc7b76-1763300209811.png",
    customerImageAlt: 'Indian woman with long black hair in professional attire with glasses',
    amount: 550.75,
    fraudScore: 0.45,
    timestamp: '12/03/2025 07:05 PM',
    type: 'Credit Card',
    status: 'pending',
    riskLevel: 'medium'
  }];


  const chartData: ChartDataPoint[] = [
  { hour: '12 AM', transactions: 45, fraudulent: 3 },
  { hour: '3 AM', transactions: 28, fraudulent: 2 },
  { hour: '6 AM', transactions: 67, fraudulent: 5 },
  { hour: '9 AM', transactions: 142, fraudulent: 12 },
  { hour: '12 PM', transactions: 198, fraudulent: 18 },
  { hour: '3 PM', transactions: 176, fraudulent: 15 },
  { hour: '6 PM', transactions: 234, fraudulent: 22 },
  { hour: '9 PM', transactions: 89, fraudulent: 7 }];


  const healthMetrics: HealthMetric[] = [
  { label: 'ML Model Status', value: 'Operational', status: 'healthy' },
  { label: 'API Response Time', value: '124ms', status: 'healthy' },
  { label: 'Database Load', value: '67%', status: 'warning' },
  { label: 'Queue Processing', value: 'Active', status: 'healthy' }];


  useEffect(() => {
    setIsHydrated(true);
    setTransactions(mockTransactions);
    setFilteredTransactions(mockTransactions);
    const pendingCount = mockTransactions.filter((t) => t.status === 'pending').length;
    setAlertCount(pendingCount);
  }, []);

  const handleFilterChange = (filters: FilterState) => {
    if (!isHydrated) return;

    let filtered = [...mockTransactions];

    if (filters.riskLevel !== 'all') {
      filtered = filtered.filter((t) => t.riskLevel === filters.riskLevel);
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter((t) => t.status === filters.status);
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter((t) =>
      t.customerName.toLowerCase().includes(query) ||
      t.id.toLowerCase().includes(query)
      );
    }

    setFilteredTransactions(filtered);
  };

  const handleTransactionAction = (id: string, action: 'approve' | 'flag' | 'block') => {
    if (!isHydrated) return;

    const statusMap = {
      approve: 'approved' as const,
      flag: 'flagged' as const,
      block: 'blocked' as const
    };

    const updatedTransactions = transactions.map((t) =>
    t.id === id ? { ...t, status: statusMap[action] } : t
    );

    setTransactions(updatedTransactions);
    setFilteredTransactions(updatedTransactions);

    const pendingCount = updatedTransactions.filter((t) => t.status === 'pending').length;
    setAlertCount(pendingCount);
  };

  const handleLogout = () => {
    if (!isHydrated) return;
    router.push('/login');
  };

  const totalTransactions = isHydrated ? transactions.length : 0;
  const fraudDetectionRate = isHydrated ? '8.7%' : '0%';
  const pendingReviews = isHydrated ? transactions.filter((t) => t.status === 'pending').length : 0;

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-16 bg-card border-b border-border"></div>
        <div className="pt-20 px-6 max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) =>
              <div key={i} className="h-32 bg-muted rounded-lg"></div>
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="corporate" alertCount={alertCount} onLogout={handleLogout} />

      <main className="pt-20 px-6 pb-12 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-text-primary mb-2">Corporate Dashboard</h1>
            <p className="text-sm text-text-secondary">Real-time fraud monitoring and transaction oversight</p>
          </div>
          <div className="flex items-center gap-3">
            <AlertNotificationBadge count={alertCount} severity="high" />
            <SecurityStatusIndicator complianceLevel="all" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <MetricsCard
            title="Total Transactions"
            value={totalTransactions}
            change="+12.5%"
            trend="up"
            icon="📊"
            iconColor="bg-primary/10" />

          <MetricsCard
            title="Fraud Detection Rate"
            value={fraudDetectionRate}
            change="-2.3%"
            trend="down"
            icon="🛡️"
            iconColor="bg-success/10" />

          <MetricsCard
            title="Pending Reviews"
            value={pendingReviews}
            change="+5"
            trend="up"
            icon="⏳"
            iconColor="bg-warning/10" />

          <MetricsCard
            title="System Health"
            value="Operational"
            icon="✅"
            iconColor="bg-success/10" />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <FraudPatternChart data={chartData} />
          </div>
          <div>
            <SystemHealthIndicator metrics={healthMetrics} />
          </div>
        </div>

        <FilterControls onFilterChange={handleFilterChange} />

        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Live Transaction Feed</h2>
            <button
              onClick={() => router.push('/fraud-analytics')}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-md transition-smooth">

              <Icon name="ChartBarIcon" size={18} />
              <span>View Analytics</span>
            </button>
          </div>

          <div className="space-y-3">
            {filteredTransactions.length > 0 ?
            filteredTransactions.map((transaction) =>
            <TransactionRow
              key={transaction.id}
              transaction={transaction}
              onAction={handleTransactionAction} />

            ) :

            <div className="bg-card border border-border rounded-lg p-12 text-center">
                <Icon name="InboxIcon" size={48} className="mx-auto text-text-secondary mb-4" />
                <p className="text-text-secondary">No transactions match your filters</p>
              </div>
            }
          </div>
        </div>
      </main>
    </div>);

};

export default CorporateDashboardInteractive;