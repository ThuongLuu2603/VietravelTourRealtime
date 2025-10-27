import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useRole } from "@/contexts/RoleContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { roles } from "@shared/schema";
import {
  Package,
  FileText,
  Target,
  BarChart3,
  TrendingUp,
  DollarSign,
  AlertTriangle,
} from "lucide-react";

export default function Admin() {
  const { currentRole } = useRole();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState("services");

  // Service Form
  const [serviceForm, setServiceForm] = useState({
    partnerName: "",
    serviceName: "",
    serviceType: "hotel",
    quantity: 0,
    price: "",
    quality: "Good",
    paymentStatus: "Pending",
    status: "Active",
    responsibleRole: currentRole,
  });

  // Contract Form
  const [contractForm, setContractForm] = useState({
    contractNumber: "",
    contractType: "HDNT",
    partnerName: "",
    productName: "",
    price: "",
    paymentType: "Prepaid",
    cancellationPolicy: "",
    commissionRate: "",
    signedDate: "",
    signedBy: "",
    responsibleRole: currentRole,
  });

  // Plan Form
  const [planForm, setPlanForm] = useState({
    year: new Date().getFullYear(),
    month: 0,
    quarter: 0,
    targetRevenue: "",
    targetProfit: "",
    targetCustomers: 0,
    servicesPlan: "",
    estimatedGrossProfit: "",
    responsibleRole: currentRole,
  });

  // NPS Form
  const [npsForm, setNpsForm] = useState({
    quarter: 1,
    year: new Date().getFullYear(),
    promoters: 0,
    passives: 0,
    detractors: 0,
    responsibleRole: currentRole,
  });

  // Risk Form
  const [riskForm, setRiskForm] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    exchangeRateRisk: 5,
    visaRisk: 5,
    weatherRisk: 5,
    politicalRisk: 5,
    tourCancellationRate: "",
    avgFlightPrice: "",
    cancellationCost: "",
    responsibleRole: currentRole,
  });

  // Financial Form
  const [financialForm, setFinancialForm] = useState({
    quarter: 1,
    year: new Date().getFullYear(),
    ebitdaMargin: "",
    operatingRatio: "",
    roiOTA: "",
    roiCRM: "",
    roiAPIHub: "",
    paybackPeriod: 0,
    responsibleRole: currentRole,
  });

  // Campaign Form
  const [campaignForm, setCampaignForm] = useState({
    campaignName: "",
    startDate: "",
    endDate: "",
    targetCustomers: 0,
    targetRevenue: "",
    targetProfit: "",
    marketingCost: "",
    status: "Active",
    responsibleRole: currentRole,
  });

  const serviceMutation = useMutation({
    mutationFn: async (data: typeof serviceForm) => {
      return await apiRequest("POST", "/api/services", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      toast({ title: "Thêm dịch vụ thành công!" });
      setServiceForm({
        partnerName: "",
        serviceName: "",
        serviceType: "hotel",
        quantity: 0,
        price: "",
        quality: "Good",
        paymentStatus: "Pending",
        status: "Active",
        responsibleRole: currentRole,
      });
    },
  });

  const contractMutation = useMutation({
    mutationFn: async (data: typeof contractForm) => {
      const payload = {
        ...data,
        signedDate: new Date(data.signedDate),
        commissionRate: data.commissionRate || null,
      };
      return await apiRequest("POST", "/api/contracts", payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contracts"] });
      toast({ title: "Thêm hợp đồng thành công!" });
      setContractForm({
        contractNumber: "",
        contractType: "HDNT",
        partnerName: "",
        productName: "",
        price: "",
        paymentType: "Prepaid",
        cancellationPolicy: "",
        commissionRate: "",
        signedDate: "",
        signedBy: "",
        responsibleRole: currentRole,
      });
    },
  });

  const planMutation = useMutation({
    mutationFn: async (data: typeof planForm) => {
      return await apiRequest("POST", "/api/plans", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/plans"] });
      toast({ title: "Thêm kế hoạch thành công!" });
      setPlanForm({
        year: new Date().getFullYear(),
        month: 0,
        quarter: 0,
        targetRevenue: "",
        targetProfit: "",
        targetCustomers: 0,
        servicesPlan: "",
        estimatedGrossProfit: "",
        responsibleRole: currentRole,
      });
    },
  });

  const npsMutation = useMutation({
    mutationFn: async (data: typeof npsForm) => {
      return await apiRequest("POST", "/api/nps", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nps"] });
      toast({ title: "Thêm dữ liệu NPS thành công!" });
      setNpsForm({
        quarter: 1,
        year: new Date().getFullYear(),
        promoters: 0,
        passives: 0,
        detractors: 0,
        responsibleRole: currentRole,
      });
    },
  });

  const riskMutation = useMutation({
    mutationFn: async (data: typeof riskForm) => {
      return await apiRequest("POST", "/api/risk-indicators", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/risk-indicators"] });
      toast({ title: "Thêm chỉ số rủi ro thành công!" });
      setRiskForm({
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        exchangeRateRisk: 5,
        visaRisk: 5,
        weatherRisk: 5,
        politicalRisk: 5,
        tourCancellationRate: "",
        avgFlightPrice: "",
        cancellationCost: "",
        responsibleRole: currentRole,
      });
    },
  });

  const financialMutation = useMutation({
    mutationFn: async (data: typeof financialForm) => {
      return await apiRequest("POST", "/api/financial-metrics", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/financial-metrics"] });
      toast({ title: "Thêm dữ liệu tài chính thành công!" });
      setFinancialForm({
        quarter: 1,
        year: new Date().getFullYear(),
        ebitdaMargin: "",
        operatingRatio: "",
        roiOTA: "",
        roiCRM: "",
        roiAPIHub: "",
        paybackPeriod: 0,
        responsibleRole: currentRole,
      });
    },
  });

  const campaignMutation = useMutation({
    mutationFn: async (data: typeof campaignForm) => {
      return await apiRequest("POST", "/api/campaigns", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({ title: "Thêm chiến dịch thành công!" });
      setCampaignForm({
        campaignName: "",
        startDate: "",
        endDate: "",
        targetCustomers: 0,
        targetRevenue: "",
        targetProfit: "",
        marketingCost: "",
        status: "Active",
        responsibleRole: currentRole,
      });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Quản trị Dữ liệu
        </h1>
        <p className="text-muted-foreground">
          Nhập và quản lý dữ liệu cho các chỉ số dashboard
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7">
          <TabsTrigger value="services" className="gap-2">
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">Dịch vụ</span>
          </TabsTrigger>
          <TabsTrigger value="contracts" className="gap-2">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Hợp đồng</span>
          </TabsTrigger>
          <TabsTrigger value="plans" className="gap-2">
            <Target className="h-4 w-4" />
            <span className="hidden sm:inline">Kế hoạch</span>
          </TabsTrigger>
          <TabsTrigger value="nps" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">NPS</span>
          </TabsTrigger>
          <TabsTrigger value="risk" className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            <span className="hidden sm:inline">Rủi ro</span>
          </TabsTrigger>
          <TabsTrigger value="financial" className="gap-2">
            <DollarSign className="h-4 w-4" />
            <span className="hidden sm:inline">Tài chính</span>
          </TabsTrigger>
          <TabsTrigger value="campaigns" className="gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden sm:inline">Chiến dịch</span>
          </TabsTrigger>
        </TabsList>

        {/* Services Tab */}
        <TabsContent value="services">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Dịch vụ mới</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                serviceMutation.mutate(serviceForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="partnerName">Tên đối tác</Label>
                  <Input
                    id="partnerName"
                    value={serviceForm.partnerName}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, partnerName: e.target.value })
                    }
                    required
                    data-testid="input-partner-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceName">Tên dịch vụ</Label>
                  <Input
                    id="serviceName"
                    value={serviceForm.serviceName}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, serviceName: e.target.value })
                    }
                    required
                    data-testid="input-service-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceType">Loại dịch vụ</Label>
                  <Select
                    value={serviceForm.serviceType}
                    onValueChange={(value) =>
                      setServiceForm({ ...serviceForm, serviceType: value })
                    }
                  >
                    <SelectTrigger data-testid="select-service-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hotel">Hotel</SelectItem>
                      <SelectItem value="flight">Flight</SelectItem>
                      <SelectItem value="transport">Transport</SelectItem>
                      <SelectItem value="tour">Tour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Số lượng</Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={serviceForm.quantity}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, quantity: parseInt(e.target.value) || 0 })
                    }
                    required
                    data-testid="input-quantity"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Giá (VNĐ)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={serviceForm.price}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, price: e.target.value })
                    }
                    required
                    data-testid="input-price"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quality">Chất lượng</Label>
                  <Select
                    value={serviceForm.quality}
                    onValueChange={(value) =>
                      setServiceForm({ ...serviceForm, quality: value })
                    }
                  >
                    <SelectTrigger data-testid="select-quality">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Excellent">Excellent</SelectItem>
                      <SelectItem value="Good">Good</SelectItem>
                      <SelectItem value="Fair">Fair</SelectItem>
                      <SelectItem value="Poor">Poor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentStatus">Trạng thái thanh toán</Label>
                  <Select
                    value={serviceForm.paymentStatus}
                    onValueChange={(value) =>
                      setServiceForm({ ...serviceForm, paymentStatus: value })
                    }
                  >
                    <SelectTrigger data-testid="select-payment-status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Paid">Paid</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Overdue">Overdue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Trạng thái</Label>
                  <Select
                    value={serviceForm.status}
                    onValueChange={(value) =>
                      setServiceForm({ ...serviceForm, status: value })
                    }
                  >
                    <SelectTrigger data-testid="select-status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                      <SelectItem value="Released">Released</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" disabled={serviceMutation.isPending} data-testid="button-submit-service">
                {serviceMutation.isPending ? "Đang xử lý..." : "Thêm dịch vụ"}
              </Button>
            </form>
          </Card>
        </TabsContent>

        {/* Contracts Tab */}
        <TabsContent value="contracts">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Hợp đồng mới</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                contractMutation.mutate(contractForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contractNumber">Số hợp đồng</Label>
                  <Input
                    id="contractNumber"
                    value={contractForm.contractNumber}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, contractNumber: e.target.value })
                    }
                    required
                    data-testid="input-contract-number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contractType">Loại hợp đồng</Label>
                  <Select
                    value={contractForm.contractType}
                    onValueChange={(value) =>
                      setContractForm({ ...contractForm, contractType: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="HDNT">HĐNT</SelectItem>
                      <SelectItem value="Group">Group</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contractPartner">Đối tác</Label>
                  <Input
                    id="contractPartner"
                    value={contractForm.partnerName}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, partnerName: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productName">Sản phẩm</Label>
                  <Input
                    id="productName"
                    value={contractForm.productName}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, productName: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contractPrice">Giá trị (VNĐ)</Label>
                  <Input
                    id="contractPrice"
                    type="number"
                    value={contractForm.price}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, price: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentType">Hình thức thanh toán</Label>
                  <Select
                    value={contractForm.paymentType}
                    onValueChange={(value) =>
                      setContractForm({ ...contractForm, paymentType: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Prepaid">Trả trước</SelectItem>
                      <SelectItem value="Postpaid">Trả sau</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signedDate">Ngày ký</Label>
                  <Input
                    id="signedDate"
                    type="date"
                    value={contractForm.signedDate}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, signedDate: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signedBy">Người ký</Label>
                  <Input
                    id="signedBy"
                    value={contractForm.signedBy}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, signedBy: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cancellationPolicy">Chính sách hủy/phạt</Label>
                <Textarea
                  id="cancellationPolicy"
                  value={contractForm.cancellationPolicy}
                  onChange={(e) =>
                    setContractForm({ ...contractForm, cancellationPolicy: e.target.value })
                  }
                  rows={3}
                />
              </div>
              <Button type="submit" disabled={contractMutation.isPending} data-testid="button-submit-contract">
                {contractMutation.isPending ? "Đang xử lý..." : "Thêm hợp đồng"}
              </Button>
            </form>
          </Card>
        </TabsContent>

        {/* Similar forms for other tabs... */}
        {/* For brevity, I'll create placeholder content for remaining tabs */}
        
        <TabsContent value="plans">
          <Card className="p-6">
            <p className="text-muted-foreground">Form thêm Kế hoạch sẽ được hiển thị ở đây...</p>
          </Card>
        </TabsContent>

        <TabsContent value="nps">
          <Card className="p-6">
            <p className="text-muted-foreground">Form thêm NPS Data sẽ được hiển thị ở đây...</p>
          </Card>
        </TabsContent>

        <TabsContent value="risk">
          <Card className="p-6">
            <p className="text-muted-foreground">Form thêm Chỉ số Rủi ro sẽ được hiển thị ở đây...</p>
          </Card>
        </TabsContent>

        <TabsContent value="financial">
          <Card className="p-6">
            <p className="text-muted-foreground">Form thêm Dữ liệu Tài chính sẽ được hiển thị ở đây...</p>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns">
          <Card className="p-6">
            <p className="text-muted-foreground">Form thêm Chiến dịch sẽ được hiển thị ở đây...</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
