import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface LLMFraudReasoningProps {
  reasoning: string;
  confidence: number;
  keyIndicators: string[];
  patternMatches: string[];
}

const LLMFraudReasoning = ({ reasoning, confidence, keyIndicators, patternMatches }: LLMFraudReasoningProps) => {
  return (
    <div className="bg-gradient-to-br from-accent/5 to-accent/10 border-2 border-accent/30 rounded-lg p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-4">
        <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
          <Icon name="SparklesIcon" size={24} className="text-accent-foreground" variant="solid" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-text-primary">AI Fraud Analysis</h2>
          <p className="text-sm text-text-secondary mt-1">ML-powered fraud detection reasoning</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-text-secondary">Confidence</p>
          <p className="text-lg font-bold text-accent">{(confidence * 100).toFixed(0)}%</p>
        </div>
      </div>

      <div className="bg-card rounded-lg p-4 mb-4">
        <p className="text-base text-text-primary leading-relaxed">{reasoning}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Icon name="ExclamationTriangleIcon" size={18} className="text-warning" variant="solid" />
            <h3 className="text-sm font-semibold text-text-primary">Key Fraud Indicators</h3>
          </div>
          <ul className="space-y-2">
            {keyIndicators.map((indicator, index) => (
              <li key={index} className="flex items-start gap-2">
                <Icon name="ChevronRightIcon" size={16} className="text-text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-text-primary">{indicator}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Icon name="MagnifyingGlassIcon" size={18} className="text-primary" variant="solid" />
            <h3 className="text-sm font-semibold text-text-primary">Pattern Matches</h3>
          </div>
          <ul className="space-y-2">
            {patternMatches.map((pattern, index) => (
              <li key={index} className="flex items-start gap-2">
                <Icon name="ChevronRightIcon" size={16} className="text-text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-text-primary">{pattern}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LLMFraudReasoning;