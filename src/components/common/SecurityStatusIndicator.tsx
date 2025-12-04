'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SecurityStatusIndicatorProps {
  sslStatus?: boolean;
  sessionActive?: boolean;
  complianceLevel?: 'pci-dss' | 'gdpr' | 'sox' | 'all';
  className?: string;
}

const SecurityStatusIndicator = ({ 
  sslStatus = true, 
  sessionActive = true,
  complianceLevel = 'all',
  className = '' 
}: SecurityStatusIndicatorProps) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const getComplianceText = () => {
    switch (complianceLevel) {
      case 'pci-dss':
        return 'PCI-DSS Compliant';
      case 'gdpr':
        return 'GDPR Compliant';
      case 'sox':
        return 'SOX Compliant';
      case 'all':
        return 'PCI-DSS, GDPR & SOX Compliant';
      default:
        return 'Compliant';
    }
  };

  return (
    <div className={`relative inline-flex items-center gap-2 ${className}`}>
      <div
        className="flex items-center gap-2 px-3 py-1.5 bg-success/10 text-success rounded-md cursor-help"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <Icon name="ShieldCheckIcon" size={16} variant="solid" />
        <span className="text-xs font-medium hidden sm:inline">Secure Connection</span>
      </div>

      {showTooltip && (
        <div className="absolute bottom-full left-0 mb-2 w-64 p-3 bg-popover border border-border rounded-md shadow-lg z-[1020]">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Icon 
                name={sslStatus ? 'CheckCircleIcon' : 'XCircleIcon'} 
                size={16} 
                className={sslStatus ? 'text-success' : 'text-error'}
                variant="solid"
              />
              <span className="text-xs text-popover-foreground">
                SSL/TLS: {sslStatus ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Icon 
                name={sessionActive ? 'CheckCircleIcon' : 'XCircleIcon'} 
                size={16} 
                className={sessionActive ? 'text-success' : 'text-error'}
                variant="solid"
              />
              <span className="text-xs text-popover-foreground">
                Session: {sessionActive ? 'Secure' : 'Expired'}
              </span>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">{getComplianceText()}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityStatusIndicator;