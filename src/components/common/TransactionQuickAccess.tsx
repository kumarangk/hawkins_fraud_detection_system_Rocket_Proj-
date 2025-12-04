'use client';

import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface TransactionQuickAccessProps {
  variant?: 'button' | 'fab';
  prefilledData?: Record<string, any>;
  className?: string;
}

const TransactionQuickAccess = ({ 
  variant = 'button', 
  prefilledData,
  className = '' 
}: TransactionQuickAccessProps) => {
  const handleClick = () => {
    if (prefilledData) {
      sessionStorage.setItem('transactionPrefill', JSON.stringify(prefilledData));
    }
  };

  if (variant === 'fab') {
    return (
      <Link
        href="/transaction-submission"
        onClick={handleClick}
        className={`fixed bottom-6 right-6 z-[1015] flex items-center justify-center w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-smooth md:hidden ${className}`}
      >
        <Icon name="PlusIcon" size={24} variant="solid" />
      </Link>
    );
  }

  return (
    <Link
      href="/transaction-submission"
      onClick={handleClick}
      className={`inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground font-medium text-sm rounded-md shadow-sm hover:shadow-md hover:bg-primary/90 transition-smooth ${className}`}
    >
      <Icon name="PlusCircleIcon" size={20} variant="solid" />
      <span>New Transaction</span>
    </Link>
  );
};

export default TransactionQuickAccess;