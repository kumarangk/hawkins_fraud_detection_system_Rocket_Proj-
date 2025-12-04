'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FraudScoreIndicatorProps {
  score: number;
  isCalculating: boolean;
}

const FraudScoreIndicator = ({ score, isCalculating }: FraudScoreIndicatorProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const getRiskLevel = (fraudScore: number) => {
    if (fraudScore < 0.3) return { level: 'Low Risk', color: 'text-success', bgColor: 'bg-success/10', icon: 'CheckCircleIcon' };
    if (fraudScore < 0.6) return { level: 'Medium Risk', color: 'text-warning', bgColor: 'bg-warning/10', icon: 'ExclamationCircleIcon' };
    return { level: 'High Risk', color: 'text-error', bgColor: 'bg-error/10', icon: 'ExclamationTriangleIcon' };
  };

  const getRiskMessage = (fraudScore: number) => {
    if (fraudScore < 0.3) return 'This transaction appears safe and follows normal patterns.';
    if (fraudScore < 0.6) return 'This transaction shows some unusual patterns. Please verify recipient details.';
    return 'This transaction has high-risk indicators. Consider reviewing before proceeding.';
  };

  if (!isHydrated) {
    return (
      <div className="p-6 bg-card border border-border rounded-lg">
        <div className="h-24 bg-muted rounded-md animate-pulse"></div>
      </div>
    );
  }

  const risk = getRiskLevel(score);
  const percentage = Math.round(score * 100);

  return (
    <div className="p-6 bg-card border border-border rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Real-Time Fraud Assessment</h3>
        {isCalculating && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span>Analyzing...</span>
          </div>
        )}
      </div>

      {!isCalculating && score >= 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className={`flex items-center justify-center w-16 h-16 ${risk.bgColor} rounded-full`}>
              <Icon name={risk.icon as any} size={32} className={risk.color} variant="solid" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-lg font-semibold ${risk.color}`}>{risk.level}</span>
                <span className="text-2xl font-bold text-text-primary">{percentage}%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    score < 0.3 ? 'bg-success' : score < 0.6 ? 'bg-warning' : 'bg-error'
                  }`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className={`p-4 ${risk.bgColor} rounded-md`}>
            <p className={`text-sm ${risk.color} font-medium`}>{getRiskMessage(score)}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-full mx-auto mb-2">
                <Icon name="ShieldCheckIcon" size={20} className="text-success" />
              </div>
              <p className="text-xs text-muted-foreground">Recipient Verified</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-full mx-auto mb-2">
                <Icon name="ClockIcon" size={20} className="text-success" />
              </div>
              <p className="text-xs text-muted-foreground">Normal Time</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-full mx-auto mb-2">
                <Icon name="CurrencyDollarIcon" size={20} className="text-success" />
              </div>
              <p className="text-xs text-muted-foreground">Amount Valid</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <Icon name="ChartBarIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Enter transaction details to see fraud assessment</p>
        </div>
      )}
    </div>
  );
};

export default FraudScoreIndicator;