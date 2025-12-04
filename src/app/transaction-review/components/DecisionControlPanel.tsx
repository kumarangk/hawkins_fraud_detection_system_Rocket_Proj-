'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface DecisionControlPanelProps {
  transactionId: string;
  onDecision: (decision: 'approve' | 'flag' | 'block', reasoning: string, notes: string) => void;
}

const DecisionControlPanel = ({ transactionId, onDecision }: DecisionControlPanelProps) => {
  const [selectedDecision, setSelectedDecision] = useState<'approve' | 'flag' | 'block' | null>(null);
  const [reasoning, setReasoning] = useState('');
  const [notes, setNotes] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = () => {
    if (!selectedDecision || !reasoning.trim()) {
      alert('Please select a decision and provide reasoning');
      return;
    }

    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    if (selectedDecision) {
      onDecision(selectedDecision, reasoning, notes);
      setShowConfirmation(false);
    }
  };

  const decisionOptions = [
    {
      value: 'approve' as const,
      label: 'Approve Transaction',
      icon: 'CheckCircleIcon',
      color: 'bg-success hover:bg-success/90 text-success-foreground',
      description: 'Transaction appears legitimate',
    },
    {
      value: 'flag' as const,
      label: 'Flag for Review',
      icon: 'ExclamationCircleIcon',
      color: 'bg-warning hover:bg-warning/90 text-warning-foreground',
      description: 'Requires additional investigation',
    },
    {
      value: 'block' as const,
      label: 'Block Transaction',
      icon: 'XCircleIcon',
      color: 'bg-error hover:bg-error/90 text-error-foreground',
      description: 'High confidence fraud detected',
    },
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-text-primary mb-6">Decision Controls</h2>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-text-primary mb-3 block">Select Action</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {decisionOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedDecision(option.value)}
                className={`p-4 border-2 rounded-lg transition-smooth ${
                  selectedDecision === option.value
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex flex-col items-center text-center gap-2">
                  <Icon
                    name={option.icon as any}
                    size={32}
                    className={selectedDecision === option.value ? 'text-primary' : 'text-text-secondary'}
                    variant="solid"
                  />
                  <span className="text-sm font-semibold text-text-primary">{option.label}</span>
                  <span className="text-xs text-text-secondary">{option.description}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="reasoning" className="text-sm font-medium text-text-primary mb-2 block">
            Reasoning <span className="text-error">*</span>
          </label>
          <textarea
            id="reasoning"
            value={reasoning}
            onChange={(e) => setReasoning(e.target.value)}
            placeholder="Provide detailed reasoning for your decision..."
            className="w-full h-32 px-4 py-3 border border-input rounded-md text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            required
          />
        </div>

        <div>
          <label htmlFor="notes" className="text-sm font-medium text-text-primary mb-2 block">
            Additional Notes (Optional)
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any additional observations or context..."
            className="w-full h-24 px-4 py-3 border border-input rounded-md text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-border">
          <button
            onClick={handleSubmit}
            disabled={!selectedDecision || !reasoning.trim()}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-md font-medium text-sm transition-smooth ${
              selectedDecision && reasoning.trim()
                ? decisionOptions.find((opt) => opt.value === selectedDecision)?.color
                : 'bg-muted text-text-secondary cursor-not-allowed'
            }`}
          >
            <Icon name="CheckIcon" size={20} variant="solid" />
            <span>Submit Decision</span>
          </button>

          <button className="px-6 py-3 border border-border rounded-md font-medium text-sm text-text-primary hover:bg-muted transition-smooth">
            Escalate Case
          </button>
        </div>
      </div>

      {showConfirmation && (
        <div className="fixed inset-0 z-[1030] flex items-center justify-center bg-black/50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
            <div className="flex items-start gap-3 mb-4">
              <Icon name="ExclamationTriangleIcon" size={24} className="text-warning flex-shrink-0" variant="solid" />
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Confirm Decision</h3>
                <p className="text-sm text-text-secondary mt-1">
                  Are you sure you want to {selectedDecision} this transaction? This action will be logged in the audit trail.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={handleConfirm}
                className={`flex-1 px-4 py-2.5 rounded-md font-medium text-sm transition-smooth ${
                  decisionOptions.find((opt) => opt.value === selectedDecision)?.color
                }`}
              >
                Confirm
              </button>
              <button
                onClick={() => setShowConfirmation(false)}
                className="flex-1 px-4 py-2.5 border border-border rounded-md font-medium text-sm text-text-primary hover:bg-muted transition-smooth"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DecisionControlPanel;