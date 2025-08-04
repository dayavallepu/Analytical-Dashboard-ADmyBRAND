'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RevenueChart } from '@/components/charts/revenue-chart';
import { PerformanceChart } from '@/components/charts/performance-chart';
import { generateChartData } from '@/lib/data/mockData';
import { formatCurrency, formatPercentage } from '@/lib/utils/formatters';
import { generateFullReport } from '@/lib/utils/formatters';
import { TrendingUp, Users, Target, DollarSign, Eye, Clock, FileText } from 'lucide-react';
import { toast } from 'sonner';

export default function AnalyticsPage() {
  const [chartData] = React.useState(generateChartData());

  const advancedMetrics = [
    {
      title: 'Customer Acquisition Cost',
      value: '$87.50',
      change: '-12.3%',
      changeType: 'positive',
      icon: DollarSign,
      description: 'Average cost to acquire one customer'
    },
    {
      title: 'Customer Lifetime Value',
      value: '$1,247',
      change: '+8.7%',
      changeType: 'positive',
      icon: TrendingUp,
      description: 'Predicted revenue per customer'
    },
    {
      title: 'Bounce Rate',
      value: '23.4%',
      change: '-5.2%',
      changeType: 'positive',
      icon: Eye,
      description: 'Visitors who leave after viewing one page'
    },
    {
      title: 'Avg. Session Duration',
      value: '3m 24s',
      change: '+18.5%',
      changeType: 'positive',
      icon: Clock,
      description: 'Average time spent per session'
    },
    {
      title: 'Return Visitor Rate',
      value: '34.8%',
      change: '+2.1%',
      changeType: 'positive',
      icon: Users,
      description: 'Percentage of returning visitors'
    },
    {
      title: 'Goal Completion Rate',
      value: '12.7%',
      change: '+4.3%',
      changeType: 'positive',
      icon: Target,
      description: 'Visitors who complete defined goals'
    }
  ];

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'generate-report':
        toast.success('Generating comprehensive report...');
        setTimeout(() => {
          generateFullReport();
        }, 1000);
        break;
      case 'set-goals':
        toast.info('Goal setting feature coming soon!');
        break;
      case 'audience-analysis':
        toast.info('Audience analysis feature coming soon!');
        break;
      case 'forecast-trends':
        toast.info('Trend forecasting feature coming soon!');
        break;
      default:
        toast.info('Feature coming soon!');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Advanced Analytics</h1>
        <p className="text-muted-foreground">
          Deep dive into your marketing performance with detailed insights and trends
        </p>
      </div>

      {/* Advanced Metrics Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {advancedMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="transition-all duration-200 hover:shadow-md hover:scale-[1.02]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-1">{metric.value}</div>
                <div className="flex items-center gap-2 text-xs mb-2">
                  <TrendingUp className="h-3 w-3 text-emerald-600" />
                  <span className="text-emerald-600 font-medium">{metric.change}</span>
                  <span className="text-muted-foreground">vs last period</span>
                </div>
                <p className="text-xs text-muted-foreground">{metric.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Detailed Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart data={chartData} />
        <PerformanceChart data={chartData} />
      </div>

      {/* Performance Insights */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100">Revenue Growth</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Your revenue has increased by 12.5% this month, primarily driven by improved conversion rates in paid advertising campaigns.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-emerald-50 dark:bg-emerald-950 rounded-lg">
                <div className="h-8 w-8 bg-emerald-500 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-emerald-900 dark:text-emerald-100">User Engagement</h4>
                  <p className="text-sm text-emerald-700 dark:text-emerald-300">
                    Active user count is up 8.2% with improved session duration, indicating better content quality and user experience.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
                <div className="h-8 w-8 bg-orange-500 rounded-full flex items-center justify-center">
                  <Target className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-orange-900 dark:text-orange-100">Optimization Opportunity</h4>
                  <p className="text-sm text-orange-700 dark:text-orange-300">
                    Conversion rate declined by 2.1%. Consider A/B testing landing pages and optimizing call-to-action placement.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => handleQuickAction('generate-report')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => handleQuickAction('set-goals')}
            >
              <Target className="h-4 w-4 mr-2" />
              Set New Goals
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => handleQuickAction('audience-analysis')}
            >
              <Users className="h-4 w-4 mr-2" />
              Audience Analysis
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => handleQuickAction('forecast-trends')}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Forecast Trends
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}