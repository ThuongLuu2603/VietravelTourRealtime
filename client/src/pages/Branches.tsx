import { BarChart } from "@/components/charts/BarChart";
import { DataTable, Column } from "@/components/DataTable";
import { KPICard } from "@/components/KPICard";
import { MapChart } from "@/components/charts/MapChart";
import { Building2, TrendingUp, AlertTriangle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { BranchPerformance } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

export default function Branches() {
  const { data: branches } = useQuery<BranchPerformance[]>({
    queryKey: ["/api/datanet/branches"],
  });

  const totalBranches = branches?.length || 12;
  const avgPlanCompletion = branches
    ? branches.reduce((sum, b) => sum + b.planCompletion, 0) / branches.length
    : 88.5;
  const underperformingBranches =
    branches?.filter((b) => b.planCompletion < 85).length || 2;

  const branchRevenueData =
    branches?.map((b) => ({
      name: b.branchName.length > 15 ? b.branchName.substring(0, 15) + "..." : b.branchName,
      revenue: parseInt(b.revenue.toString()),
      profit: parseInt(b.grossProfit.toString()),
    })) || [];

  const alertBranches = branches?.filter((b) => b.planCompletion < 85) || [];

  const columns: Column<BranchPerformance>[] = [
    { key: "branchName", label: "Chi nhánh" },
    { key: "region", label: "Vùng miền" },
    {
      key: "revenue",
      label: "Doanh thu",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫",
    },
    {
      key: "grossProfit",
      label: "Lợi nhuận gộp",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫",
    },
    {
      key: "planCompletion",
      label: "Hoàn thành KH",
      render: (value) => (
        <div className="flex items-center gap-2">
          <span>{value}%</span>
          {value < 85 && (
            <Badge variant="destructive" className="text-xs">
              Cảnh báo
            </Badge>
          )}
          {value >= 85 && value < 100 && (
            <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">
              Khá tốt
            </Badge>
          )}
          {value >= 100 && (
            <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
              Xuất sắc
            </Badge>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Hiệu quả Chi nhánh
        </h1>
        <p className="text-muted-foreground">
          Đo năng lực từng chi nhánh và phát hiện sớm vùng yếu
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <KPICard
          title="Tổng số chi nhánh"
          value={totalBranches}
          icon={<Building2 className="h-6 w-6" />}
          testId="kpi-total-branches"
        />
        <KPICard
          title="TB hoàn thành KH"
          value={avgPlanCompletion}
          format="percentage"
          change={3.5}
          changeLabel="so với tuần trước"
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-avg-plan-completion"
        />
        <KPICard
          title="Chi nhánh cần hỗ trợ"
          value={underperformingBranches}
          icon={<AlertTriangle className="h-6 w-6" />}
          testId="kpi-underperforming"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BarChart
          title="Doanh thu & Lợi nhuận gộp theo chi nhánh"
          data={branchRevenueData}
          xKey="name"
          yKeys={[
            { key: "revenue", label: "Doanh thu", color: "hsl(var(--chart-1))" },
            { key: "profit", label: "Lợi nhuận", color: "hsl(var(--chart-2))" },
          ]}
          horizontal
          testId="chart-branch-performance"
        />
        <MapChart
          title="Bản đồ phân bố chi nhánh theo vùng"
          data={[
            { region: "Miền Bắc", value: 63000000000, label: "5 chi nhánh", status: "success" },
            { region: "Miền Trung", value: 72000000000, label: "5 chi nhánh", status: "warning" },
            { region: "Miền Nam", value: 74000000000, label: "3 chi nhánh", status: "success" },
            { region: "Miền Tây", value: 15000000000, label: "1 chi nhánh", status: "warning" },
          ]}
          testId="map-branch-distribution"
        />
      </div>

      <DataTable
        title="Tất cả chi nhánh"
        data={branches || []}
        columns={columns}
        testId="table-all-branches"
        emptyMessage="Chưa có dữ liệu chi nhánh"
      />

      {alertBranches.length > 0 && (
        <DataTable
          title="⚠️ Cảnh báo: Chi nhánh dưới 85% kế hoạch"
          data={alertBranches}
          columns={columns}
          testId="table-alert-branches"
        />
      )}
    </div>
  );
}
