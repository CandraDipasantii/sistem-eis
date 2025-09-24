import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Clock, AlertTriangle, Target, TrendingUp, Calendar } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

// Contoh data
const taskStatusData = [
  { name: 'Selesai', color: '#10b981', count: 340 },
  { name: 'Progress', color: '#f59e0b', count: 125 },
  { name: 'Tertunda', color: '#ef4444', count: 35 }
];

const divisionTaskData = [
  { division: 'IT', total: 100, completed: 80, inProgress: 15, delayed: 5 },
  { division: 'HR', total: 80, completed: 60, inProgress: 10, delayed: 10 },
  { division: 'Finance', total: 50, completed: 40, inProgress: 5, delayed: 5 },
  { division: 'Marketing', total: 70, completed: 50, inProgress: 10, delayed: 10 },
  { division: 'Operations', total: 90, completed: 70, inProgress: 15, delayed: 5 }
];

const monthlyTrendData = [
  { month: 'Jan', completed: 70, productivity: 75 },
  { month: 'Feb', completed: 80, productivity: 78 },
  { month: 'Mar', completed: 85, productivity: 82 },
  { month: 'Apr', completed: 90, productivity: 85 },
  { month: 'May', completed: 88, productivity: 86 },
  { month: 'Jun', completed: 92, productivity: 88 }
];

const priorityTaskData = [
  { priority: 'Tinggi', completed: 80, total: 100, percentage: 80 },
  { priority: 'Sedang', completed: 50, total: 60, percentage: 83 },
  { priority: 'Rendah', completed: 20, total: 30, percentage: 66 }
];

const getCompletionStatus = (percentage) => {
  if (percentage >= 90) return { status: 'Excellent', color: 'bg-kpi-excellent' };
  if (percentage >= 80) return { status: 'Good', color: 'bg-kpi-good' };
  if (percentage >= 70) return { status: 'Warning', color: 'bg-kpi-warning' };
  return { status: 'Critical', color: 'bg-kpi-critical' };
};

const EISTaskCompliance = () => {
  return (
    <div className="p-6 space-y-6 bg-dashboard-bg min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Kepatuhan Tugas</h1>
          <p className="text-muted-foreground mt-1">Monitoring produktivitas dan penyelesaian tugas karyawan</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Periode: Jan - Jun</div>
          <div className="text-sm font-semibold">Total Tugas: 500</div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-kpi-excellent">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />Tugas Selesai
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-kpi-excellent">340</div>
            <p className="text-xs text-muted-foreground">68% dari total tugas</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-kpi-warning">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <Clock className="w-4 h-4 mr-2" />Dalam Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-kpi-warning">125</div>
            <p className="text-xs text-muted-foreground">25% sedang dikerjakan</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-kpi-critical">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2" />Tertunda
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-kpi-critical">35</div>
            <p className="text-xs text-muted-foreground">7% melewati deadline</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <Target className="w-4 h-4 mr-2" />Produktivitas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">84.2%</div>
            <p className="text-xs text-muted-foreground">+3.5% dari bulan lalu</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span>Distribusi Status Tugas</span>
            </CardTitle>
            <CardDescription>Breakdown status tugas karyawan saat ini</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taskStatusData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, count }) => `${name}: ${count} tugas`}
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

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>Tren Produktivitas Bulanan</span>
            </CardTitle>
            <CardDescription>Persentase penyelesaian tugas dan produktivitas per bulan</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="completed" stroke="hsl(var(--chart-1))" strokeWidth={3} name="Tugas Selesai (%)" />
                <Line type="monotone" dataKey="productivity" stroke="hsl(var(--chart-2))" strokeWidth={3} name="Produktivitas (%)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Priority Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Analisis Berdasarkan Prioritas</CardTitle>
          <CardDescription>Tingkat penyelesaian tugas berdasarkan tingkat prioritas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {priorityTaskData.map((priority, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Prioritas {priority.priority}</span>
                    <span className="text-sm text-muted-foreground">{priority.completed}/{priority.total} tugas</span>
                  </div>
                  <Progress value={priority.percentage} className="h-2" />
                </div>
                <div className="ml-4">
                  <Badge className={`${getCompletionStatus(priority.percentage).color} text-white`}>
                    {priority.percentage}%
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Division Table */}
      <Card>
        <CardHeader>
          <CardTitle>Kinerja Penyelesaian Tugas Per Divisi</CardTitle>
          <CardDescription>Detail produktivitas dan compliance tugas setiap divisi</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">Divisi</th>
                  <th className="text-left p-4 font-semibold">Total Tugas</th>
                  <th className="text-left p-4 font-semibold">Selesai</th>
                  <th className="text-left p-4 font-semibold">Progress</th>
                  <th className="text-left p-4 font-semibold">Tertunda</th>
                  <th className="text-left p-4 font-semibold">Compliance Rate</th>
                  <th className="text-left p-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {divisionTaskData.map((division, index) => {
                  const complianceRate = Math.round((division.completed / division.total) * 100);
                  const { status, color } = getCompletionStatus(complianceRate);
                  return (
                    <tr key={index} className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">{division.division}</td>
                      <td className="p-4">{division.total}</td>
                      <td className="p-4 text-kpi-excellent font-semibold">{division.completed}</td>
                      <td className="p-4 text-kpi-warning">{division.inProgress}</td>
                      <td className="p-4 text-kpi-critical">{division.delayed}</td>
                      <td className="p-4 font-semibold">{complianceRate}%</td>
                      <td className="p-4">
                        <Badge className={`${color} text-white`}>{status}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex space-x-3">
        <Button className="flex items-center space-x-2">
          <Calendar className="w-4 h-4" /> <span>Jadwalkan Review</span>
        </Button>
        <Button variant="outline">Ekspor Laporan Compliance</Button>
        <Button variant="outline">Atur Target Produktivitas</Button>
      </div>
    </div>
  );
};

export default EISTaskCompliance;
