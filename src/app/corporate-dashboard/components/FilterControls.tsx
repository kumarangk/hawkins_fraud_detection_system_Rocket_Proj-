'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterControlsProps {
  onFilterChange: (filters: FilterState) => void;
}

interface FilterState {
  riskLevel: string;
  status: string;
  amountRange: string;
  timeRange: string;
  searchQuery: string;
}

const FilterControls = ({ onFilterChange }: FilterControlsProps) => {
  const [filters, setFilters] = useState<FilterState>({
    riskLevel: 'all',
    status: 'all',
    amountRange: 'all',
    timeRange: 'today',
    searchQuery: '',
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterUpdate = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="FunnelIcon" size={20} className="text-text-secondary" />
          <h3 className="text-sm font-semibold text-text-primary">Filters</h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="lg:hidden p-2 hover:bg-muted rounded-md transition-smooth"
        >
          <Icon
            name={isExpanded ? 'ChevronUpIcon' : 'ChevronDownIcon'}
            size={20}
            className="text-text-secondary"
          />
        </button>
      </div>

      <div className={`space-y-4 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
        <div className="relative">
          <Icon
            name="MagnifyingGlassIcon"
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.searchQuery}
            onChange={(e) => handleFilterUpdate('searchQuery', e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Risk Level
            </label>
            <select
              value={filters.riskLevel}
              onChange={(e) => handleFilterUpdate('riskLevel', e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Levels</option>
              <option value="critical">Critical (&gt;80%)</option>
              <option value="high">High (60-80%)</option>
              <option value="medium">Medium (40-60%)</option>
              <option value="low">Low (&lt;40%)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterUpdate('status', e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="flagged">Flagged</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Amount Range
            </label>
            <select
              value={filters.amountRange}
              onChange={(e) => handleFilterUpdate('amountRange', e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Amounts</option>
              <option value="0-100">$0 - $100</option>
              <option value="100-500">$100 - $500</option>
              <option value="500-1000">$500 - $1,000</option>
              <option value="1000+">$1,000+</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              Time Range
            </label>
            <select
              value={filters.timeRange}
              onChange={(e) => handleFilterUpdate('timeRange', e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;