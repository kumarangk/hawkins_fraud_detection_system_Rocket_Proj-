'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Icon from '@/components/ui/AppIcon';
import MetricCard from './MetricCard';
import ChartContainer from './ChartContainer';
import FraudTrendChart from './FraudTrendChart';
import ModelPerformanceChart from './ModelPerformanceChart';
import GeographicRiskMap from './GeographicRiskMap';
import PatternClusteringChart from './PatternClusteringChart';
import RiskAssessmentSummary from './RiskAssessmentSummary';

interface FraudTrendData {
  month: string;
  fraudDetected: number;
  falsePositives: number;
  accuracy: number;
}

interface ModelPerformanceData {
  confidenceRange: string;
  predictions: number;
  correct: number;
  incorrect: number;
}

interface GeographicRiskData {
  region: string;
  riskScore: number;
  incidents: number;
}

interface PatternClusterData {
  transactionAmount: number;
  riskScore: number;
  frequency: number;
  category: string;
}

interface RiskMetric {
  label: string;
  value: string;
  status: 'critical' | 'warning' | 'normal';
  icon: string;
}

const FraudAnalyticsInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const fraudTrendData: FraudTrendData[] = [
    { month: 'Jan', fraudDetected: 45, falsePositives: 8, accuracy: 92 },
    { month: 'Feb', fraudDetected: 52, falsePositives: 6, accuracy: 94 },
    { month: 'Mar', fraudDetected: 38, falsePositives: 5, accuracy: 95 },
    { month: 'Apr', fraudDetected: 61, falsePositives: 9, accuracy: 91 },
    { month: 'May', fraudDetected: 48, falsePositives: 4, accuracy: 96 },
    { month: 'Jun', fraudDetected: 55, falsePositives: 7, accuracy: 93 },
    { month: 'Jul', fraudDetected: 42, falsePositives: 3, accuracy: 97 },
    { month: 'Aug', fraudDetected: 58, falsePositives: 8, accuracy: 92 },
    { month: 'Sep', fraudDetected: 47, falsePositives: 5, accuracy: 95 },
    { month: 'Oct', fraudDetected: 63, falsePositives: 10, accuracy: 90 },
    { month: 'Nov', fraudDetected: 51, falsePositives: 6, accuracy: 94 },
    { month: 'Dec', fraudDetected: 44, falsePositives: 4, accuracy: 96 }
  ];

  const modelPerformanceData: ModelPerformanceData[] = [
    { confidenceRange: '0.0-0.2', predictions: 120, correct: 115, incorrect: 5 },
    { confidenceRange: '0.2-0.4', predictions: 85, correct: 78, incorrect: 7 },
    { confidenceRange: '0.4-0.6', predictions: 156, correct: 142, incorrect: 14 },
    { confidenceRange: '0.6-0.8', predictions: 203, correct: 189, incorrect: 14 },
    { confidenceRange: '0.8-1.0', predictions: 436, correct: 428, incorrect: 8 }
  ];

  const geographicRiskData: GeographicRiskData[] = [
    { region: 'North America', riskScore: 0.35, incidents: 245 },
    { region: 'Europe', riskScore: 0.28, incidents: 189 },
    { region: 'Asia Pacific', riskScore: 0.42, incidents: 312 },
    { region: 'Latin America', riskScore: 0.51, incidents: 156 },
    { region: 'Middle East', riskScore: 0.38, incidents: 98 }
  ];

  const patternClusterData: PatternClusterData[] = [
    { transactionAmount: 150, riskScore: 0.25, frequency: 45, category: 'Low Risk' },
    { transactionAmount: 450, riskScore: 0.38, frequency: 62, category: 'Low Risk' },
    { transactionAmount: 850, riskScore: 0.52, frequency: 38, category: 'Medium Risk' },
    { transactionAmount: 1200, riskScore: 0.65, frequency: 28, category: 'Medium Risk' },
    { transactionAmount: 2500, riskScore: 0.78, frequency: 15, category: 'High Risk' },
    { transactionAmount: 5000, riskScore: 0.89, frequency: 8, category: 'High Risk' },
    { transactionAmount: 320, riskScore: 0.42, frequency: 52, category: 'Low Risk' },
    { transactionAmount: 680, riskScore: 0.55, frequency: 41, category: 'Medium Risk' },
    { transactionAmount: 1800, riskScore: 0.72, frequency: 22, category: 'High Risk' },
    { transactionAmount: 3200, riskScore: 0.82, frequency: 12, category: 'High Risk' }
  ];

  const riskMetrics: RiskMetric[] = [
    { label: 'Overall Risk Level', value: 'Medium', status: 'warning', icon: '⚠️' },
    { label: 'Active Threats', value: '23', status: 'critical', icon: '🚨' },
    { label: 'Model Accuracy', value: '94.2%', status: 'normal', icon: '✅' },
    { label: 'False Positive Rate', value: '5.8%', status: 'normal', icon: '📊' }
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Analytics report exported successfully! Check your downloads folder.');
    }, 2000);
  };

  const handleLogout = () => {
    window.location.href = '/login';
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-16 bg-card border-b border-border"></div>
        <div className="pt-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="h-8 bg-muted rounded w-48 mb-6 animate-pulse"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-card border border-border rounded-lg animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="corporate" alertCount={23} onLogout={handleLogout} />
      
      <main className="pt-20 px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">Fraud Analytics</h1>
              <p className="text-text-secondary">Comprehensive fraud pattern analysis and ML model performance monitoring</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-card border border-border rounded-lg p-1">
                {(['7d', '30d', '90d', '1y'] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-smooth ${
                      selectedPeriod === period
                        ? 'bg-primary text-primary-foreground'
                        : 'text-text-secondary hover:bg-muted'
                    }`}
                  >
                    {period === '7d' && 'Last 7 Days'}
                    {period === '30d' && 'Last 30 Days'}
                    {period === '90d' && 'Last 90 Days'}
                    {period === '1y' && 'Last Year'}
                  </button>
                ))}
              </div>
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-medium text-sm rounded-md hover:bg-primary/90 transition-smooth disabled:opacity-50"
              >
                <Icon name={isExporting ? 'ArrowPathIcon' : 'ArrowDownTrayIcon'} size={18} className={isExporting ? 'animate-spin' : ''} />
                <span>{isExporting ? 'Exporting...' : 'Export Report'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Key Performance Indicators</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                  title="Total Fraud Detected"
                  value="604"
                  change={8.3}
                  icon="🔍"
                  trend="up"
                  subtitle="This period"
                />
                <MetricCard
                  title="Detection Accuracy"
                  value="94.2%"
                  change={2.1}
                  icon="🎯"
                  trend="up"
                  subtitle="Model performance"
                />
                <MetricCard
                  title="False Positive Rate"
                  value="5.8%"
                  change={-1.2}
                  icon="📉"
                  trend="down"
                  subtitle="Improved accuracy"
                />
                <MetricCard
                  title="Avg Response Time"
                  value="2.3s"
                  change={-15.4}
                  icon="⚡"
                  trend="down"
                  subtitle="Processing speed"
                />
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Risk Assessment Summary</h2>
              <RiskAssessmentSummary metrics={riskMetrics} />
            </section>

            <section>
              <ChartContainer
                title="Fraud Detection Trends"
                subtitle="Monthly fraud detection, false positives, and accuracy rates over time"
              >
                <FraudTrendChart data={fraudTrendData} />
              </ChartContainer>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ChartContainer
                title="ML Model Performance"
                subtitle="Prediction accuracy across confidence score ranges"
              >
                <ModelPerformanceChart data={modelPerformanceData} />
              </ChartContainer>

              <ChartContainer
                title="Geographic Risk Distribution"
                subtitle="Fraud incidents by region"
              >
                <GeographicRiskMap data={geographicRiskData} />
              </ChartContainer>
            </div>

            <section>
              <ChartContainer
                title="Fraud Pattern Clustering"
                subtitle="Transaction amount vs risk score analysis with frequency indicators"
              >
                <PatternClusteringChart data={patternClusterData} />
              </ChartContainer>
            </section>

            <section className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg flex-shrink-0">
                  <Icon name="LightBulbIcon" size={24} className="text-primary" variant="solid" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">Strategic Insights</h3>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    <li className="flex items-start gap-2">
                      <span className="text-success mt-0.5">•</span>
                      <span>Model accuracy has improved by 2.1% this period, indicating effective training data integration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-warning mt-0.5">•</span>
                      <span>Asia Pacific region shows 42% risk score - recommend increased monitoring and regional rule adjustments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-error mt-0.5">•</span>
                      <span>High-value transactions (&gt;$2,500) cluster at 0.78+ risk scores - consider threshold review</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-success mt-0.5">•</span>
                      <span>False positive rate decreased by 1.2%, reducing unnecessary transaction blocks and improving customer experience</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FraudAnalyticsInteractive;