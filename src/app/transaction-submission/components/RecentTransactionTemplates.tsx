'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Template {
  id: string;
  recipientName: string;
  amount: string;
  type: string;
  description: string;
  date: string;
}

interface RecentTransactionTemplatesProps {
  onTemplateSelect: (template: Template) => void;
}

const RecentTransactionTemplates = ({ onTemplateSelect }: RecentTransactionTemplatesProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const templates: Template[] = [
    {
      id: '1',
      recipientName: 'John Smith',
      amount: '500.00',
      type: 'transfer',
      description: 'Monthly rent payment',
      date: '11/15/2025'
    },
    {
      id: '2',
      recipientName: 'Sarah Johnson',
      amount: '150.00',
      type: 'payment',
      description: 'Utility bill payment',
      date: '11/20/2025'
    },
    {
      id: '3',
      recipientName: 'Michael Brown',
      amount: '1200.00',
      type: 'wire',
      description: 'Business invoice payment',
      date: '11/25/2025'
    }
  ];

  if (!isHydrated) {
    return (
      <div className="p-6 bg-card border border-border rounded-lg">
        <div className="h-32 bg-muted rounded-md animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-card border border-border rounded-lg">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Transaction Templates</h3>
      <div className="space-y-3">
        {templates.map((template) => (
          <button
            key={template.id}
            type="button"
            onClick={() => onTemplateSelect(template)}
            className="w-full p-4 bg-muted hover:bg-muted/80 rounded-md text-left transition-smooth"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-text-primary">{template.recipientName}</span>
              <span className="text-sm font-semibold text-primary">${template.amount}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-1">{template.description}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon name="CalendarIcon" size={12} />
              <span>Last used: {template.date}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentTransactionTemplates;