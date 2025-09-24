import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Settings, Database, Bell, Shield, Palette, Clock, Users, BarChart3, Save, RefreshCw, AlertTriangle, CheckCircle, Mail, Key, HardDrive, UserPlus } from 'lucide-react';

const systemStatus = [
  { service: 'Database Connection', status: 'healthy', response: '45ms', uptime: '99.9%' },
  { service: 'Authentication Service', status: 'healthy', response: '120ms', uptime: '99.8%' },
  { service: 'Data Integration', status: 'warning', response: '2.3s', uptime: '98.5%' },
  { service: 'Report Generation', status: 'healthy', response: '890ms', uptime: '99.7%' },
  { service: 'Notification Service', status: 'healthy', response: '67ms', uptime: '99.9%' }
];

const kpiSettings = [
  { id: 'attendance_threshold', name: 'Threshold Kehadiran Minimum', value: 90, unit: '%', category: 'attendance' },
  { id: 'productivity_target', name: 'Target Produktivitas', value: 80, unit: '%', category: 'productivity' },
  { id: 'task_completion_goal', name: 'Goal Task Completion', value: 95, unit: '%', category: 'tasks' },
  { id: 'overtime_limit', name: 'Batas Overtime per Bulan', value: 20, unit: 'jam', category: 'attendance' },
  { id: 'leave_balance_alert', name: 'Alert Sisa Cuti Minimum', value: 5, unit: 'hari', category: 'attendance' }
];

