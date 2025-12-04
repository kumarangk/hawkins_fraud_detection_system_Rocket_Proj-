'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TransactionFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

interface FilterState {
  status: string;
  dateRange: string;
  amountRange: string;
  minAmount: string;
  maxAmount: string;
}

const TransactionFilters = ({ onFilterChange }: TransactionFiltersProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    status: 'all',
    dateRange: 'all',
    amountRange: 'all',
    minAmount: '',
    maxAmount: '',
  });

  // Use useEffect with dependency array to prevent infinite updates
  useEffect(() => {
    onFilterChange(filters);
  }, [filters.status, filters.dateRange, filters.amountRange, filters.minAmount, filters.maxAmount]); // Only trigger when filter values change

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleReset = () => {
    setFilters({
      status: 'all',
      dateRange: 'all',
      amountRange: 'all',
      minAmount: '',
      maxAmount: '',
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="FunnelIcon" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Filters</h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 rounded-md transition-smooth"
        >
          <span>{isExpanded ? 'Hide' : 'Show'}</span>
          <Icon name={isExpanded ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={16} />
        </button>
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Date Range</label>
            <select
              value={filters.dateRange}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
              <option value="quarter">Last 90 Days</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Status</label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="flagged">Flagged</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Min Amount</label>
            <input
              type="number"
              value={filters.minAmount}
              onChange={(e) => handleFilterChange('minAmount', e.target.value)}
              placeholder="$0.00"
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Max Amount</label>
            <input
              type="number"
              value={filters.maxAmount}
              onChange={(e) => handleFilterChange('maxAmount', e.target.value)}
              placeholder="$10,000.00"
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
      )}

      {isExpanded && (
        <div className="flex justify-end mt-4">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-muted rounded-md transition-smooth"
          >
            <Icon name="ArrowPathIcon" size={16} />
            <span>Reset Filters</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default TransactionFilters;