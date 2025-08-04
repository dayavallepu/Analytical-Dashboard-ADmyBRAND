'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MetricData } from '@/lib/types';
import { formatCurrency, formatNumber, formatPercentage, formatChange, getChangeColor } from '@/lib/utils/formatters';
import { TrendingUp, TrendingDown, DollarSign, Users, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricsCardProps {
  metric: MetricData;
  className?: string;
}

const iconMap = {
  DollarSign,
  Users,
  Target,
  TrendingUp
};

export function MetricsCard({ metric, className }: MetricsCardProps) {
  const formatValue = (value: number, format: string) => {
    switch (format) {
      case 'currency':
        return formatCurrency(value);
      case 'percentage':
        return formatPercentage(value);
      default:
        return formatNumber(value);
    }
  };

  const Icon = iconMap[metric.icon as keyof typeof iconMap] || TrendingUp;
  const ChangeIcon = metric.change >= 0 ? TrendingUp : TrendingDown;
  const changeColor = getChangeColor(metric.change, metric.changeType);

  return (
    <Card className={cn('transition-all duration-200 hover:shadow-md hover:scale-[1.02]', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {metric.title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {formatValue(metric.value, metric.format)}
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
          <ChangeIcon className={cn('h-3 w-3', changeColor)} />
          <span className={changeColor}>
            {formatChange(metric.change)}
          </span>
          <span>from last month</span>
        </div>
        {metric.target && (
          <div className="mt-2">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>Progress to target</span>
              <span>{Math.round((metric.value / metric.target) * 100)}%</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-1.5">
              <div 
                className="bg-primary h-1.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${Math.min((metric.value / metric.target) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}