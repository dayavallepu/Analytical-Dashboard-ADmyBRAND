import { MetricData, ChartDataPoint, TrafficSource, TableRow } from '../types';

// Generate realistic mock data
export const generateMetrics = (): MetricData[] => {
  return [
    {
      id: 'revenue',
      title: 'Total Revenue',
      value: 2456789,
      change: 12.5,
      changeType: 'increase',
      format: 'currency',
      target: 2500000,
      icon: 'DollarSign'
    },
    {
      id: 'users',
      title: 'Active Users',
      value: 45678,
      change: 8.2,
      changeType: 'increase',
      format: 'number',
      target: 50000,
      icon: 'Users'
    },
    {
      id: 'conversions',
      title: 'Conversions',
      value: 3245,
      change: -2.1,
      changeType: 'decrease',
      format: 'number',
      target: 3500,
      icon: 'Target'
    },
    {
      id: 'growth',
      title: 'Growth Rate',
      value: 23.7,
      change: 5.3,
      changeType: 'increase',
      format: 'percentage',
      target: 25,
      icon: 'TrendingUp'
    }
  ];
};

export const generateChartData = (): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const baseRevenue = 75000 + Math.random() * 25000;
    const baseUsers = 1200 + Math.random() * 400;
    const baseConversions = 80 + Math.random() * 40;
    const baseSessions = 2800 + Math.random() * 600;
    
    data.push({
      timestamp: date.toISOString(),
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      revenue: Math.round(baseRevenue),
      users: Math.round(baseUsers),
      conversions: Math.round(baseConversions),
      sessions: Math.round(baseSessions)
    });
  }
  
  return data;
};

export const generateTrafficSources = (): TrafficSource[] => {
  return [
    {
      name: 'Organic Search',
      value: 45.2,
      color: '#3B82F6',
      change: 12.3
    },
    {
      name: 'Paid Advertising',
      value: 28.7,
      color: '#10B981',
      change: 8.7
    },
    {
      name: 'Social Media',
      value: 15.8,
      color: '#F59E0B',
      change: -2.1
    },
    {
      name: 'Direct Traffic',
      value: 10.3,
      color: '#EF4444',
      change: 5.2
    }
  ];
};

export const generateTableData = (): TableRow[] => {
  const campaigns = [
    'Summer Sale 2024', 'Black Friday Promo', 'New Product Launch', 'Retargeting Campaign',
    'Brand Awareness', 'Holiday Special', 'Back to School', 'Spring Collection',
    'Mobile App Promotion', 'Email Newsletter', 'Influencer Collaboration', 'Video Marketing',
    'Local SEO Campaign', 'Social Media Boost', 'Content Marketing', 'Affiliate Program'
  ];
  
  const channels = ['Google Ads', 'Facebook', 'Instagram', 'LinkedIn', 'Twitter', 'TikTok', 'YouTube'];
  const statuses: ('active' | 'paused' | 'completed')[] = ['active', 'paused', 'completed'];
  
  const data: TableRow[] = [];
  
  for (let i = 0; i < 50; i++) {
    const revenue = 10000 + Math.random() * 50000;
    const cost = revenue * (0.2 + Math.random() * 0.3);
    const clicks = 500 + Math.random() * 2000;
    const conversions = Math.round(clicks * (0.02 + Math.random() * 0.08));
    const roi = ((revenue - cost) / cost) * 100;
    const ctr = (clicks / (clicks * (5 + Math.random() * 15))) * 100;
    
    data.push({
      id: `campaign-${i + 1}`,
      campaign: campaigns[Math.floor(Math.random() * campaigns.length)],
      revenue: Math.round(revenue),
      clicks: Math.round(clicks),
      conversions,
      cost: Math.round(cost),
      roi: Math.round(roi * 100) / 100,
      ctr: Math.round(ctr * 100) / 100,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      channel: channels[Math.floor(Math.random() * channels.length)]
    });
  }
  
  return data.sort((a, b) => b.revenue - a.revenue);
};

// Simulate real-time data updates
export const updateMetrics = (currentMetrics: MetricData[]): MetricData[] => {
  return currentMetrics.map(metric => ({
    ...metric,
    value: metric.value + (Math.random() - 0.5) * metric.value * 0.01,
    change: metric.change + (Math.random() - 0.5) * 2
  }));
};

export const updateChartData = (currentData: ChartDataPoint[]): ChartDataPoint[] => {
  const newData = [...currentData];
  const lastPoint = newData[newData.length - 1];
  
  // Update the last data point to simulate real-time changes
  newData[newData.length - 1] = {
    ...lastPoint,
    revenue: lastPoint.revenue + (Math.random() - 0.5) * 5000,
    users: lastPoint.users + Math.round((Math.random() - 0.5) * 100),
    conversions: lastPoint.conversions + Math.round((Math.random() - 0.5) * 10),
    sessions: lastPoint.sessions + Math.round((Math.random() - 0.5) * 200)
  };
  
  return newData;
};