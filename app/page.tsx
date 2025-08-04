'use client';

import React from 'react';
import { MetricsCard } from '@/components/dashboard/metrics-card';
import { RevenueChart } from '@/components/charts/revenue-chart';
import { PerformanceChart } from '@/components/charts/performance-chart';
import { TrafficChart } from '@/components/charts/traffic-chart';
import { DataTable } from '@/components/tables/data-table';
import { MetricsCardSkeleton, ChartSkeleton, TableSkeleton } from '@/components/dashboard/skeleton-loader';
import { Button } from '@/components/ui/button';
import { useRealtimeData } from '@/hooks/use-realtime-data';
import { generateMetrics, generateChartData, generateTrafficSources, generateTableData } from '@/lib/data/mockData';
import { RefreshCw, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [trafficData] = React.useState(generateTrafficSources());
  const [tableData] = React.useState(generateTableData());
  
  const {
    metrics,
    chartData,
    isUpdating,
    lastUpdated,
    updateData
  } = useRealtimeData(generateMetrics(), generateChartData());

  React.useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const formatLastUpdated = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        {/* Header Skeleton */}
        <div className="flex justify-between items-center">
          <div>
            <div className="h-8 w-64 bg-muted rounded mb-2 animate-pulse" />
            <div className="h-4 w-96 bg-muted rounded animate-pulse" />
          </div>
          <div className="h-10 w-32 bg-muted rounded animate-pulse" />
        </div>

        {/* Metrics Cards Skeleton */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <MetricsCardSkeleton key={i} />
          ))}
        </div>

        {/* Charts Skeleton */}
        <div className="grid gap-6 lg:grid-cols-3">
          <ChartSkeleton className="lg:col-span-2" />
          <ChartSkeleton />
        </div>

        {/* Additional Charts Skeleton */}
        <div className="grid gap-6 lg:grid-cols-2">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>

        {/* Table Skeleton */}
        <TableSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to ADmyBRAND Insights - Your comprehensive marketing analytics platform
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Activity className="h-4 w-4" />
            <span>Last updated: {formatLastUpdated(lastUpdated)}</span>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={updateData}
            disabled={isUpdating}
            className="gap-2"
          >
            <RefreshCw className={cn('h-4 w-4', isUpdating && 'animate-spin')} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <MetricsCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <RevenueChart data={chartData} />
        <TrafficChart data={trafficData} />
      </div>

      {/* Secondary Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PerformanceChart data={chartData} />
        <div className="space-y-4">
          <div className="grid gap-4 grid-cols-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-lg text-white">
              <h3 className="text-lg font-semibold mb-2">Conversion Rate</h3>
              <p className="text-3xl font-bold">4.7%</p>
              <p className="text-sm opacity-90">+0.3% from last week</p>
            </div>
            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 rounded-lg text-white">
              <h3 className="text-lg font-semibold mb-2">Avg. Session</h3>
              <p className="text-3xl font-bold">3m 24s</p>
              <p className="text-sm opacity-90">+12s from last week</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-lg text-white">
            <h3 className="text-lg font-semibold mb-2">Customer Lifetime Value</h3>
            <p className="text-3xl font-bold">$1,247</p>
            <p className="text-sm opacity-90">+$87 from last month</p>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <DataTable data={tableData} />

      {/* Footer Info */}
      <div className="text-center text-sm text-muted-foreground py-8 border-t">
        <p>ADmyBRAND Insights Dashboard - Powered by Next.js & AI Analytics</p>
        <p className="mt-1">Real-time data simulation • Responsive design • Export capabilities</p>
      </div>
    </div>
  );
}