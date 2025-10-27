import { KPICard } from "@/components/KPICard";
import { DataTable, Column } from "@/components/DataTable";
import { DonutChart } from "@/components/charts/DonutChart";
import { BarChart } from "@/components/charts/BarChart";
import { FileText, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Contract } from "@shared/schema";
import { useRole } from "@/contexts/RoleContext";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

export default function Contracts() {
  const { currentRole } = useRole();
  const { data: contracts } = useQuery<Contract[]>({
    queryKey: ["/api/contracts"],
  });

  const totalContracts = contracts?.length || 0;
  const hdntCount = contracts?.filter((c) => c.contractType === "HDNT").length || 0;
  const groupContractCount = contracts?.filter((c) => c.contractType === "Group").length || 0;
  
  const prepaidCount = contracts?.filter((c) => c.paymentType === "Prepaid").length || 0;
  const postpaidCount = contracts?.filter((c) => c.paymentType === "Postpaid").length || 0;

  const canEdit = ["SP1", "SP2", "SP3", "Admin"].includes(currentRole);

  const paymentTypeData = [
    { name: "Trả trước", value: prepaidCount },
    { name: "Trả sau", value: postpaidCount },
  ];

  // Group contracts by partner and calculate price stats
  const partnerPrices: Record<string, number[]> = {};
  contracts?.forEach((c) => {
    if (!partnerPrices[c.partnerName]) {
      partnerPrices[c.partnerName] = [];
    }
    partnerPrices[c.partnerName].push(parseFloat(c.price.toString()));
  });

  const priceComparisonData = Object.entries(partnerPrices).map(([partner, prices]) => ({
    name: partner.length > 15 ? partner.substring(0, 15) + "..." : partner,
    min: Math.min(...prices),
    avg: prices.reduce((a, b) => a + b, 0) / prices.length,
    max: Math.max(...prices),
  }));

  const columns: Column<Contract>[] = [
    { key: "contractNumber", label: "Số HĐ" },
    { key: "contractType", label: "Loại HĐ" },
    { key: "partnerName", label: "Đối tác" },
    { key: "productName", label: "Sản phẩm" },
    {
      key: "price",
      label: "Giá trị",
      render: (value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫",
    },
    {
      key: "paymentType",
      label: "Thanh toán",
      render: (value) => (
        <Badge variant={value === "Prepaid" ? "secondary" : "outline"}>
          {value === "Prepaid" ? "Trả trước" : "Trả sau"}
        </Badge>
      ),
    },
    {
      key: "signedDate",
      label: "Ngày ký",
      render: (value) => format(new Date(value), "dd/MM/yyyy"),
    },
    { key: "signedBy", label: "Người ký" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Quản lý Hợp đồng
        </h1>
        <p className="text-muted-foreground">
          Quản trị hợp đồng và so sánh mức giá dịch vụ
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Tổng số HĐNT"
          value={hdntCount}
          icon={<FileText className="h-6 w-6" />}
          testId="kpi-hdnt-count"
        />
        <KPICard
          title="Hợp đồng đoàn"
          value={groupContractCount}
          icon={<Users className="h-6 w-6" />}
          testId="kpi-group-contracts"
        />
        <KPICard
          title="Tổng hợp đồng"
          value={totalContracts}
          icon={<FileText className="h-6 w-6" />}
          testId="kpi-total-contracts"
        />
        <DonutChart
          title="Tỷ trọng thanh toán"
          data={paymentTypeData}
          centerLabel="Tổng"
          centerValue={totalContracts.toString()}
          testId="donut-payment-type"
        />
      </div>

      {priceComparisonData.length > 0 && (
        <BarChart
          title="So sánh giá dịch vụ giữa các đối tác (Min - TB - Max)"
          data={priceComparisonData}
          xKey="name"
          yKeys={[
            { key: "min", label: "Thấp nhất", color: "hsl(var(--chart-3))" },
            { key: "avg", label: "Trung bình", color: "hsl(var(--chart-1))" },
            { key: "max", label: "Cao nhất", color: "hsl(var(--destructive))" },
          ]}
          horizontal
          testId="chart-price-comparison"
        />
      )}

      <DataTable
        title="Danh sách toàn bộ hợp đồng"
        data={contracts || []}
        columns={columns}
        testId="table-contracts"
        emptyMessage="Chưa có hợp đồng nào. Vui lòng thêm mới từ trang Quản trị Dữ liệu."
      />

      {!canEdit && (
        <div className="text-sm text-muted-foreground text-center p-4 border border-dashed rounded-md">
          Bạn cần quyền SP1, SP2, SP3 hoặc Admin để chỉnh sửa hợp đồng
        </div>
      )}
    </div>
  );
}
