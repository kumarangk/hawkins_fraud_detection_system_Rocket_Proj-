'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface AlertNotificationBadgeProps {
  count: number;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  onClick?: () => void;
  className?: string;
}

const AlertNotificationBadge = ({ 
  count, 
  severity = 'medium', 
  onClick,
  className = '' 
}: AlertNotificationBadgeProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (count > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 400);
      return () => clearTimeout(timer);
    }
  }, [count]);

  const getSeverityStyles = () => {
    switch (severity) {
      case 'critical':
        return 'bg-error text-error-foreground ring-2 ring-error/20';
      case 'high':
        return 'bg-warning text-warning-foreground ring-2 ring-warning/20';
      case 'medium':
        return 'bg-accent text-accent-foreground';
      case 'low':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-accent text-accent-foreground';
    }
  };

  const getIconName = () => {
    switch (severity) {
      case 'critical':
        return 'ExclamationTriangleIcon';
      case 'high':
        return 'ExclamationCircleIcon';
      case 'medium':
        return 'BellAlertIcon';
      case 'low':
        return 'BellIcon';
      default:
        return 'BellIcon';
    }
  };

  if (count === 0) return null;

  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium text-xs transition-smooth hover:opacity-90 ${getSeverityStyles()} ${
        isAnimating ? 'animate-pulse-subtle' : ''
      } ${className}`}
    >
      <Icon name={getIconName() as any} size={14} variant="solid" />
      <span className="font-semibold">{count > 99 ? '99+' : count}</span>
      {severity === 'critical' && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-error"></span>
        </span>
      )}
    </button>
  );
};

export default AlertNotificationBadge;