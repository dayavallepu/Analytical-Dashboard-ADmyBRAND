'use client';

import React from 'react';
import { DataTable } from '@/components/tables/data-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { generateTableData } from '@/lib/data/mockData';
import { formatCurrency, formatPercentage } from '@/lib/utils/formatters';
import { exportToCSV, generateFullReport } from '@/lib/utils/formatters';
import { FileText, Download, TrendingUp, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ReportsPage() {
  const [tableData] = React.useState(generateTableData());

  const reportSummary = {
    totalCampaigns: tableData.length,
    activeCampaigns: tableData.filter(row => row.status === 'active').length,
    totalRevenue: tableData.reduce((sum, row) => sum + row.revenue, 0),
    totalCost: tableData.reduce((sum, row) => sum + row.cost, 0),
    averageROI: tableData.reduce((sum, row) => sum + row.roi, 0) / tableData.length,
    totalConversions: tableData.reduce((sum, row) => sum + row.conversions, 0)
  };

  const handleExportAll = () => {
    toast.success('Exporting all data...');
    // Export the table data as CSV
    exportToCSV(tableData, 'admybrand-insights-all-campaigns');
  };

  const handleGenerateReport = () => {
    toast.success('Generating comprehensive report...');
    setTimeout(() => {
      generateFullReport();
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campaign Reports</h1>
          <p className="text-muted-foreground">
            Comprehensive campaign performance data with advanced filtering and export options
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportAll}>
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
          <Button onClick={handleGenerateReport}>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Report Summary */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Campaigns
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportSummary.totalCampaigns}</div>
            <p className="text-xs text-muted-foreground">
              {reportSummary.activeCampaigns} currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(reportSummary.totalRevenue)}</div>
            <p className="text-xs text-emerald-600">
              Profit: {formatCurrency(reportSummary.totalRevenue - reportSummary.totalCost)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average ROI
            </CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(reportSummary.averageROI)}</div>
            <p className="text-xs text-muted-foreground">
              Across all campaigns
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Conversions
            </CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportSummary.totalConversions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              This reporting period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Data Table */}
      <DataTable data={tableData} />

      {/* Additional Report Insights */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tableData
                .filter(row => row.status === 'active')
                .sort((a, b) => b.roi - a.roi)
                .slice(0, 5)
                .map((campaign, index) => (
                  <div key={campaign.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <h4 className="font-medium">{campaign.campaign}</h4>
                      <p className="text-sm text-muted-foreground">{campaign.channel}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-emerald-600">{formatPercentage(campaign.roi)}</p>
                      <p className="text-xs text-muted-foreground">ROI</p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Channel Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.from(new Set(tableData.map(row => row.channel)))
                .map(channel => {
                  const channelData = tableData.filter(row => row.channel === channel);
                  const totalRevenue = channelData.reduce((sum, row) => sum + row.revenue, 0);
                  const totalCost = channelData.reduce((sum, row) => sum + row.cost, 0);
                  const roi = ((totalRevenue - totalCost) / totalCost) * 100;
                  
                  return (
                    <div key={channel} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{channel}</h4>
                        <p className="text-sm text-muted-foreground">{channelData.length} campaigns</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(totalRevenue)}</p>
                        <p className={`text-xs ${roi >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                          {formatPercentage(roi)} ROI
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}