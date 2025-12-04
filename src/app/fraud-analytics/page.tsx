import type { Metadata } from 'next';
import FraudAnalyticsInteractive from './components/FraudAnalyticsInteractive';

export const metadata: Metadata = {
  title: 'Fraud Analytics - Hawkins Fraud Detection System',
  description: 'Comprehensive fraud pattern analysis and ML model performance monitoring for strategic decision-making with interactive charts and real-time insights.',
};

export default function FraudAnalyticsPage() {
  return <FraudAnalyticsInteractive />;
}