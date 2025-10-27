import { DataTable, Column } from "@/components/DataTable";
import { KPICard } from "@/components/KPICard";
import { Target, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Plan } from "@shared/schema";
import { useRole } from "@/contexts/RoleContext";

export default function Planning() {
  const { currentRole } = useRole();
  const { data: plans } = useQuery<Plan[]>({
    queryKey: ["/api/plans"],
  });

  const currentYear = new Date().getFullYear();
  const currentYearPlans = plans?.filter((p) => p.year === currentYear) || [];
  
  const totalTargetRevenue = currentYearPlans.reduce(
    (sum, p) => sum + parseFloat(p.targetRevenue.toString()),
    0
  );
  const totalTargetProfit = currentYearPlans.reduce(
    (sum, p) => sum + parseFloat(p.targetProfit.toString()),
    0
  );
  const totalTargetCustomers = currentYearPlans.reduce(
    (sum, p) => sum + p.targetCustomers,
    0
  );

  const canEdit = ["ĐHKD", "SP1", "SP2", "SP3", "ĐVKD", "Admin"].includes(currentRole);

  const columns: Column<Plan>[] = [
    { key: "year", label: "Năm" },
    {
      key: "quarter",
      label: "Quý",
      render: (value) => (value ? `Q${value}` : "Cả năm"),
    },
    {
      key: "month",
      label: "Tháng",
      render: (value) => (value ? `T${value}` : "-"),
    },
    {
      key: "targetRevenue",
      label: "Chỉ tiêu DT",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫",
    },
    {
      key: "targetProfit",
      label: "Chỉ tiêu LN",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫",
    },
    {
      key: "targetCustomers",
      label: "Chỉ tiêu Khách",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value),
    },
    {
      key: "estimatedGrossProfit",
      label: "Lãi gộp ước tính",
      render: (value) =>
        value ? new Intl.NumberFormat("vi-VN").format(value) + " ₫" : "-",
    },
    { key: "responsibleRole", label: "Đơn vị phụ trách" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Xây dựng Kế hoạch
        </h1>
        <p className="text-muted-foreground">
          Kế hoạch kinh doanh và triển khai kế hoạch bán
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <KPICard
          title={`Chỉ tiêu DT ${currentYear}`}
          value={totalTargetRevenue}
          format="currency"
          icon={<Target className="h-6 w-6" />}
          testId="kpi-target-revenue"
        />
        <KPICard
          title={`Chỉ tiêu LN ${currentYear}`}
          value={totalTargetProfit}
          format="currency"
          icon={<TrendingUp className="h-6 w-6" />}
          testId="kpi-target-profit"
        />
        <KPICard
          title={`Chỉ tiêu Khách ${currentYear}`}
          value={totalTargetCustomers}
          icon={<Target className="h-6 w-6" />}
          testId="kpi-target-customers"
        />
      </div>

      <DataTable
        title="Kế hoạch kinh doanh"
        data={plans || []}
        columns={columns}
        testId="table-plans"
        emptyMessage="Chưa có kế hoạch nào. Vui lòng thêm mới từ trang Quản trị Dữ liệu."
      />

      {!canEdit && (
        <div className="text-sm text-muted-foreground text-center p-4 border border-dashed rounded-md">
          Bạn cần quyền ĐHKD, SP1-SP3, ĐVKD hoặc Admin để chỉnh sửa kế hoạch
        </div>
      )}
    </div>
  );
}
