import type { Metadata } from 'next';
import TransactionReviewInteractive from './components/TransactionReviewInteractive';

export const metadata: Metadata = {
  title: 'Transaction Review - Hawkins Fraud Detection',
  description: 'Investigate flagged transactions with comprehensive fraud analysis, ML-powered reasoning, and decision-making tools for corporate fraud analysts.',
};

export default function TransactionReviewPage() {
  const transactionId = 'TXN-2025-847392';

  return <TransactionReviewInteractive transactionId={transactionId} />;
}