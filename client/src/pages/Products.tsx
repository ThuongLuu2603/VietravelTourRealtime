import { BarChart } from "@/components/charts/BarChart";
import { DataTable, Column } from "@/components/DataTable";
import { KPICard } from "@/components/KPICard";
import { TrendingUp, AlertCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { TourPerformance } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

export default function Products() {
  const { data: tours } = useQuery<TourPerformance[]>({
    queryKey: ["/api/datanet/tours"],
  });

  const topTours = tours?.slice(0, 10) || [];
  const avgCompletionRate = tours
    ? tours.reduce((sum, t) => sum + t.completionRate, 0) / tours.length
    : 82.5;
  const profitableTours = tours?.filter((t) => t.profitMargin > 20).length || 0;
  const avgTimeToMarket = 45;

  const topToursData = topTours.map((t) => ({
    name: t.tourName.length > 20 ? t.tourName.substring(0, 20) + "..." : t.tourName,
    revenue: parseInt(t.revenue.toString()),
  }));

  const alertTours = tours?.filter((t) => t.completionRate < 70) || [];

  const alertColumns: Column<TourPerformance>[] = [
    { key: "tourName", label: "Tên tour" },
    { key: "destination", label: "Điểm đến" },
    {
      key: "revenue",
      label: "Doanh thu",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫",
    },
    {
      key: "completionRate",
      label: "Hoàn thành",
      render: (value) => (
        <Badge variant={value < 70 ? "destructive" : "secondary"}>
          {value}%
        </Badge>
      ),
    },
    {
      key: "profitMargin",
      label: "Lãi gộp",
      render: (value) => value + "%",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Sản phẩm & Tuyến bán
        </h1>
        <p className="text-muted-foreground">
          Nhận diện sản phẩm chủ lực và cảnh báo sản phẩm yếu
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Tỷ lệ hoàn thành KH"
          value={avgCompletionRate}
          format="percentage"
          change={5.2}
          changeLabel="so với tháng trước"
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-completion-rate"
        />
        <KPICard
          title="Tour đạt KPI lợi nhuận"
          value={profitableTours}
          change={8.5}
          changeLabel="so với tháng trước"
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-profitable-tours"
        />
        <KPICard
          title="Thời gian tung SP (ngày)"
          value={avgTimeToMarket}
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-time-to-market"
        />
        <KPICard
          title="Tour cần cải thiện"
          value={alertTours.length}
          icon={<AlertCircle className="h-6 w-6" />}
          testId="kpi-alert-tours"
        />
      </div>

      <BarChart
        title="Top 10 tuyến/tour doanh thu cao nhất"
        data={topToursData}
        xKey="name"
        yKeys={[{ key: "revenue", label: "Doanh thu", color: "hsl(var(--chart-1))" }]}
        horizontal
        testId="chart-top-tours"
      />

      <DataTable
        title="Cảnh báo: Tuyến có doanh thu giảm mạnh"
        data={alertTours}
        columns={alertColumns}
        testId="table-alert-tours"
        emptyMessage="Tất cả các tour đang hoạt động tốt!"
      />
    </div>
  );
}
