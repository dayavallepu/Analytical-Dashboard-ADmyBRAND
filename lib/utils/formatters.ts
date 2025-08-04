export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatNumber = (value: number): string => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toLocaleString();
};

export const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

export const formatChange = (change: number): string => {
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change.toFixed(1)}%`;
};

export const getChangeColor = (change: number, type: 'increase' | 'decrease'): string => {
  if (type === 'increase') {
    return change >= 0 ? 'text-emerald-600' : 'text-red-500';
  } else {
    return change >= 0 ? 'text-red-500' : 'text-emerald-600';
  }
};

export const exportToCSV = (data: any[], filename: string): void => {
  if (data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        return typeof value === 'string' && value.includes(',') 
          ? `"${value}"` 
          : value;
      }).join(',')
    )
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const generatePDF = async (elementId: string, filename: string): Promise<void> => {
  // Simple PDF generation using browser's print functionality
  const element = document.getElementById(elementId);
  if (!element) return;
  
  // Create a new window with the content for PDF generation
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    const currentDate = new Date().toLocaleDateString();
    printWindow.document.write(`
      <html>
        <head>
          <title>${filename}</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              margin: 20px; 
              color: #333;
              line-height: 1.6;
            }
            .header {
              text-align: center;
              border-bottom: 2px solid #3B82F6;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .header h1 {
              color: #3B82F6;
              margin: 0;
            }
            .date {
              color: #666;
              font-size: 14px;
              margin-top: 10px;
            }
            .no-print { display: none; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            @media print {
              body { margin: 0; }
              .no-print { display: none !important; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>ADmyBRAND Insights Report</h1>
            <div class="date">Generated on: ${currentDate}</div>
          </div>
          ${element.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    
    // Wait for content to load then print
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  }
};

export const generateFullReport = async (): Promise<void> => {
  // Create a comprehensive report with all dashboard data
  const reportData = {
    generatedAt: new Date().toISOString(),
    metrics: {
      totalRevenue: 2456789,
      activeUsers: 45678,
      conversions: 3245,
      growthRate: 23.7
    },
    summary: 'This report contains comprehensive analytics data from ADmyBRAND Insights dashboard.'
  };

  // Create a new window for the full report
  const reportWindow = window.open('', '_blank');
  if (reportWindow) {
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();
    
    reportWindow.document.write(`
      <html>
        <head>
          <title>ADmyBRAND Insights - Full Report</title>
          <style>
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              margin: 0; 
              padding: 40px;
              color: #333;
              line-height: 1.6;
              background: #f8f9fa;
            }
            .container {
              max-width: 800px;
              margin: 0 auto;
              background: white;
              padding: 40px;
              border-radius: 8px;
              box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .header {
              text-align: center;
              border-bottom: 3px solid #3B82F6;
              padding-bottom: 30px;
              margin-bottom: 40px;
            }
            .header h1 {
              color: #3B82F6;
              margin: 0;
              font-size: 2.5em;
            }
            .header .subtitle {
              color: #666;
              font-size: 1.2em;
              margin-top: 10px;
            }
            .date-info {
              color: #888;
              font-size: 14px;
              margin-top: 15px;
            }
            .metrics-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 20px;
              margin: 30px 0;
            }
            .metric-card {
              background: #f8f9fa;
              padding: 20px;
              border-radius: 8px;
              border-left: 4px solid #3B82F6;
            }
            .metric-title {
              font-size: 14px;
              color: #666;
              margin-bottom: 5px;
            }
            .metric-value {
              font-size: 24px;
              font-weight: bold;
              color: #333;
            }
            .section {
              margin: 40px 0;
            }
            .section h2 {
              color: #3B82F6;
              border-bottom: 2px solid #e9ecef;
              padding-bottom: 10px;
            }
            .footer {
              text-align: center;
              margin-top: 50px;
              padding-top: 30px;
              border-top: 1px solid #e9ecef;
              color: #666;
              font-size: 14px;
            }
            @media print {
              body { background: white; }
              .container { box-shadow: none; }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>ADmyBRAND Insights</h1>
              <div class="subtitle">Comprehensive Analytics Report</div>
              <div class="date-info">
                Generated on: ${currentDate} at ${currentTime}
              </div>
            </div>
            
            <div class="section">
              <h2>Executive Summary</h2>
              <p>This comprehensive report provides detailed insights into your marketing performance, including revenue trends, user engagement metrics, and conversion analytics. The data presented reflects the current state of your digital marketing campaigns and provides actionable insights for optimization.</p>
            </div>
            
            <div class="section">
              <h2>Key Performance Indicators</h2>
              <div class="metrics-grid">
                <div class="metric-card">
                  <div class="metric-title">Total Revenue</div>
                  <div class="metric-value">$2,456,789</div>
                </div>
                <div class="metric-card">
                  <div class="metric-title">Active Users</div>
                  <div class="metric-value">45,678</div>
                </div>
                <div class="metric-card">
                  <div class="metric-title">Conversions</div>
                  <div class="metric-value">3,245</div>
                </div>
                <div class="metric-card">
                  <div class="metric-title">Growth Rate</div>
                  <div class="metric-value">23.7%</div>
                </div>
              </div>
            </div>
            
            <div class="section">
              <h2>Traffic Sources Analysis</h2>
              <ul>
                <li><strong>Organic Search:</strong> 45.2% (+12.3% change)</li>
                <li><strong>Paid Advertising:</strong> 28.7% (+8.7% change)</li>
                <li><strong>Social Media:</strong> 15.8% (-2.1% change)</li>
                <li><strong>Direct Traffic:</strong> 10.3% (+5.2% change)</li>
              </ul>
            </div>
            
            <div class="section">
              <h2>Recommendations</h2>
              <ol>
                <li><strong>Optimize Organic Search:</strong> Continue investing in SEO as it shows the highest growth rate.</li>
                <li><strong>Improve Social Media:</strong> Address the decline in social media traffic through enhanced content strategy.</li>
                <li><strong>Scale Paid Advertising:</strong> Increase budget allocation to paid channels showing positive ROI.</li>
                <li><strong>Enhance User Experience:</strong> Focus on conversion rate optimization to maximize existing traffic.</li>
              </ol>
            </div>
            
            <div class="footer">
              <p>This report was automatically generated by ADmyBRAND Insights</p>
              <p>For questions or support, contact your analytics team</p>
            </div>
          </div>
        </body>
      </html>
    `);
    reportWindow.document.close();
    
    // Auto-print after a short delay
    setTimeout(() => {
      if (confirm('Would you like to print this report?')) {
        reportWindow.print();
      }
    }, 1000);
  }
};