import type { Metadata } from 'next';
import CustomerDashboardInteractive from './components/CustomerDashboardInteractive';

export const metadata: Metadata = {
  title: 'Customer Dashboard - Hawkins Fraud Detection System',
  description: 'View your transaction history, account balance, and security status. Submit new transactions and manage fraud alerts in your secure customer portal.',
};

export default function CustomerDashboardPage() {
  return <CustomerDashboardInteractive />;
}