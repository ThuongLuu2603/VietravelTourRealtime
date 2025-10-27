import { KPICard } from "@/components/KPICard";
import { LineChart } from "@/components/charts/LineChart";
import { GaugeChart } from "@/components/charts/GaugeChart";
import { DonutChart } from "@/components/charts/DonutChart";
import { Users, Repeat, AlertCircle, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { CustomerMetrics, NpsData } from "@shared/schema";

export default function Customers() {
  const { data: customerData } = useQuery<CustomerMetrics>({
    queryKey: ["/api/etour/customers"],
  });

  const { data: npsData } = useQuery<{
    npsScore: number;
    promoters: number;
    passives: number;
    detractors: number;
    total: number;
  }>({
    queryKey: ["/api/nps/calculated"],
  });

  const { data: complaintsData } = useQuery<{
    total: number;
    resolved: number;
    resolvedWithin48h: number;
    resolutionRate: number;
  }>({
    queryKey: ["/api/complaints/stats"],
  });

  const totalCustomers = customerData?.totalCustomers ?? 12500;
  const fitCount = customerData?.fitCount ?? 4500;
  const gitCount = customerData?.gitCount ?? 5200;
  const inboundCount = customerData?.inboundCount ?? 1800;
  const outboundCount = customerData?.outboundCount ?? 1000;
  const repeatRate = customerData?.repeatRate ?? 42.5;

  const npsScore = npsData?.npsScore ?? 52;
  const promoters = npsData?.promoters ?? 1250;
  const passives = npsData?.passives ?? 850;
  const detractors = npsData?.detractors ?? 400;

  const complaintResolutionRate = complaintsData?.resolutionRate ?? 87.5;

  const customerTrend = customerData?.trend || [
    { date: "T1", customers: 10500 },
    { date: "T2", customers: 11000 },
    { date: "T3", customers: 11200 },
    { date: "T4", customers: 11800 },
    { date: "T5", customers: 12200 },
    { date: "T6", customers: 12500 },
  ];

  const customerTypeData = [
    { name: "FIT", value: fitCount },
    { name: "GIT", value: gitCount },
    { name: "Inbound", value: inboundCount },
    { name: "Outbound", value: outboundCount },
  ];

  const npsDistribution = [
    { name: "Promoters", value: promoters },
    { name: "Passives", value: passives },
    { name: "Detractors", value: detractors },
  ];

  const forecastData = [
    { date: "Tuần 1", forecast: 2800 },
    { date: "Tuần 2", forecast: 3100 },
    { date: "Tuần 3", forecast: 3400 },
    { date: "Tuần 4", forecast: 3600 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Khách hàng & Thị trường
        </h1>
        <p className="text-muted-foreground">
          Đo sức cầu thực tế và chất lượng dịch vụ
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Tổng lượt khách"
          value={totalCustomers}
          change={12.5}
          changeLabel="so với tháng trước"
          icon={<Users className="h-6 w-6" />}
          testId="kpi-total-customers"
        />
        <KPICard
          title="Tỷ lệ khách quay lại"
          value={repeatRate}
          format="percentage"
          change={3.2}
          changeLabel="so với tháng trước"
          icon={<Repeat className="h-6 w-6" />}
          testId="kpi-repeat-rate"
        />
        <KPICard
          title="NPS Score"
          value={npsScore}
          change={5.8}
          changeLabel="so với quý trước"
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-nps-score"
        />
        <KPICard
          title="Xử lý khiếu nại <48h"
          value={complaintResolutionRate}
          format="percentage"
          change={2.5}
          changeLabel="so với tuần trước"
          icon={<AlertCircle className="h-6 w-6" />}
          testId="kpi-complaint-resolution"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <LineChart
          title="Xu hướng lượt khách (6 tháng)"
          data={customerTrend}
          xKey="date"
          yKeys={[
            { key: "customers", label: "Lượt khách", color: "hsl(var(--chart-1))" },
          ]}
          testId="chart-customer-trend"
        />
        <DonutChart
          title="Phân bổ theo nhóm khách hàng"
          data={customerTypeData}
          centerLabel="Tổng"
          centerValue={totalCustomers.toLocaleString()}
          testId="donut-customer-type"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DonutChart
          title="Chỉ số NPS - Net Promoter Score"
          data={npsDistribution}
          centerLabel="NPS"
          centerValue={npsScore.toString()}
          colors={["hsl(var(--chart-1))", "hsl(var(--chart-4))", "hsl(var(--destructive))"]}
          testId="donut-nps"
        />
        <LineChart
          title="Dự báo booking 4 tuần tới"
          data={forecastData}
          xKey="date"
          yKeys={[
            { key: "forecast", label: "Dự báo", color: "hsl(var(--chart-2))" },
          ]}
          testId="chart-forecast"
        />
      </div>
    </div>
  );
}
