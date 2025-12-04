'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface RiskFactor {
  name: string;
  score: number;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

interface FraudScoreVisualizationProps {
  overallScore: number;
  riskFactors: RiskFactor[];
}

const FraudScoreVisualization = ({ overallScore, riskFactors }: FraudScoreVisualizationProps) => {
  const [expandedFactor, setExpandedFactor] = useState<string | null>(null);

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'bg-error';
    if (score >= 0.6) return 'bg-warning';
    if (score >= 0.4) return 'bg-accent';
    return 'bg-success';
  };

  const getScoreTextColor = (score: number) => {
    if (score >= 0.8) return 'text-error';
    if (score >= 0.6) return 'text-warning';
    if (score >= 0.4) return 'text-accent';
    return 'text-success';
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'ExclamationTriangleIcon';
      case 'high':
        return 'ExclamationCircleIcon';
      case 'medium':
        return 'InformationCircleIcon';
      case 'low':
        return 'CheckCircleIcon';
      default:
        return 'InformationCircleIcon';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-error';
      case 'high':
        return 'text-warning';
      case 'medium':
        return 'text-accent';
      case 'low':
        return 'text-success';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-text-primary mb-6">Fraud Score Analysis</h2>

      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-text-secondary">Overall Fraud Probability</span>
          <span className={`text-3xl font-bold ${getScoreTextColor(overallScore)}`}>
            {(overallScore * 100).toFixed(1)}%
          </span>
        </div>

        <div className="relative w-full h-4 bg-muted rounded-full overflow-hidden">
          <div
            className={`absolute left-0 top-0 h-full ${getScoreColor(overallScore)} transition-all duration-500`}
            style={{ width: `${overallScore * 100}%` }}
          />
        </div>

        <div className="flex justify-between mt-2 text-xs text-text-secondary">
          <span>Low Risk</span>
          <span>Medium Risk</span>
          <span>High Risk</span>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-semibold text-text-primary mb-4">Contributing Risk Factors</h3>

        {riskFactors.map((factor, index) => (
          <div key={index} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedFactor(expandedFactor === factor.name ? null : factor.name)}
              className="w-full flex items-center justify-between p-4 hover:bg-muted transition-smooth"
            >
              <div className="flex items-center gap-3 flex-1">
                <Icon
                  name={getSeverityIcon(factor.severity) as any}
                  size={20}
                  className={getSeverityColor(factor.severity)}
                  variant="solid"
                />
                <span className="text-sm font-medium text-text-primary">{factor.name}</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getScoreColor(factor.score)}`}
                      style={{ width: `${factor.score * 100}%` }}
                    />
                  </div>
                  <span className={`text-sm font-semibold ${getScoreTextColor(factor.score)}`}>
                    {(factor.score * 100).toFixed(0)}%
                  </span>
                </div>
                <Icon
                  name={expandedFactor === factor.name ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                  size={20}
                  className="text-text-secondary"
                />
              </div>
            </button>

            {expandedFactor === factor.name && (
              <div className="px-4 pb-4 pt-2 bg-muted/50">
                <p className="text-sm text-text-secondary">{factor.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FraudScoreVisualization;