export interface MetricData {
  id: string;
  title: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
  format: 'currency' | 'number' | 'percentage';
  target?: number;
  icon: string;
}

export interface ChartDataPoint {
  timestamp: string;
  date: string;
  revenue: number;
  users: number;
  conversions: number;
  sessions: number;
}

export interface TrafficSource {
  name: string;
  value: number;
  color: string;
  change: number;
}

export interface TableRow {
  id: string;
  campaign: string;
  revenue: number;
  clicks: number;
  conversions: number;
  cost: number;
  roi: number;
  ctr: number;
  status: 'active' | 'paused' | 'completed';
  date: string;
  channel: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface TableFilters {
  search: string;
  status: string;
  channel: string;
  dateRange: string;
}

export interface SortConfig {
  key: keyof TableRow;
  direction: 'asc' | 'desc';
}

export interface PaginationConfig {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}