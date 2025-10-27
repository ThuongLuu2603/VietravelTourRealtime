import { KPICard } from "@/components/KPICard";
import { LineChart } from "@/components/charts/LineChart";
import { DataTable, Column } from "@/components/DataTable";
import { AlertTriangle, TrendingDown, DollarSign } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { RiskIndicator } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

export default function Risk() {
  const { data: calculatedRisk } = useQuery<{
    marketRiskIndex: number;
    tourCancellationRate: number;
    avgFlightPrice: number;
    cancellationCost: number;
  }>({
    queryKey: ["/api/risk/calculated"],
  });

  const marketRiskIndex = calculatedRisk?.marketRiskIndex || 5.8;
  const cancellationRate = calculatedRisk?.tourCancellationRate || 3.2;
  const avgFlightPrice = calculatedRisk?.avgFlightPrice || 850;
  const cancellationCost = calculatedRisk?.cancellationCost || 2500000000;
  
  const { data: riskData } = useQuery<RiskIndicator[]>({
    queryKey: ["/api/risk-indicators"],
  });

  const flightPriceTrend = [
    { month: "T1", price: 780 },
    { month: "T2", price: 820 },
    { month: "T3", price: 850 },
    { month: "T4", price: 880 },
    { month: "T5", price: 850 },
    { month: "T6", price: 850 },
  ];

  const cancellationTrend = [
    { week: "W1", rate: 2.8 },
    { week: "W2", rate: 3.0 },
    { week: "W3", rate: 3.5 },
    { week: "W4", rate: 3.2 },
  ];

  const forecastData = [
    { quarter: "Q1", forecast: 95000 },
    { quarter: "Q2", forecast: 105000 },
    { quarter: "Q3", forecast: 120000 },
    { quarter: "Q4", forecast: 110000 },
  ];

  const riskColumns: Column<RiskIndicator>[] = [
    { key: "year", label: "Năm" },
    {
      key: "month",
      label: "Tháng",
      render: (value) => `T${value}`,
    },
    {
      key: "marketRiskIndex",
      label: "Market Risk Index",
      render: (value) => {
        const val = parseFloat(value?.toString() || "0");
        return (
          <div className="flex items-center gap-2">
            <span>{val.toFixed(1)}</span>
            {val >= 7 && <Badge variant="destructive">Cao</Badge>}
            {val >= 4 && val < 7 && <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Trung bình</Badge>}
            {val < 4 && <Badge variant="secondary" className="bg-green-100 text-green-800">Thấp</Badge>}
          </div>
        );
      },
    },
    {
      key: "tourCancellationRate",
      label: "Tỷ lệ hủy tour",
      render: (value) => value ? `${value}%` : "-",
    },
    {
      key: "avgFlightPrice",
      label: "Giá vé TB (USD)",
      render: (value) => value ? `$${new Intl.NumberFormat("en-US").format(value)}` : "-",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Rủi ro & Dự báo
        </h1>
        <p className="text-muted-foreground">
          Theo dõi rủi ro thị trường và dự báo xu hướng
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Market Risk Index"
          value={marketRiskIndex}
          change={-0.5}
          changeLabel="so với tháng trước"
          icon={<AlertTriangle className="h-6 w-6" />}
          testId="kpi-market-risk"
        />
        <KPICard
          title="Tỷ lệ hủy tour"
          value={cancellationRate}
          format="percentage"
          change={0.2}
          changeLabel="so với tuần trước"
          icon={<TrendingDown className="h-6 w-6" />}
          testId="kpi-cancellation-rate"
        />
        <KPICard
          title="Giá vé TB (USD)"
          value={avgFlightPrice}
          change={-2.3}
          changeLabel="so với tháng trước"
          icon={<DollarSign className="h-6 w-6" />}
          testId="kpi-flight-price"
        />
        <KPICard
          title="Chi phí hủy/phạt"
          value={cancellationCost}
          format="currency"
          change={-5.5}
          changeLabel="so với quý trước"
          icon={<AlertTriangle className="h-6 w-6" />}
          testId="kpi-cancellation-cost"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <LineChart
          title="Xu hướng giá vé máy bay (6 tháng)"
          data={flightPriceTrend}
          xKey="month"
          yKeys={[
            { key: "price", label: "Giá vé (USD)", color: "hsl(var(--chart-1))" },
          ]}
          testId="chart-flight-price"
        />
        <LineChart
          title="Tỷ lệ hủy tour theo tuần"
          data={cancellationTrend}
          xKey="week"
          yKeys={[
            { key: "rate", label: "Tỷ lệ hủy (%)", color: "hsl(var(--destructive))" },
          ]}
          testId="chart-cancellation"
        />
      </div>

      <LineChart
        title="AI Forecast: Dự báo nhu cầu quý tới"
        data={forecastData}
        xKey="quarter"
        yKeys={[
          { key: "forecast", label: "Dự báo lượt khách", color: "hsl(var(--chart-2))" },
        ]}
        testId="chart-forecast"
      />

      <DataTable
        title="Chỉ số rủi ro theo tháng"
        data={riskData || []}
        columns={riskColumns}
        testId="table-risk"
        emptyMessage="Chưa có dữ liệu rủi ro. Vui lòng thêm mới từ trang Quản trị Dữ liệu."
      />
    </div>
  );
}
