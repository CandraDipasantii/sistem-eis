import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users, TrendingUp, AlertCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ComposedChart, Area, AreaChart } from 'recharts';

const monthlyData = [
  { month: 'Jan', attendance: 95, overtime: 3, leave: 2, late: 1 },
  { month: 'Feb', attendance: 91, overtime: 6, leave: 4, late: 8 },
  { month: 'Mar', attendance: 92, overtime: 9, leave: 1, late: 7 },
  { month: 'Apr', attendance: 88, overtime: 2, leave: 3, late: 9 },
  { month: 'May', attendance: 91, overtime: 7, leave: 8, late: 1 },
  { month: 'Jun', attendance: 96, overtime: 4, leave: 7, late: 3 },
];

const divisionAttendance = [
  { division: 'IT', attendance: 92, avgHours: 8.5, lateCount: 3, leaveCount: 5 },
  { division: 'HR', attendance: 91, avgHours: 8.2, lateCount: 4, leaveCount: 6 },
  { division: 'Finance', attendance: 93, avgHours: 8.7, lateCount: 2, leaveCount: 3 },
  { division: 'Marketing', attendance: 87, avgHours: 8.1, lateCount: 7, leaveCount: 4 },
  { division: 'Operations', attendance: 98, avgHours: 8.3, lateCount: 1, leaveCount: 2 },
];

const dailyPattern = [
  { day: 'Senin', checkIn: 8.9, checkOut: 17.2, avgHours: 8.4 },
  { day: 'Selasa', checkIn: 8.7, checkOut: 17.1, avgHours: 8.2 },
  { day: 'Rabu', checkIn: 9.0, checkOut: 18.0, avgHours: 9.0 },
  { day: 'Kamis', checkIn: 8.9, checkOut: 17.3, avgHours: 8.4 },
  { day: 'Jumat', checkIn: 8.5, checkOut: 16.8, avgHours: 7.7 },
];


const EISAttendance = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedDivision, setSelectedDivision] = useState('all');

  const getAttendanceStatus = (rate) => {
    if (rate >= 95) return { status: 'Excellent', color: 'bg-kpi-excellent' };
    if (rate >= 90) return { status: 'Good', color: 'bg-kpi-good' };
    if (rate >= 85) return { status: 'Warning', color: 'bg-kpi-warning' };
    return { status: 'Critical', color: 'bg-kpi-critical' };
  };

  return (
    <div className="p-6 space-y-6 bg-dashboard-bg min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analisis Kehadiran</h1>
          <p className="text-muted-foreground mt-1">
            Tren absensi, jam kerja, dan pola kehadiran karyawan
          </p>
        </div>
        <div className="flex space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Pilih Periode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">1 Bulan</SelectItem>
              <SelectItem value="3months">3 Bulan</SelectItem>
              <SelectItem value="6months">6 Bulan</SelectItem>
              <SelectItem value="1year">1 Tahun</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDivision} onValueChange={setSelectedDivision}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Pilih Divisi" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Divisi</SelectItem>
              <SelectItem value="it">IT</SelectItem>
              <SelectItem value="hr">HR</SelectItem>
              <SelectItem value="finance">Finance</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="operations">Operations</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards - Grid Layout Horizontal */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Kehadiran Rata-rata
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.7%</div>
            <p className="text-xs text-muted-foreground">+2.3% dari periode sebelumnya</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-chart-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              Jam Kerja Rata-rata
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.2 jam</div>
            <p className="text-xs text-muted-foreground">Sesuai target 8 jam per hari</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-chart-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <AlertCircle className="w-4 h-4 mr-2" />
              Keterlambatan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.4%</div>
            <p className="text-xs text-muted-foreground">-0.8% dari bulan lalu</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-chart-5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <Users className="w-4 h-4 mr-2" />
              Total Izin/Cuti
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">76 hari</div>
            <p className="text-xs text-muted-foreground">Dalam batas normal</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Attendance Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Tren Kehadiran Bulanan</CardTitle>
            <CardDescription>
              Persentase kehadiran dan overtime selama 6 bulan terakhir
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="attendance" 
                  fill="hsl(var(--chart-1))" 
                  fillOpacity={0.3}
                  stroke="hsl(var(--chart-1))"
                  name="Kehadiran (%)"
                />
                <Line 
                  type="monotone" 
                  dataKey="overtime" 
                  stroke="hsl(var(--chart-3))" 
                  name="Overtime (%)"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Daily Work Pattern */}
        <Card>
          <CardHeader>
            <CardTitle>Pola Kerja Harian</CardTitle>
            <CardDescription>
              Rata-rata jam masuk, keluar, dan total jam kerja per hari
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyPattern}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avgHours" fill="hsl(var(--chart-2))" name="Rata-rata Jam Kerja" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Division Comparison Table */}
      <Card>
        <CardHeader>
          <CardTitle>Perbandingan Kehadiran Per Divisi</CardTitle>
          <CardDescription>
            Analisis detail kehadiran, jam kerja, dan disiplin per divisi
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">Divisi</th>
                  <th className="text-left p-4 font-semibold">Kehadiran</th>
                  <th className="text-left p-4 font-semibold">Rata-rata Jam</th>
                  <th className="text-left p-4 font-semibold">Keterlambatan</th>
                  <th className="text-left p-4 font-semibold">Izin/Cuti</th>
                  <th className="text-left p-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {divisionAttendance.map((division, index) => {
                  const { status, color } = getAttendanceStatus(division.attendance);
                  return (
                    <tr key={index} className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">{division.division}</td>
                      <td className="p-4">{division.attendance}%</td>
                      <td className="p-4">{division.avgHours} jam</td>
                      <td className="p-4">{division.lateCount} kali</td>
                      <td className="p-4">{division.leaveCount} hari</td>
                      <td className="p-4">
                        <Badge className={`${color} text-white`}>
                          {status}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <Button className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4" />
          <span>Ekspor Laporan</span>
        </Button>
        <Button variant="outline">
          Atur Alert Kehadiran
        </Button>
        <Button variant="outline">
          Lihat Detail Harian
        </Button>
      </div>
    </div>
  );
};

export default EISAttendance;