const getStatusBadge = (status) => {
  switch (status) {
    case 'healthy':
      return <Badge variant="default" className="bg-chart-2/10 text-chart-2"><CheckCircle className="h-3 w-3 mr-1" />Healthy</Badge>;
    case 'warning':
      return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800"><AlertTriangle className="h-3 w-3 mr-1" />Warning</Badge>;
    case 'error':
      return <Badge variant="destructive"><AlertTriangle className="h-3 w-3 mr-1" />Error</Badge>;
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
};

const EISSystemSettings = () => {
  const [settings, setSettings] = useState({
    company_name: 'PT. Executive Information Systems',
    timezone: 'Asia/Jakarta',
    date_format: 'DD/MM/YYYY',
    currency: 'IDR',
    work_hours_start: '08:00',
    work_hours_end: '17:00',
    weekend_days: ['saturday', 'sunday'],
    auto_backup: true,
    email_notifications: true,
    slack_integration: false,
    dark_mode: false,
    data_retention_days: 30,
    session_timeout_minutes: 60,
    two_factor_auth: false
  });

  const [emailSettings, setEmailSettings] = useState({
    smtp_server: 'mail.company.com',
    smtp_port: 587,
    smtp_username: 'eis@company.com',
    smtp_password: '********',
    sender_name: 'EIS System',
    daily_reports: true,
    alert_notifications: true,
    system_updates: true
  });

  const [kpiValues, setKpiValues] = useState(kpiSettings);

  const handleSettingChange = (key, value) => setSettings(prev => ({ ...prev, [key]: value }));
  const handleEmailSettingChange = (key, value) => setEmailSettings(prev => ({ ...prev, [key]: value }));
  const handleKpiChange = (id, value) => {
    setKpiValues(prev => prev.map(kpi => kpi.id === id ? { ...kpi, value: parseInt(value, 10) } : kpi));
  };
  const handleSaveSettings = () => console.log('Saving settings:', settings);
  const handleTestEmail = () => console.log('Testing email configuration');
  const handleBackupNow = () => console.log('Triggering manual backup');
  const handleSystemReset = () => console.log('System reset requested');
  const handleSaveKpi = () => console.log('Saving KPI settings:', kpiValues);
  const handleResetKpi = () => setKpiValues(kpiSettings);

  return (
    <div className="p-6 bg-dashboard-bg min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Pengaturan Sistem</h1>
        <p className="text-muted-foreground mt-2">Konfigurasi sistem, KPI dashboard, dan pengaturan lainnya</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="kpi">KPI Settings</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
          <TabsTrigger value="backup">Backup</TabsTrigger>
        </TabsList>

        {/* General Settings Tab */}
        <TabsContent value="general" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Pengaturan Umum</CardTitle>
              <CardDescription>Konfigurasi dasar sistem EIS</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="company_name">Nama Perusahaan</Label>
                  <Input id="company_name" value={settings.company_name} onChange={(e) => handleSettingChange('company_name', e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select value={settings.timezone} onValueChange={(value) => handleSettingChange('timezone', value)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Jakarta">Asia/Jakarta (WIB)</SelectItem>
                      <SelectItem value="Asia/Makassar">Asia/Makassar (WITA)</SelectItem>
                      <SelectItem value="Asia/Jayapura">Asia/Jayapura (WIT)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="date_format">Format Tanggal</Label>
                  <Select value={settings.date_format} onValueChange={(value) => handleSettingChange('date_format', value)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="currency">Mata Uang</Label>
                  <Select value={settings.currency} onValueChange={(value) => handleSettingChange('currency', value)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IDR">IDR (Rupiah)</SelectItem>
                      <SelectItem value="USD">USD (Dollar)</SelectItem>
                      <SelectItem value="EUR">EUR (Euro)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Separator />
              <div>
                <h3 className="text-lg font-medium mb-4">Jam Kerja</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="work_start">Jam Mulai</Label>
                    <Input id="work_start" type="time" value={settings.work_hours_start} onChange={(e) => handleSettingChange('work_hours_start', e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor="work_end">Jam Selesai</Label>
                    <Input id="work_end" type="time" value={settings.work_hours_end} onChange={(e) => handleSettingChange('work_hours_end', e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSaveSettings}><Save className="h-4 w-4 mr-2" />Simpan Pengaturan</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* KPI Settings Tab */}
        <TabsContent value="kpi" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Konfigurasi KPI Dashboard</CardTitle>
              <CardDescription>Atur threshold dan target untuk setiap metrik KPI</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {kpiValues.map((kpi) => (
                  <div key={kpi.id} className="flex items-center justify-between p-4 border rounded-lg bg-background/50">
                    <div className="flex-1">
                      <h4 className="font-medium">{kpi.name}</h4>
                      <p className="text-sm text-muted-foreground capitalize">{kpi.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input type="number" value={kpi.value} className="w-20 text-center" onChange={(e) => handleKpiChange(kpi.id, e.target.value)} />
                      <span className="text-sm text-muted-foreground min-w-[40px]">{kpi.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-6" />
              <div className="flex justify-between">
                <Button variant="outline" onClick={handleResetKpi}>Reset ke Default</Button>
                <Button onClick={handleSaveKpi}><Save className="h-4 w-4 mr-2" />Simpan KPI Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Notifikasi</CardTitle>
              <CardDescription>Konfigurasi notifikasi email dan integrasi sistem</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Kirim notifikasi via email</p>
                </div>
                <Switch checked={settings.email_notifications} onCheckedChange={(value) => handleSettingChange('email_notifications', value)} />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Slack Integration</Label>
                  <p className="text-sm text-muted-foreground">Integrasi dengan Slack workspace</p>
                </div>
                <Switch checked={settings.slack_integration} onCheckedChange={(value) => handleSettingChange('slack_integration', value)} />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Konfigurasi Email SMTP</CardTitle>
              <CardDescription>Masukkan detail server SMTP untuk pengiriman email</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="smtp-server">SMTP Server</Label>
                  <Input id="smtp-server" value={emailSettings.smtp_server} onChange={e => handleEmailSettingChange('smtp_server', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtp-port">SMTP Port</Label>
                  <Input id="smtp-port" type="number" value={emailSettings.smtp_port} onChange={e => handleEmailSettingChange('smtp_port', e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input id="username" value={emailSettings.smtp_username} onChange={e => handleEmailSettingChange('smtp_username', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" value={emailSettings.smtp_password} onChange={e => handleEmailSettingChange('smtp_password', e.target.value)} />
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={handleTestEmail}>
                  <Mail className="h-4 w-4 mr-2" />
                  Test Email
                </Button>
                <Button onClick={handleSaveSettings}>
                  <Save className="h-4 w-4 mr-2" />
                  Simpan Email Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Keamanan</CardTitle>
              <CardDescription>Kelola otentikasi dan kebijakan keamanan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Autentikasi Dua Faktor (2FA)</Label>
                  <p className="text-sm text-muted-foreground">Tambahkan lapisan keamanan ekstra saat login</p>
                </div>
                <Switch checked={settings.two_factor_auth} onCheckedChange={(value) => handleSettingChange('two_factor_auth', value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="session_timeout">Batas Waktu Sesi</Label>
                <div className="flex items-center gap-2">
                  <Input id="session_timeout" type="number" className="w-20" value={settings.session_timeout_minutes} onChange={(e) => handleSettingChange('session_timeout_minutes', e.target.value)} />
                  <span className="text-sm text-muted-foreground">menit</span>
                </div>
              </div>
              <Button variant="destructive" className="mt-4">
                <Key className="h-4 w-4 mr-2" />
                Reset Semua Password
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Status Sistem</CardTitle>
              <CardDescription>Informasi performa dan status layanan utama</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemStatus.map((statusItem, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg bg-background/50">
                    <div className="flex-1">
                      <h4 className="font-medium">{statusItem.service}</h4>
                      <p className="text-sm text-muted-foreground">Response: {statusItem.response} &bull; Uptime: {statusItem.uptime}</p>
                    </div>
                    {getStatusBadge(statusItem.status)}
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-4">
                <Button variant="outline"><RefreshCw className="h-4 w-4 mr-2" />Refresh Status</Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Manajemen Cache</CardTitle>
              <CardDescription>Hapus data cache untuk memuat data terbaru</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                <Database className="h-4 w-4 mr-2" />
                Hapus Cache Sistem
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Backup Tab */}
        <TabsContent value="backup" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Backup</CardTitle>
              <CardDescription>Kelola backup data sistem</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Backup Otomatis</Label>
                  <p className="text-sm text-muted-foreground">Jalankan backup data secara otomatis setiap 24 jam</p>
                </div>
                <Switch checked={settings.auto_backup} onCheckedChange={(value) => handleSettingChange('auto_backup', value)} />
              </div>
              <Separator />
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
                <div className="space-y-1">
                  <Label>Backup Manual</Label>
                  <p className="text-sm text-muted-foreground">Buat backup data saat ini secara manual</p>
                </div>
                <Button onClick={handleBackupNow}>
                  <HardDrive className="h-4 w-4 mr-2" />
                  Backup Sekarang
                </Button>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="retention">Data Retention</Label>
                <div className="flex items-center gap-2">
                  <Input id="retention" type="number" className="w-20" value={settings.data_retention_days} onChange={(e) => handleSettingChange('data_retention_days', e.target.value)} />
                  <span className="text-sm text-muted-foreground">hari</span>
                </div>
                <p className="text-xs text-muted-foreground">Data akan dihapus permanen setelah periode retensi ini</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Reset Sistem</CardTitle>
              <CardDescription>Tindakan ini tidak dapat dibatalkan</CardDescription>
            </CardHeader>
            <CardContent>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Reset Sistem
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Anda yakin ingin mereset sistem?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Tindakan ini akan menghapus semua data dan mengembalikan sistem ke pengaturan awal. Ini tidak dapat dibatalkan.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Batal</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSystemReset}>Reset</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EISSystemSettings;