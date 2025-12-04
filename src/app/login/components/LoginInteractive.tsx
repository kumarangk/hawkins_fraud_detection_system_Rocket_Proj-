'use client';

import { useState, useEffect } from 'react';
import LoginForm from './LoginForm';
import SecurityBadges from './SecurityBadges';
import TrustIndicators from './TrustIndicators';

const LoginInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'customer' | 'corporate'>('customer');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleRoleChange = (role: 'customer' | 'corporate') => {
    setSelectedRole(role);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto p-8 bg-card rounded-lg shadow-md">
          <div className="animate-pulse space-y-4">
            <div className="h-16 bg-muted rounded-full mx-auto w-16"></div>
            <div className="h-8 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded w-3/4 mx-auto"></div>
            <div className="h-10 bg-muted rounded"></div>
            <div className="h-10 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <LoginForm onRoleChange={handleRoleChange} selectedRole={selectedRole} />
      <TrustIndicators />
      <SecurityBadges />
      
      <footer className="mt-12 text-center">
        <p className="text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} Hawkins Fraud Detection System. All rights reserved.
        </p>
        <div className="flex items-center justify-center gap-4 mt-2">
          <button className="text-xs text-text-secondary hover:text-text-primary transition-smooth">
            Privacy Policy
          </button>
          <span className="text-text-secondary">•</span>
          <button className="text-xs text-text-secondary hover:text-text-primary transition-smooth">
            Terms of Service
          </button>
          <span className="text-text-secondary">•</span>
          <button className="text-xs text-text-secondary hover:text-text-primary transition-smooth">
            Contact Support
          </button>
        </div>
      </footer>
    </div>
  );
};

export default LoginInteractive;