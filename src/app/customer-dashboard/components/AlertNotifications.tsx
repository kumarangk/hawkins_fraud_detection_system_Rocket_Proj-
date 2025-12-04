'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Alert {
  id: string;
  type: 'verification' | 'dispute' | 'security' | 'info';
  title: string;
  message: string;
  timestamp: string;
  actionRequired: boolean;
}

interface AlertNotificationsProps {
  alerts: Alert[];
}

const AlertNotifications = ({ alerts }: AlertNotificationsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const getAlertConfig = (type: Alert['type']) => {
    switch (type) {
      case 'verification':
        return {
          icon: 'ShieldExclamationIcon' as const,
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning',
          iconColor: 'text-warning',
          textColor: 'text-warning'
        };
      case 'dispute':
        return {
          icon: 'ExclamationCircleIcon' as const,
          bgColor: 'bg-error/10',
          borderColor: 'border-error',
          iconColor: 'text-error',
          textColor: 'text-error'
        };
      case 'security':
        return {
          icon: 'LockClosedIcon' as const,
          bgColor: 'bg-accent/10',
          borderColor: 'border-accent',
          iconColor: 'text-accent',
          textColor: 'text-accent'
        };
      case 'info':
        return {
          icon: 'InformationCircleIcon' as const,
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary',
          iconColor: 'text-primary',
          textColor: 'text-primary'
        };
    }
  };

  const handleDismiss = (alertId: string) => {
    setDismissedAlerts(prev => [...prev, alertId]);
  };

  const visibleAlerts = alerts.filter(alert => !dismissedAlerts.includes(alert.id));

  if (!isHydrated) {
    return (
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="h-24 bg-muted rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  if (visibleAlerts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4 mb-6">
      {visibleAlerts.map((alert) => {
        const config = getAlertConfig(alert.type);
        
        return (
          <div
            key={alert.id}
            className={`border-l-4 ${config.borderColor} ${config.bgColor} rounded-lg p-4 shadow-sm`}
          >
            <div className="flex items-start gap-3">
              <Icon name={config.icon} size={24} className={config.iconColor} variant="solid" />
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className={`text-sm font-semibold ${config.textColor}`}>{alert.title}</h3>
                  <button
                    onClick={() => handleDismiss(alert.id)}
                    className="text-text-secondary hover:text-text-primary transition-smooth"
                  >
                    <Icon name="XMarkIcon" size={18} />
                  </button>
                </div>
                
                <p className="text-sm text-text-primary mb-3">{alert.message}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">{alert.timestamp}</span>
                  
                  {alert.actionRequired && (
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-1.5 bg-success text-success-foreground text-xs font-medium rounded-md hover:bg-success/90 transition-smooth">
                        Verify
                      </button>
                      <button className="px-3 py-1.5 bg-error text-error-foreground text-xs font-medium rounded-md hover:bg-error/90 transition-smooth">
                        Dispute
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AlertNotifications;