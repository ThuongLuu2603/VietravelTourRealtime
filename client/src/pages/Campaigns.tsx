import { KPICard } from "@/components/KPICard";
import { DataTable, Column } from "@/components/DataTable";
import { LineChart } from "@/components/charts/LineChart";
import { GaugeChart } from "@/components/charts/GaugeChart";
import { BarChart } from "@/components/charts/BarChart";
import { Target, TrendingUp, DollarSign } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Campaign } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default function Campaigns() {
  const { data: campaigns } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  const activeCampaigns = campaigns?.filter((c) => c.status === "Active") || [];
  const totalRevenue = activeCampaigns.reduce(
    (sum, c) => sum + parseFloat(c.actualRevenue?.toString() || "0"),
    0
  );
  const totalProfit = activeCampaigns.reduce(
    (sum, c) => sum + parseFloat(c.actualProfit?.toString() || "0"),
    0
  );
  const totalCustomers = activeCampaigns.reduce(
    (sum, c) => sum + (c.actualCustomers || 0),
    0
  );

  const avgMarketingCostRatio = activeCampaigns.length > 0
    ? activeCampaigns.reduce((sum, c) => {
        const cost = parseFloat(c.marketingCost?.toString() || "0");
        const revenue = parseFloat(c.actualRevenue?.toString() || "1");
        return sum + (cost / revenue) * 100;
      }, 0) / activeCampaigns.length
    : 8.5;

  const avgCompletion = activeCampaigns.length > 0
    ? activeCampaigns.reduce((sum, c) => {
        const actual = parseFloat(c.actualRevenue?.toString() || "0");
        const target = parseFloat(c.targetRevenue.toString());
        return sum + (actual / target) * 100;
      }, 0) / activeCampaigns.length
    : 0;

  const topRoutes = [
    { name: "Hạ Long", revenue: 45000000000, percentage: 18 },
    { name: "Đà Nẵng", revenue: 38000000000, percentage: 15 },
    { name: "Phú Quốc", revenue: 35000000000, percentage: 14 },
    { name: "Nha Trang", revenue: 30000000000, percentage: 12 },
    { name: "Sapa", revenue: 25000000000, percentage: 10 },
  ];

  const campaignPerformance = activeCampaigns.slice(0, 5).map((c) => ({
    name: c.campaignName.length > 20 ? c.campaignName.substring(0, 20) + "..." : c.campaignName,
    customers: c.actualCustomers || 0,
    revenue: parseInt(c.actualRevenue?.toString() || "0") / 1000000,
    profit: parseInt(c.actualProfit?.toString() || "0") / 1000000,
  }));

  const columns: Column<Campaign>[] = [
    { key: "campaignName", label: "Tên chiến dịch" },
    {
      key: "startDate",
      label: "Ngày bắt đầu",
      render: (value) => format(new Date(value), "dd/MM/yyyy"),
    },
    {
      key: "endDate",
      label: "Ngày kết thúc",
      render: (value) => format(new Date(value), "dd/MM/yyyy"),
    },
    {
      key: "actualRevenue",
      label: "Doanh thu",
      render: (value, row) => {
        const actual = parseFloat(value?.toString() || "0");
        const target = parseFloat(row.targetRevenue.toString());
        const completion = (actual / target) * 100;
        return (
          <div>
            <div>{new Intl.NumberFormat("vi-VN").format(actual)} ₫</div>
            <div className="text-xs text-muted-foreground">
              {completion.toFixed(1)}% mục tiêu
            </div>
          </div>
        );
      },
    },
    {
      key: "actualCustomers",
      label: "Lượt khách",
      render: (value, row) => {
        const actual = value || 0;
        const target = row.targetCustomers;
        const completion = (actual / target) * 100;
        return (
          <div>
            <div>{new Intl.NumberFormat("vi-VN").format(actual)}</div>
            <div className="text-xs text-muted-foreground">
              {completion.toFixed(1)}% mục tiêu
            </div>
          </div>
        );
      },
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (value) => {
        const colors: Record<string, string> = {
          Active: "bg-green-100 text-green-800",
          Completed: "bg-blue-100 text-blue-800",
          Cancelled: "bg-red-100 text-red-800",
        };
        return (
          <Badge className={colors[value] || ""} variant="secondary">
            {value}
          </Badge>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Kế hoạch & Chiến dịch
        </h1>
        <p className="text-muted-foreground">
          Theo dõi chiến dịch cao điểm và đo hiệu quả truyền thông
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Lượt khách chiến dịch"
          value={totalCustomers}
          change={15.5}
          changeLabel="so với tuần trước"
          icon={<Target className="h-6 w-6" />}
          testId="kpi-campaign-customers"
        />
        <KPICard
          title="Doanh thu chiến dịch"
          value={totalRevenue}
          format="currency"
          change={12.3}
          changeLabel="so với tuần trước"
          icon={<DollarSign className="h-6 w-6" />}
          testId="kpi-campaign-revenue"
        />
        <KPICard
          title="Lợi nhuận chiến dịch"
          value={totalProfit}
          format="currency"
          change={10.8}
          changeLabel="so với tuần trước"
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-campaign-profit"
        />
        <KPICard
          title="Chi phí Marketing/DT"
          value={avgMarketingCostRatio}
          format="percentage"
          change={-0.5}
          changeLabel="so với quý trước"
          icon={<DollarSign className="h-6 w-6" />}
          testId="kpi-marketing-ratio"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GaugeChart
          title="Hoàn thành kế hoạch năm"
          value={avgCompletion}
          testId="gauge-plan-completion"
        />
        <BarChart
          title="Top tuyến trọng điểm theo doanh thu"
          data={topRoutes}
          xKey="name"
          yKeys={[
            { key: "revenue", label: "Doanh thu", color: "hsl(var(--chart-1))" },
          ]}
          horizontal
          testId="chart-top-routes"
        />
      </div>

      {campaignPerformance.length > 0 && (
        <BarChart
          title="KPI Chiến dịch: Lượt khách, Doanh thu, Lãi gộp"
          data={campaignPerformance}
          xKey="name"
          yKeys={[
            { key: "customers", label: "Lượt khách", color: "hsl(var(--chart-3))" },
          ]}
          testId="chart-campaign-performance"
        />
      )}

      <DataTable
        title="Danh sách chiến dịch"
        data={campaigns || []}
        columns={columns}
        testId="table-campaigns"
        emptyMessage="Chưa có chiến dịch nào. Vui lòng thêm mới từ trang Quản trị Dữ liệu."
      />
    </div>
  );
}
