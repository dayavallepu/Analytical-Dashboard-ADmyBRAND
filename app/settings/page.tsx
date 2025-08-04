'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Database,
  Palette,
  Download
} from 'lucide-react';
import { exportToCSV } from '@/lib/utils/formatters';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [settings, setSettings] = React.useState({
    notifications: {
      email: true,
      push: false,
      reports: true,
      alerts: true
    },
    dashboard: {
      autoRefresh: true,
      refreshInterval: 30,
      showAnimations: true,
      compactMode: false
    },
    exports: {
      defaultFormat: 'csv',
      includeCharts: true,
      scheduledReports: false
    }
  });

  const [profile, setProfile] = React.useState({
    name: 'Marketing Manager',
    email: 'manager@admybrand.com',
    company: 'ADmyBRAND Agency'
  });

  const handleProfileUpdate = () => {
    toast.success('Profile updated successfully!');
  };

  const handleManageAPIKeys = () => {
    toast.info('API key management feature coming soon!');
  };

  const handleExportData = () => {
    toast.success('Exporting your data...');
    
    // Create comprehensive user data export
    const userData = {
      profile: profile,
      settings: settings,
      exportDate: new Date().toISOString(),
      dataRetentionInfo: 'Data retained for 12 months as per privacy policy'
    };
    
    // Convert to CSV format
    const csvData = [
      {
        section: 'Profile',
        key: 'Name',
        value: profile.name
      },
      {
        section: 'Profile',
        key: 'Email',
        value: profile.email
      },
      {
        section: 'Profile',
        key: 'Company',
        value: profile.company
      },
      {
        section: 'Settings',
        key: 'Email Notifications',
        value: settings.notifications.email ? 'Enabled' : 'Disabled'
      },
      {
        section: 'Settings',
        key: 'Push Notifications',
        value: settings.notifications.push ? 'Enabled' : 'Disabled'
      },
      {
        section: 'Settings',
        key: 'Auto Refresh',
        value: settings.dashboard.autoRefresh ? 'Enabled' : 'Disabled'
      },
      {
        section: 'Settings',
        key: 'Refresh Interval',
        value: `${settings.dashboard.refreshInterval} seconds`
      },
      {
        section: 'Export Info',
        key: 'Export Date',
        value: new Date().toLocaleString()
      }
    ];
    
    exportToCSV(csvData, 'admybrand-user-data-export');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Customize your dashboard experience and manage your account preferences
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                placeholder="John Doe" 
                value={profile.name}
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="john@admybrand.com" 
                value={profile.email}
                onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input 
                id="company" 
                placeholder="ADmyBRAND" 
                value={profile.company}
                onChange={(e) => setProfile(prev => ({ ...prev, company: e.target.value }))}
              />
            </div>
            <Button className="w-full" onClick={handleProfileUpdate}>
              Update Profile
            </Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <p className="text-xs text-muted-foreground">Receive updates via email</p>
              </div>
              <Switch 
                checked={settings.notifications.email}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    notifications: { ...prev.notifications, email: checked }
                  }))
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Push Notifications</Label>
                <p className="text-xs text-muted-foreground">Browser notifications</p>
              </div>
              <Switch 
                checked={settings.notifications.push}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    notifications: { ...prev.notifications, push: checked }
                  }))
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Weekly Reports</Label>
                <p className="text-xs text-muted-foreground">Automated weekly summaries</p>
              </div>
              <Switch 
                checked={settings.notifications.reports}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    notifications: { ...prev.notifications, reports: checked }
                  }))
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Performance Alerts</Label>
                <p className="text-xs text-muted-foreground">Alerts for significant changes</p>
              </div>
              <Switch 
                checked={settings.notifications.alerts}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    notifications: { ...prev.notifications, alerts: checked }
                  }))
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Dashboard Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Dashboard
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Theme</Label>
                <p className="text-xs text-muted-foreground">Switch between light and dark</p>
              </div>
              <ThemeToggle />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto Refresh</Label>
                <p className="text-xs text-muted-foreground">Automatically update data</p>
              </div>
              <Switch 
                checked={settings.dashboard.autoRefresh}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    dashboard: { ...prev.dashboard, autoRefresh: checked }
                  }))
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Animations</Label>
                <p className="text-xs text-muted-foreground">Enable smooth animations</p>
              </div>
              <Switch 
                checked={settings.dashboard.showAnimations}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    dashboard: { ...prev.dashboard, showAnimations: checked }
                  }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="refresh-interval">Refresh Interval (seconds)</Label>
              <Input 
                id="refresh-interval" 
                type="number" 
                value={settings.dashboard.refreshInterval}
                onChange={(e) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    dashboard: { ...prev.dashboard, refreshInterval: parseInt(e.target.value) }
                  }))
                }
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data & Export Settings */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Include Charts in Exports</Label>
                <p className="text-xs text-muted-foreground">Add visualizations to reports</p>
              </div>
              <Switch 
                checked={settings.exports.includeCharts}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    exports: { ...prev.exports, includeCharts: checked }
                  }))
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Scheduled Reports</Label>
                <p className="text-xs text-muted-foreground">Automatically send reports</p>
              </div>
              <Switch 
                checked={settings.exports.scheduledReports}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ 
                    ...prev, 
                    exports: { ...prev.exports, scheduledReports: checked }
                  }))
                }
              />
            </div>

            <Button className="w-full">Save Export Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Data Retention</Label>
              <p className="text-sm text-muted-foreground">
                Your data is stored securely and retained for 12 months. 
                You can request data deletion at any time.
              </p>
            </div>
            
            <div className="space-y-2">
              <Label>API Access</Label>
              <p className="text-sm text-muted-foreground">
                Generate API keys to integrate with external tools and services.
              </p>
              <Button variant="outline" className="w-full" onClick={handleManageAPIKeys}>
                Manage API Keys
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Export Data</Label>
              <p className="text-sm text-muted-foreground">
                Download all your data in JSON format for backup or migration.
              </p>
              <Button variant="outline" className="w-full" onClick={handleExportData}>
                <Database className="h-4 w-4 mr-2" />
                Export All Data
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}