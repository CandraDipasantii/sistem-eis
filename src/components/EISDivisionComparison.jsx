import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, TrendingDown, Users, Target, Clock, Award } from 'lucide-react';

// =====================
// Dummy Data
// =====================
const divisionMetrics = [
  { division: 'IT', attendance: 92, productivity: 88, taskCompletion: 85, avgWorkHours: 8.2, employees: 40, trend: 'up' },
  { division: 'HR', attendance: 90, productivity: 85, taskCompletion: 80, avgWorkHours: 8.0, employees: 25, trend: 'up' },
  { division: 'Finance', attendance: 94, productivity: 92, taskCompletion: 90, avgWorkHours: 8.5, employees: 30, trend: 'up' },
  { division: 'Marketing', attendance: 88, productivity: 80, taskCompletion: 78, avgWorkHours: 7.9, employees: 35, trend: 'down' },
  { division: 'Operations', attendance: 96, productivity: 95, taskCompletion: 93, avgWorkHours: 8.3, employees: 55, trend: 'up' },
];

const radarData = [
  { metric: 'Kehadiran', IT: 92, HR: 90, Finance: 94, Marketing: 88, Operations: 96 },
  { metric: 'Produktivitas', IT: 88, HR: 85, Finance: 92, Marketing: 80, Operations: 95 },
  { metric: 'Task Completion', IT: 85, HR: 80, Finance: 90, Marketing: 78, Operations: 93 },
];

// =====================
// Component
// =====================
const EISDivisionComparison = () => {
  const getTrendIcon = (trend) =>
    trend === 'up' ? <TrendingUp className="h-4 w-4 text-chart-2" /> : <TrendingDown className="h-4 w-4 text-destructive" />;

  const getBadgeVariant = (value) => {
    if (value >= 90) return 'default';
    if (value >= 80) return 'secondary';
    return 'destructive';
  };

  return (
    <div className="p-6 bg-dashboard-bg min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Perbandingan Divisi</h1>
        <p className="text-muted-foreground mt-2">Analisis performa dan produktivitas antar divisi</p>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Total Divisi</CardTitle>
              <Target className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Divisi aktif</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Total Karyawan</CardTitle>
              <Users className="h-4 w-4 text-chart-1" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">185</div>
            <p className="text-xs text-muted-foreground">Karyawan aktif</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Rata-rata Kehadiran</CardTitle>
              <Clock className="h-4 w-4 text-chart-2" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">90.6%</div>
            <p className="text-xs text-muted-foreground">Semua divisi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Top Performer</CardTitle>
              <Award className="h-4 w-4 text-chart-3" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Finance</div>
            <p className="text-xs text-muted-foreground">94% kehadiran</p>
          </CardContent>
        </Card>
      </div>

      {/* Division Metrics Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Perbandingan Metrik Divisi</CardTitle>
            <CardDescription>Ringkasan performa setiap divisi</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {divisionMetrics.map((division) => (
              <div key={division.division} className="border rounded-lg p-4 bg-background/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{division.division}</h3>
                    {getTrendIcon(division.trend)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{division.employees}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {['attendance', 'productivity', 'taskCompletion'].map((key) => (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">
                          {key === 'attendance' ? 'Kehadiran' : key === 'productivity' ? 'Produktivitas' : 'Task Completion'}
                        </span>
                        <Badge variant={getBadgeVariant(division[key])}>{division[key]}%</Badge>
                      </div>
                      <Progress value={division[key]} className="h-2" />
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Rata-rata jam kerja/hari</span>
                  <span className="font-medium">{division.avgWorkHours} jam</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Grafik Perbandingan Performa</CardTitle>
            <CardDescription>Kehadiran vs Produktivitas per divisi</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={divisionMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="division" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="attendance" fill="hsl(var(--chart-1))" name="Kehadiran %" radius={[2, 2, 0, 0]} />
                <Bar dataKey="productivity" fill="hsl(var(--chart-2))" name="Produktivitas %" radius={[2, 2, 0, 0]} />
                <Bar dataKey="taskCompletion" fill="hsl(var(--chart-3))" name="Task Completion %" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Radar Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Radar Perbandingan Metrik</CardTitle>
          <CardDescription>Visualisasi multidimensional performa divisi</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              {['IT','HR','Finance','Marketing','Operations'].map((key, idx) => (
                <Radar
                  key={key}
                  name={key}
                  dataKey={key}
                  stroke={`hsl(var(--chart-${idx+1}))`}
                  fill={`hsl(var(--chart-${idx+1}))`}
                  fillOpacity={0.1}
                />
              ))}
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default EISDivisionComparison;
