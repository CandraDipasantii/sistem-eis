import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Download, FileText, Calendar as CalendarIcon, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const reportTemplates = [
  {
    id: 'executive-summary',
    name: 'Executive Summary',
    description: 'Ringkasan KPI utama untuk management',
    type: 'PDF',
    estimatedTime: '2-3 menit',
    includes: ['KPI Dashboard', 'Tren Kehadiran', 'Produktivitas', 'Perbandingan Divisi'],
  },
  {
    id: 'attendance-detail',
    name: 'Laporan Kehadiran Detail',
    description: 'Analisis mendalam kehadiran karyawan',
    type: 'Excel',
    estimatedTime: '3-5 menit',
    includes: ['Data Kehadiran Harian', 'Statistik Izin', 'Tren Bulanan', 'Breakdown per Divisi'],
  },
  {
    id: 'productivity-analysis',
    name: 'Analisis Produktivitas',
    description: 'Laporan performa task dan compliance',
    type: 'PDF',
    estimatedTime: '4-6 menit',
    includes: ['Task Completion Rate', 'Timeline Analysis', 'Division Performance', 'Trend Analysis'],
  },
  {
    id: 'custom-report',
    name: 'Laporan Kustom',
    description: 'Buat laporan sesuai kebutuhan spesifik',
    type: 'PDF/Excel',
    estimatedTime: '5-8 menit',
    includes: ['Pilihan Metrik Custom', 'Filter Lanjutan', 'Visualisasi Custom'],
  },
];

const recentExports = [
  {
    id: '1',
    name: 'Executive Summary - Q4 2024',
    type: 'PDF',
    status: 'completed',
    date: '2024-01-15 14:00',
    size: '2.4 MB',
  },
  {
    id: '2',
    name: 'Attendance Detail - December 2024',
    type: 'Excel',
    status: 'processing',
    date: '2024-01-15 14:00',
    size: '-',
  },
  {
    id: '3',
    name: 'Productivity Analysis - 2024',
    type: 'PDF',
    status: 'completed',
    date: '2024-01-15 13:00',
    size: '1.8 MB',
  },
  {
    id: '4',
    name: 'Custom Report - IT Division',
    type: 'Excel',
    status: 'failed',
    date: '2024-01-15 13:00',
    size: '-',
  },
];

const divisions = ['IT', 'HR', 'Finance', 'Marketing', 'Operations'];
const metrics = ['Kehadiran', 'Produktivitas', 'Task Compliance', 'Jam Kerja', 'SPPD'];

const EISExportReports = () => {
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [dateRange, setDateRange] = useState({ from: null, to: null });
  const [selectedDivisions, setSelectedDivisions] = useState([]);
  const [selectedMetrics, setSelectedMetrics] = useState([]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return (
          <Badge variant="default" className="flex items-center text-xs">
            <CheckCircle className="h-3 w-3 mr-1" />
            Selesai
          </Badge>
        );
      case 'processing':
        return (
          <Badge variant="secondary" className="flex items-center text-xs">
            <Clock className="h-3 w-3 mr-1" />
            Proses
          </Badge>
        );
      case 'failed':
        return (
          <Badge variant="destructive" className="flex items-center text-xs">
            <AlertCircle className="h-3 w-3 mr-1" />
            Gagal
          </Badge>
        );
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const handleDivisionChange = (division, checked) => {
    if (checked) setSelectedDivisions([...selectedDivisions, division]);
    else setSelectedDivisions(selectedDivisions.filter(d => d !== division));
  };

  const handleMetricChange = (metric, checked) => {
    if (checked) setSelectedMetrics([...selectedMetrics, metric]);
    else setSelectedMetrics(selectedMetrics.filter(m => m !== metric));
  };

  return (
    <div className="p-6 bg-dashboard-bg min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Ekspor Laporan</h1>
        <p className="text-muted-foreground mt-2">
          Generate dan unduh laporan eksekutif dalam berbagai format
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Generation */}
        <div className="lg:col-span-2 space-y-6">
          {/* Template Selection */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Pilih Template Laporan</CardTitle>
              <CardDescription>Pilih jenis laporan yang ingin di-generate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {reportTemplates.map(template => (
                <div
                  key={template.id}
                  className={cn(
                    'border rounded-lg p-4 cursor-pointer transition-colors',
                    selectedTemplate === template.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  )}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">{template.name}</h3>
                      <p className="text-sm text-muted-foreground">{template.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{template.type}</Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {template.estimatedTime}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {template.includes.map(item => (
                      <Badge key={item} variant="secondary" className="text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Configuration */}
          {selectedTemplate && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Konfigurasi Laporan</CardTitle>
                <CardDescription>Sesuaikan parameter laporan</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Date Range */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Periode Laporan</label>
                  <div className="flex gap-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-[240px] justify-start text-left font-normal',
                            !dateRange.from && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dateRange.from ? format(dateRange.from, 'PPP') : 'Pilih tanggal mulai'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={dateRange.from}
                          onSelect={date => setDateRange({ ...dateRange, from: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>

                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-[240px] justify-start text-left font-normal',
                            !dateRange.to && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dateRange.to ? format(dateRange.to, 'PPP') : 'Pilih tanggal akhir'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={dateRange.to}
                          onSelect={date => setDateRange({ ...dateRange, to: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Division Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Filter Divisi</label>
                  <div className="grid grid-cols-2 gap-3">
                    {divisions.map(division => (
                      <div key={division} className="flex items-center space-x-2">
                        <Checkbox
                          id={division}
                          checked={selectedDivisions.includes(division)}
                          onCheckedChange={checked => handleDivisionChange(division, checked)}
                        />
                        <label htmlFor={division} className="text-sm">
                          {division}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics Selection */}
                {selectedTemplate === 'custom-report' && (
                  <div>
                    <label className="text-sm font-medium mb-2 block">Pilih Metrik</label>
                    <div className="grid grid-cols-2 gap-3">
                      {metrics.map(metric => (
                        <div key={metric} className="flex items-center space-x-2">
                          <Checkbox
                            id={metric}
                            checked={selectedMetrics.includes(metric)}
                            onCheckedChange={checked => handleMetricChange(metric, checked)}
                          />
                          <label htmlFor={metric} className="text-sm">
                            {metric}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Separator />

                <div className="flex gap-3">
                  <Button className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Generate Laporan
                  </Button>
                  <Button variant="outline">Preview</Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Recent Exports */}
        <div>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Ekspor Terbaru</CardTitle>
              <CardDescription>Riwayat laporan yang telah di-generate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentExports.map(export_item => (
                <div key={export_item.id} className="border rounded-lg p-3 bg-background/50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{export_item.name}</h4>
                      <p className="text-xs text-muted-foreground">{export_item.date}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {getStatusBadge(export_item.status)}
                      <span className="text-xs text-muted-foreground">{export_item.size}</span>
                    </div>
                  </div>
                  {export_item.status === 'completed' && (
                    <Button size="sm" variant="outline" className="w-full">
                      <Download className="h-3 w-3 mr-1" />
                      Unduh
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-card border-border mt-6">
            <CardHeader>
              <CardTitle>Quick Export</CardTitle>
              <CardDescription>Generate laporan standar dengan cepat</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Summary Minggu Ini
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Kehadiran Bulan Ini
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Produktivitas Q4
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EISExportReports;