import { KPICard } from "@/components/KPICard";
import { GaugeChart } from "@/components/charts/GaugeChart";
import { LineChart } from "@/components/charts/LineChart";
import { BarChart } from "@/components/charts/BarChart";
import { StackedBarChart } from "@/components/charts/StackedBarChart";
import { DollarSign, TrendingUp, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { FinancialMetric } from "@shared/schema";

export default function Financial() {
  const { data: financialData } = useQuery<FinancialMetric[]>({
    queryKey: ["/api/financial-metrics"],
  });

  const latestMetric = financialData?.[0];
  
  const ebitdaMargin = latestMetric ? parseFloat(latestMetric.ebitdaMargin?.toString() || "0") : 18.5;
  const operatingRatio = latestMetric ? parseFloat(latestMetric.operatingRatio?.toString() || "0") : 75.2;
  const paybackPeriod = latestMetric?.paybackPeriod || 24;

  const roiOTA = latestMetric ? parseFloat(latestMetric.roiOTA?.toString() || "0") : 145;
  const roiCRM = latestMetric ? parseFloat(latestMetric.roiCRM?.toString() || "0") : 128;
  const roiAPIHub = latestMetric ? parseFloat(latestMetric.roiAPIHub?.toString() || "0") : 112;

  const roiData = [
    { name: "OTA", roi: roiOTA },
    { name: "CRM", roi: roiCRM },
    { name: "API Hub", roi: roiAPIHub },
  ];

  const quarterlyData = [
    { quarter: "Q1", revenue: 280000000000, profit: 52000000000 },
    { quarter: "Q2", revenue: 310000000000, profit: 58000000000 },
    { quarter: "Q3", revenue: 335000000000, profit: 63000000000 },
    { quarter: "Q4", revenue: 375000000000, profit: 72000000000 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Tài chính & Tăng trưởng
        </h1>
        <p className="text-muted-foreground">
          Đánh giá hiệu quả tài chính và đầu tư chiến lược
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="EBITDA Margin"
          value={ebitdaMargin}
          format="percentage"
          change={2.3}
          changeLabel="so với quý trước"
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-ebitda"
        />
        <KPICard
          title="Operating Ratio"
          value={operatingRatio}
          format="percentage"
          change={-1.5}
          changeLabel="so với quý trước"
          icon={<DollarSign className="h-6 w-6" />}
          testId="kpi-operating-ratio"
        />
        <KPICard
          title="Payback Period"
          value={paybackPeriod}
          icon={<Target className="h-6 w-6" />}
          testId="kpi-payback"
        />
        <GaugeChart
          title="Hoàn thành mục tiêu"
          value={92.5}
          testId="gauge-target"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BarChart
          title="Doanh thu & Lợi nhuận theo quý"
          data={quarterlyData}
          xKey="quarter"
          yKeys={[
            { key: "revenue", label: "Doanh thu", color: "hsl(var(--chart-1))" },
            { key: "profit", label: "Lợi nhuận", color: "hsl(var(--chart-2))" },
          ]}
          testId="chart-quarterly"
        />
        <StackedBarChart
          title="Cơ cấu doanh thu theo nguồn khách"
          data={[
            { quarter: "Q1", fit: 70000000000, git: 110000000000, inbound: 60000000000, outbound: 40000000000 },
            { quarter: "Q2", fit: 75000000000, git: 120000000000, inbound: 70000000000, outbound: 45000000000 },
            { quarter: "Q3", fit: 82000000000, git: 125000000000, inbound: 78000000000, outbound: 50000000000 },
            { quarter: "Q4", fit: 90000000000, git: 140000000000, inbound: 85000000000, outbound: 60000000000 },
          ]}
          xKey="quarter"
          yKeys={[
            { key: "fit", label: "FIT", color: "hsl(var(--chart-1))" },
            { key: "git", label: "GIT", color: "hsl(var(--chart-2))" },
            { key: "inbound", label: "Inbound", color: "hsl(var(--chart-3))" },
            { key: "outbound", label: "Outbound", color: "hsl(var(--chart-4))" },
          ]}
          testId="chart-stacked-revenue"
        />
      </div>

      <BarChart
        title="ROI Dự án số (%)"
        data={roiData}
        xKey="name"
        yKeys={[
          { key: "roi", label: "ROI", color: "hsl(var(--chart-1))" },
        ]}
        horizontal
        showTarget
        targetValue={100}
        testId="chart-roi"
      />
    </div>
  );
}
