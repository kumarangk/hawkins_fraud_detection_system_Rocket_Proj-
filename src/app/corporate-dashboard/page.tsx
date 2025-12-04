import type { Metadata } from 'next';
import CorporateDashboardInteractive from './components/CorporateDashboardInteractive';

export const metadata: Metadata = {
  title: 'Corporate Dashboard - Hawkins Fraud Detection System',
  description: 'Real-time fraud monitoring dashboard providing comprehensive transaction oversight, ML-powered fraud analysis, and intelligent decision-making tools for corporate fraud analysts.',
};

export default function CorporateDashboardPage() {
  return <CorporateDashboardInteractive />;
}