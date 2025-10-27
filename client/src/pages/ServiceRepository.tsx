import { KPICard } from "@/components/KPICard";
import { DataTable, Column } from "@/components/DataTable";
import { GaugeChart } from "@/components/charts/GaugeChart";
import { Package, CheckCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Service } from "@shared/schema";
import { useRole } from "@/contexts/RoleContext";
import { Badge } from "@/components/ui/badge";

export default function ServiceRepository() {
  const { currentRole } = useRole();
  const { data: services } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const { data: partnersData } = useQuery({
    queryKey: ["/api/ppm/partners"],
  });

  const totalPartners = partnersData?.total || 45;
  const totalServices = services?.length || 0;
  const activeServices = services?.filter((s) => s.status === "Active").length || 0;
  const qualityRate = services
    ? (services.filter((s) => s.quality === "Excellent" || s.quality === "Good").length / services.length) * 100
    : 85;

  const canEdit = ["SP1", "SP2", "SP3", "TCKT", "Admin"].includes(currentRole);

  const columns: Column<Service>[] = [
    { key: "partnerName", label: "Đối tác" },
    { key: "serviceName", label: "Dịch vụ" },
    { key: "serviceType", label: "Loại" },
    {
      key: "quantity",
      label: "Số lượng",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value),
    },
    {
      key: "price",
      label: "Giá",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫",
    },
    {
      key: "quality",
      label: "Chất lượng",
      render: (value) => {
        const colors: Record<string, string> = {
          Excellent: "bg-green-100 text-green-800",
          Good: "bg-blue-100 text-blue-800",
          Fair: "bg-yellow-100 text-yellow-800",
          Poor: "bg-red-100 text-red-800",
        };
        return (
          <Badge className={colors[value] || ""} variant="secondary">
            {value}
          </Badge>
        );
      },
    },
    {
      key: "paymentStatus",
      label: "Thanh toán",
      render: (value) => {
        const colors: Record<string, string> = {
          Paid: "bg-green-100 text-green-800",
          Pending: "bg-yellow-100 text-yellow-800",
          Overdue: "bg-red-100 text-red-800",
        };
        return (
          <Badge className={colors[value] || ""} variant="secondary">
            {value}
          </Badge>
        );
      },
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (value) => {
        const colors: Record<string, string> = {
          Active: "bg-green-100 text-green-800",
          Cancelled: "bg-red-100 text-red-800",
          Released: "bg-gray-100 text-gray-800",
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
          Kho lưu trữ Dịch vụ
        </h1>
        <p className="text-muted-foreground">
          Quản lý đối tác và dịch vụ đang triển khai
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Tổng số đối tác"
          value={totalPartners}
          icon={<Package className="h-6 w-6" />}
          testId="kpi-total-partners"
        />
        <KPICard
          title="Tổng số dịch vụ"
          value={totalServices}
          icon={<Package className="h-6 w-6" />}
          testId="kpi-total-services"
        />
        <KPICard
          title="Dịch vụ đang hoạt động"
          value={activeServices}
          icon={<CheckCircle className="h-6 w-6" />}
          testId="kpi-active-services"
        />
        <GaugeChart
          title="Chất lượng dịch vụ"
          value={qualityRate}
          testId="gauge-quality"
        />
      </div>

      <DataTable
        title="Danh sách dịch vụ"
        data={services || []}
        columns={columns}
        testId="table-services"
        emptyMessage="Chưa có dịch vụ nào. Vui lòng thêm mới từ trang Quản trị Dữ liệu."
      />

      {!canEdit && (
        <div className="text-sm text-muted-foreground text-center p-4 border border-dashed rounded-md">
          Bạn cần quyền SP1, SP2, SP3, TCKT hoặc Admin để chỉnh sửa dịch vụ
        </div>
      )}
    </div>
  );
}
