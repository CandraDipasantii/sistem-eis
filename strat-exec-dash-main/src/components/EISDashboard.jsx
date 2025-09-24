import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import KPICard from './KPICard';
import { 
  Calendar, Clock, Users, TrendingUp, CheckCircle, AlertTriangle, FileText, Plane
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// =====================
// DUMMY DATA
// =====================
const attendanceData = [
  { name: 'Jan', hadir: 95, izin: 3, cuti: 2 },
  { name: 'Feb', hadir: 91, izin: 6, cuti: 4 },
  { name: 'Mar', hadir: 92, izin: 2, cuti: 3 },
  { name: 'Apr', hadir: 88, izin: 5, cuti: 6 },
  { name: 'May', hadir: 91, izin: 4, cuti: 2 },
  { name: 'Jun', hadir: 96, izin: 2, cuti: 1 },
];

const divisionData = [
  { name: 'IT', productivity: 88, attendance: 92 },
  { name: 'HR', productivity: 85, attendance: 91 },
  { name: 'Finance', productivity: 92, attendance: 93 },
  { name: 'Marketing', productivity: 80, attendance: 87 },
  { name: 'Operations', productivity: 95, attendance: 98 },
];

const taskStatusData = [
  { name: 'Selesai', value: 60, color: '#10b981' },
  { name: 'Progress', value: 25, color: '#f59e0b' },
  { name: 'Tertunda', value: 15, color: '#ef4444' },
];

// =====================
// COMPONENT
// =====================
const EISDashboard = () => {
  return (
    <div className="p-6 space-y-6 bg-dashboard-bg min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Eksekutif</h1>
          <p className="text-muted-foreground mt-1">
            Ringkasan KPI Strategis dan Analisis Kinerja SDM
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Update Terakhir</div>
          <div className="text-sm font-semibold">{new Date().toLocaleString('id-ID')}</div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Tingkat Kehadiran"
          value={94.5}
          unit="%"
          trend="up"
          trendValue="+2.3%"
          status="excellent"
          icon={<Calendar className="w-4 h-4" />}
          description="Rata-rata kehadiran karyawan bulan ini"
        />
        <KPICard
          title="Rata-rata Jam Kerja"
          value={8.2}
          unit="jam/hari"
          trend="neutral"
          trendValue="0%"
          status="good"
          icon={<Clock className="w-4 h-4" />}
          description="Jam kerja efektif per karyawan"
        />
        <KPICard
          title="Produktivitas Tugas"
          value={89.7}
          unit="%"
          trend="up"
          trendValue="+5.2%"
          status="good"
          icon={<CheckCircle className="w-4 h-4" />}
          description="Persentase tugas diselesaikan tepat waktu"
        />
        <KPICard
          title="Tingkat SPPD"
          value={12}
          unit="karyawan"
          trend="down"
          trendValue="-3 orang"
          status="warning"
          icon={<Plane className="w-4 h-4" />}
          description="Karyawan dalam perjalanan dinas"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>Tren Kehadiran Bulanan</span>
            </CardTitle>
            <CardDescription>
              Perbandingan kehadiran, izin, dan cuti selama 6 bulan terakhir
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hadir" fill="hsl(var(--chart-2))" name="Hadir" />
                <Bar dataKey="izin" fill="hsl(var(--chart-3))" name="Izin" />
                <Bar dataKey="cuti" fill="hsl(var(--chart-5))" name="Cuti" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Task Status Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span>Status Penyelesaian Tugas</span>
            </CardTitle>
            <CardDescription>
              Distribusi status tugas karyawan saat ini
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taskStatusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name} (${value}%)`}
                >
                  {taskStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Division Performance Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-primary" />
            <span>Perbandingan Kinerja Antar Divisi</span>
          </CardTitle>
          <CardDescription>
            Produktivitas dan kehadiran per divisi untuk evaluasi strategis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={divisionData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="productivity" fill="hsl(var(--chart-1))" name="Produktivitas (%)" />
              <Bar dataKey="attendance" fill="hsl(var(--chart-2))" name="Kehadiran (%)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-primary">
          <CardContent className="p-4 flex items-center space-x-3">
            <FileText className="w-8 h-8 text-primary" />
            <div>
              <h3 className="font-semibold">Ekspor Laporan</h3>
              <p className="text-sm text-muted-foreground">Download laporan eksekutif</p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-chart-3">
          <CardContent className="p-4 flex items-center space-x-3">
            <AlertTriangle className="w-8 h-8 text-chart-3" />
            <div>
              <h3 className="font-semibold">Alert Sistem</h3>
              <p className="text-sm text-muted-foreground">3 notifikasi menunggu</p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-chart-2">
          <CardContent className="p-4 flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-chart-2" />
            <div>
              <h3 className="font-semibold">Analisis Mendalam</h3>
              <p className="text-sm text-muted-foreground">Laporan analitik lanjutan</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EISDashboard;
