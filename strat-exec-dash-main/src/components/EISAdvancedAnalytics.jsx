import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  ComposedChart,
  Bar,
} from "recharts";
import { AlertTriangle, RefreshCw } from "lucide-react";

// =====================
// DUMMY DATA
// =====================

const trendData = [
  { month: "Jul", attendance: 92, productivity: 85, satisfaction: 80 },
  { month: "Aug", attendance: 90, productivity: 82, satisfaction: 78 },
  { month: "Sep", attendance: 91, productivity: 84, satisfaction: 81 },
  { month: "Oct", attendance: 89, productivity: 80, satisfaction: 77 },
  { month: "Nov", attendance: 93, productivity: 87, satisfaction: 83 },
  { month: "Dec", attendance: 88, productivity: 79, satisfaction: 75 },
  { month: "Jan", attendance: 94, productivity: 88, satisfaction: 85 },
];

const correlationData = [
  { hours: 7.5, productivity: 70 },
  { hours: 8.0, productivity: 85 },
  { hours: 8.5, productivity: 90 },
  { hours: 9.0, productivity: 88 },
  { hours: 9.5, productivity: 82 },
  { hours: 10.0, productivity: 78 },
  { hours: 10.5, productivity: 70 },
];

const predictionData = [
  { month: "Feb", predicted: 92, confidence: 90 },
  { month: "Mar", predicted: 91, confidence: 88 },
  { month: "Apr", predicted: 90, confidence: 87 },
  { month: "May", predicted: 89, confidence: 85 },
  { month: "Jun", predicted: 88, confidence: 84 },
];

const anomalyData = [
  {
    date: "2024-01-10",
    type: "Kehadiran Rendah",
    division: "Marketing",
    severity: "high",
    value: "65%",
  },
  {
    date: "2024-01-12",
    type: "Overtime Tinggi",
    division: "IT",
    severity: "medium",
    value: "12.5 jam",
  },
  {
    date: "2024-01-14",
    type: "Task Delay",
    division: "Finance",
    severity: "low",
    value: "15%",
  },
  {
    date: "2024-01-15",
    type: "Absensi Spike",
    division: "Operations",
    severity: "high",
    value: "45%",
  },
];

const insights = [
  {
    title: "Korelasi Jam Kerja vs Produktivitas",
    description:
      "Terdapat korelasi positif (0.78) antara jam kerja optimal (8-8.5 jam) dengan produktivitas tertinggi.",
    impact: "high",
    action:
      "Standardisasi jam kerja optimal untuk meningkatkan produktivitas keseluruhan.",
  },
  {
    title: "Tren Seasonal Attendance",
    description:
      "Kehadiran cenderung menurun 15% pada bulan Desember-Januari karena holiday season.",
    impact: "medium",
    action: "Persiapkan strategi workforce planning untuk periode holiday.",
  },
  {
    title: "Division Performance Gap",
    description:
      "Gap produktivitas antar divisi mencapai 23%, dengan Finance leading dan Marketing lagging.",
    impact: "high",
    action: "Implementasi best practices dari Finance ke divisi lainnya.",
  },
  {
    title: "Task Completion Pattern",
    description:
      "Task completion rate tertinggi pada hari Selasa-Kamis (94%), terendah pada Senin (78%).",
    impact: "medium",
    action:
      "Redistribute workload untuk meratakan productivity sepanjang minggu.",
  },
];

// =====================
// COMPONENT
// =====================

const EISAdvancedAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("6months");
  const [selectedDivision, setSelectedDivision] = useState("all");

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case "high":
        return <Badge variant="destructive">Tinggi</Badge>;
      case "medium":
        return <Badge variant="secondary">Sedang</Badge>;
      case "low":
        return <Badge variant="outline">Rendah</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getImpactBadge = (impact) => {
    switch (impact) {
      case "high":
        return <Badge variant="destructive">High Impact</Badge>;
      case "medium":
        return <Badge variant="secondary">Medium Impact</Badge>;
      case "low":
        return <Badge variant="outline">Low Impact</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="p-6 bg-dashboard-bg min-h-screen">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analisis Lanjutan</h1>
          <p className="text-muted-foreground mt-2">
            Deep insights dan prediksi berbasis AI untuk pengambilan keputusan
            strategis
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">3 Bulan</SelectItem>
              <SelectItem value="6months">6 Bulan</SelectItem>
              <SelectItem value="1year">1 Tahun</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDivision} onValueChange={setSelectedDivision}>
            <SelectTrigger className="w-32">
              <SelectValue />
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
          <Button size="sm" variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">Analisis Tren</TabsTrigger>
          <TabsTrigger value="correlation">Korelasi</TabsTrigger>
          <TabsTrigger value="prediction">Prediksi</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        {/* ========== TRENDS ========== */}
        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tren Multi-Metrik</CardTitle>
                <CardDescription>
                  Perbandingan tren kehadiran, produktivitas, dan kepuasan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="attendance"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={2}
                      name="Kehadiran"
                    />
                    <Line
                      type="monotone"
                      dataKey="productivity"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      name="Produktivitas"
                    />
                    <Line
                      type="monotone"
                      dataKey="satisfaction"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      name="Kepuasan"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Area Trend Analysis</CardTitle>
                <CardDescription>
                  Visualisasi area untuk melihat dominasi metrik
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="attendance"
                      stackId="1"
                      stroke="hsl(var(--chart-1))"
                      fill="hsl(var(--chart-1))"
                      fillOpacity={0.3}
                    />
                    <Area
                      type="monotone"
                      dataKey="productivity"
                      stackId="2"
                      stroke="hsl(var(--chart-2))"
                      fill="hsl(var(--chart-2))"
                      fillOpacity={0.3}
                    />
                    <Area
                      type="monotone"
                      dataKey="satisfaction"
                      stackId="3"
                      stroke="hsl(var(--chart-3))"
                      fill="hsl(var(--chart-3))"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Anomaly Detection */}
          <Card>
            <CardHeader>
              <CardTitle>Deteksi Anomali</CardTitle>
              <CardDescription>
                Identifikasi otomatis pattern tidak normal dalam data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {anomalyData.map((anomaly, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border rounded-lg bg-background/50"
                  >
                    <div className="flex items-center gap-4">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{anomaly.type}</h4>
                          {getSeverityBadge(anomaly.severity)}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {anomaly.division} • {anomaly.date}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-destructive">
                        {anomaly.value}
                      </div>
                      <Button size="sm" variant="outline" className="mt-2">
                        Investigate
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ========== CORRELATION ========== */}
        <TabsContent value="correlation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Analisis Korelasi</CardTitle>
              <CardDescription>
                Scatter plot hubungan jam kerja & produktivitas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="hours"
                    name="Jam Kerja"
                    unit=" jam"
                    fontSize={12}
                  />
                  <YAxis
                    dataKey="productivity"
                    name="Produktivitas"
                    unit="%"
                    fontSize={12}
                  />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter data={correlationData} fill="hsl(var(--chart-1))" />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ========== PREDICTION ========== */}
        <TabsContent value="prediction" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Prediksi Performa</CardTitle>
              <CardDescription>
                Prediksi 6 bulan ke depan dengan confidence interval
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart
                  data={[...trendData.slice(-3), ...predictionData]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    name="Aktual"
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Prediksi"
                  />
                  <Bar
                    dataKey="confidence"
                    fill="hsl(var(--chart-3))"
                    opacity={0.3}
                    name="Confidence %"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ========== INSIGHTS ========== */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {insights.map((insight, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle className="text-lg">{insight.title}</CardTitle>
                  <CardDescription>{insight.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <h4 className="font-medium mb-2">Recommended Action</h4>
                    <p className="text-sm text-muted-foreground">
                      {insight.action}
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    {getImpactBadge(insight.impact)}
                    <Button size="sm" variant="outline">
                      Take Action
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EISAdvancedAnalytics;
