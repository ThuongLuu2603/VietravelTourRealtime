import { KPICard } from "@/components/KPICard";
import { LineChart } from "@/components/charts/LineChart";
import { PieChart } from "@/components/charts/PieChart";
import { GaugeChart } from "@/components/charts/GaugeChart";
import { TrendingUp, DollarSign, Users, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function BusinessHealth() {
  const { data: revenueData } = useQuery({
    queryKey: ["/api/datanet/revenue"],
  });

  const { data: planData } = useQuery({
    queryKey: ["/api/plan/targets"],
  });

  // Mock data for demonstration
  const revenue = revenueData?.totalRevenue || 125000000000;
  const grossProfit = revenueData?.grossProfit || 35000000000;
  const avgOrderValue = revenueData?.avgOrderValue || 15000000;
  const yoyGrowth = revenueData?.yoyGrowth || 18.5;

  const revenueByRegion = revenueData?.revenueByRegion || [
    { region: "Miền Bắc", revenue: 45000000000 },
    { region: "Miền Trung", revenue: 25000000000 },
    { region: "Miền Nam", revenue: 40000000000 },
    { region: "Miền Tây", revenue: 15000000000 },
  ];

  const revenueByCustomerType = revenueData?.revenueByCustomerType || [
    { name: "FIT", value: 30000000000 },
    { name: "GIT", value: 45000000000 },
    { name: "Inbound", value: 25000000000 },
    { name: "Outbound", value: 25000000000 },
  ];

  const revenueTrend = revenueData?.trend || [
    { date: "T1", revenue: 95000000, profit: 25000000 },
    { date: "T2", revenue: 102000000, profit: 28000000 },
    { date: "T3", revenue: 108000000, profit: 30000000 },
    { date: "T4", revenue: 115000000, profit: 32000000 },
    { date: "T5", revenue: 120000000, profit: 34000000 },
    { date: "T6", revenue: 125000000, profit: 35000000 },
  ];

  const planCompletion = planData?.completion || 82.5;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Doanh thu & Sản lượng
        </h1>
        <p className="text-muted-foreground">
          Theo dõi tốc độ tăng trưởng và hiệu quả kinh doanh toàn hệ thống
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Tổng doanh thu"
          value={revenue}
          format="currency"
          change={yoyGrowth}
          changeLabel="so với cùng kỳ"
          icon={<DollarSign className="h-6 w-6" />}
          testId="kpi-total-revenue"
        />
        <KPICard
          title="Lợi nhuận gộp"
          value={grossProfit}
          format="currency"
          change={15.2}
          changeLabel="so với tháng trước"
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-gross-profit"
        />
        <KPICard
          title="Doanh thu TB/khách"
          value={avgOrderValue}
          format="currency"
          change={8.3}
          changeLabel="so với tháng trước"
          icon={<Users className="h-6 w-6" />}
          testId="kpi-avg-order-value"
        />
        <KPICard
          title="Tốc độ tăng trưởng YoY"
          value={yoyGrowth}
          format="percentage"
          icon={<Target className="h-6 w-6" />}
          testId="kpi-yoy-growth"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <LineChart
          title="Xu hướng doanh thu & lợi nhuận (6 tháng)"
          data={revenueTrend}
          xKey="date"
          yKeys={[
            { key: "revenue", label: "Doanh thu", color: "hsl(var(--chart-1))" },
            { key: "profit", label: "Lợi nhuận", color: "hsl(var(--chart-2))" },
          ]}
          testId="chart-revenue-trend"
        />
        <GaugeChart
          title="Hoàn thành kế hoạch năm"
          value={planCompletion}
          testId="gauge-plan-completion"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PieChart
          title="Doanh thu theo nhóm khách hàng"
          data={revenueByCustomerType}
          testId="pie-customer-type"
        />
        <PieChart
          title="Doanh thu theo vùng miền"
          data={revenueByRegion.map((r) => ({ name: r.region, value: r.revenue }))}
          testId="pie-region"
        />
      </div>
    </div>
  );
}
