'use client';

import { useState, useEffect, useCallback } from 'react';
import { MetricData, ChartDataPoint } from '@/lib/types';
import { updateMetrics, updateChartData } from '@/lib/data/mockData';

export function useRealtimeData(initialMetrics: MetricData[], initialChartData: ChartDataPoint[]) {
  const [metrics, setMetrics] = useState<MetricData[]>(initialMetrics);
  const [chartData, setChartData] = useState<ChartDataPoint[]>(initialChartData);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const updateData = useCallback(() => {
    setIsUpdating(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setMetrics(prev => updateMetrics(prev));
      setChartData(prev => updateChartData(prev));
      setLastUpdated(new Date());
      setIsUpdating(false);
    }, 500);
  }, []);

  useEffect(() => {
    // Update data every 30 seconds
    const interval = setInterval(updateData, 30000);
    
    return () => clearInterval(interval);
  }, [updateData]);

  return {
    metrics,
    chartData,
    isUpdating,
    lastUpdated,
    updateData
  };
}