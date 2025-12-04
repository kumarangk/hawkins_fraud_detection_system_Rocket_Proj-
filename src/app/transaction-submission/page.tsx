import type { Metadata } from 'next';
import TransactionSubmissionInteractive from './components/TransactionSubmissionInteractive';

export const metadata: Metadata = {
  title: 'Submit Transaction - Hawkins Fraud Detection',
  description: 'Securely submit financial transactions with real-time fraud detection and comprehensive validation to ensure safe money transfers.',
};

export default function TransactionSubmissionPage() {
  return <TransactionSubmissionInteractive />;
}