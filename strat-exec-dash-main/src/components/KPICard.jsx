import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const KPICard = ({
  title,
  value,
  unit,
  trend,
  trendValue,
  status = 'good',
  icon,
  description
}) => {

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'bg-kpi-excellent text-white';
      case 'good': return 'bg-kpi-good text-white';
      case 'warning': return 'bg-kpi-warning text-white';
      case 'critical': return 'bg-kpi-critical text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-kpi-excellent" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-kpi-critical" />;
      case 'neutral': return <Minus className="w-4 h-4 text-muted-foreground" />;
      default: return null;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-kpi-excellent';
      case 'down': return 'text-kpi-critical';
      case 'neutral': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <Card className="hover-lg transition-all duration-200 border-l-4 border-l-primary">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="flex items-center space-x-2">
          {icon && <div className="text-primary">{icon}</div>}
          <Badge className={cn("text-xs font-semibold", getStatusColor(status))}>
            {status.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex items-baseline space-x-2">
          <div className="text-2xl font-bold text-foreground">{value}</div>
          {unit && <div className="text-sm text-muted-foreground font-medium">{unit}</div>}
        </div>

        {(trend && trendValue) && (
          <div className="flex items-center mt-2 space-x-1">
            {getTrendIcon()}
            <span className={cn("text-xs font-medium", getTrendColor())}>{trendValue}</span>
            <span className="text-xs text-muted-foreground">dari bulan lalu</span>
          </div>
        )}

        {description && (
          <p className="text-xs text-muted-foreground mt-2">{description}</p>
        )}
      </CardContent>
    </Card>
  );
};

export default KPICard;