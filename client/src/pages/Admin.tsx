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

  // Actual Revenue Form (NEW)
  const [actualRevenueForm, setActualRevenueForm] = useState({
    date: "",
    customerType: "FIT",
    customerCount: 0,
    revenue: "",
    cost: "",
    responsibleRole: currentRole,
  });

  // NPS Response Form (NEW)
  const [npsResponseForm, setNpsResponseForm] = useState({
    customerId: "",
    npsScore: 5,
    tourType: "FIT",
    isReturningCustomer: false,
    responsibleRole: currentRole,
  });

  // Complaint Form (NEW)
  const [complaintForm, setComplaintForm] = useState({
    customerId: "",
    complaintType: "Dịch vụ",
    severity: "Trung bình",
    resolvedDate: "",
    status: "Đang xử lý",
    responsibleRole: currentRole,
  });

  // Financial Input Form (NEW)
  const [financialInputForm, setFinancialInputForm] = useState({
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    operatingCost: "",
    marketingCost: "",
    personnelCost: "",
    otherCost: "",
    otaInvestment: "",
    crmInvestment: "",
    apiHubInvestment: "",
    responsibleRole: currentRole,
  });

  // Risk Input Form (NEW)
  const [riskInputForm, setRiskInputForm] = useState({
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    cancelledTours: 0,
    totalTours: 0,
    cancellationCost: "",
    avgFlightPrice: "",
    marketRiskIndex: 5.0,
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

  // NEW MUTATIONS
  const actualRevenueMutation = useMutation({
    mutationFn: async (data: typeof actualRevenueForm) => {
      const payload = { ...data, date: new Date(data.date) };
      return await apiRequest("POST", "/api/actual-revenue", payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/actual-revenue"] });
      queryClient.invalidateQueries({ queryKey: ["/api/financial/calculated"] });
      toast({ title: "Thêm doanh thu thực tế thành công!" });
      setActualRevenueForm({
        date: "",
        customerType: "FIT",
        customerCount: 0,
        revenue: "",
        cost: "",
        responsibleRole: currentRole,
      });
    },
  });

  const npsResponseMutation = useMutation({
    mutationFn: async (data: typeof npsResponseForm) => {
      return await apiRequest("POST", "/api/nps-responses", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nps-responses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/nps/calculated"] });
      toast({ title: "Thêm phản hồi NPS thành công!" });
      setNpsResponseForm({
        customerId: "",
        npsScore: 5,
        tourType: "FIT",
        isReturningCustomer: false,
        responsibleRole: currentRole,
      });
    },
  });

  const complaintMutation = useMutation({
    mutationFn: async (data: typeof complaintForm) => {
      const payload = {
        ...data,
        resolvedDate: data.resolvedDate ? new Date(data.resolvedDate) : null,
      };
      return await apiRequest("POST", "/api/complaints", payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/complaints"] });
      toast({ title: "Thêm khiếu nại thành công!" });
      setComplaintForm({
        customerId: "",
        complaintType: "Dịch vụ",
        severity: "Trung bình",
        resolvedDate: "",
        status: "Đang xử lý",
        responsibleRole: currentRole,
      });
    },
  });

  const financialInputMutation = useMutation({
    mutationFn: async (data: typeof financialInputForm) => {
      return await apiRequest("POST", "/api/financial-inputs", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/financial-inputs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/financial/calculated"] });
      toast({ title: "Thêm dữ liệu tài chính thành công!" });
      setFinancialInputForm({
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
        operatingCost: "",
        marketingCost: "",
        personnelCost: "",
        otherCost: "",
        otaInvestment: "",
        crmInvestment: "",
        apiHubInvestment: "",
        responsibleRole: currentRole,
      });
    },
  });

  const riskInputMutation = useMutation({
    mutationFn: async (data: typeof riskInputForm) => {
      return await apiRequest("POST", "/api/risk-inputs", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/risk-inputs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/risk/calculated"] });
      toast({ title: "Thêm dữ liệu rủi ro thành công!" });
      setRiskInputForm({
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
        cancelledTours: 0,
        totalTours: 0,
        cancellationCost: "",
        avgFlightPrice: "",
        marketRiskIndex: 5.0,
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
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 h-auto">
          <TabsTrigger value="services" className="gap-1">
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">Dịch vụ</span>
          </TabsTrigger>
          <TabsTrigger value="contracts" className="gap-1">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Hợp đồng</span>
          </TabsTrigger>
          <TabsTrigger value="plans" className="gap-1">
            <Target className="h-4 w-4" />
            <span className="hidden sm:inline">Kế hoạch</span>
          </TabsTrigger>
          <TabsTrigger value="actualRevenue" className="gap-1">
            <DollarSign className="h-4 w-4" />
            <span className="hidden sm:inline">Doanh thu</span>
          </TabsTrigger>
          <TabsTrigger value="npsResponse" className="gap-1">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">NPS KH</span>
          </TabsTrigger>
          <TabsTrigger value="complaint" className="gap-1">
            <AlertTriangle className="h-4 w-4" />
            <span className="hidden sm:inline">Khiếu nại</span>
          </TabsTrigger>
          <TabsTrigger value="financialInput" className="gap-1">
            <DollarSign className="h-4 w-4" />
            <span className="hidden sm:inline">TC Input</span>
          </TabsTrigger>
          <TabsTrigger value="riskInput" className="gap-1">
            <AlertTriangle className="h-4 w-4" />
            <span className="hidden sm:inline">RR Input</span>
          </TabsTrigger>
          <TabsTrigger value="campaigns" className="gap-1">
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

        {/* Plans Tab */}
        <TabsContent value="plans">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Kế hoạch mới (ĐVKD)</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                planMutation.mutate(planForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Input type="number" placeholder="Năm" value={planForm.year} onChange={(e) => setPlanForm({ ...planForm, year: parseInt(e.target.value) })} />
                <Input type="number" placeholder="Quý (1-4, 0=cả năm)" value={planForm.quarter} onChange={(e) => setPlanForm({ ...planForm, quarter: parseInt(e.target.value) })} />
                <Input type="number" placeholder="Tháng (1-12, 0=cả quý)" value={planForm.month} onChange={(e) => setPlanForm({ ...planForm, month: parseInt(e.target.value) })} />
                <Input placeholder="Chỉ tiêu DT (VNĐ)" value={planForm.targetRevenue} onChange={(e) => setPlanForm({ ...planForm, targetRevenue: e.target.value })} required />
                <Input placeholder="Chỉ tiêu LN (VNĐ)" value={planForm.targetProfit} onChange={(e) => setPlanForm({ ...planForm, targetProfit: e.target.value })} required />
                <Input type="number" placeholder="Chỉ tiêu Khách" value={planForm.targetCustomers} onChange={(e) => setPlanForm({ ...planForm, targetCustomers: parseInt(e.target.value) })} required />
              </div>
              <Button type="submit" disabled={planMutation.isPending}>{planMutation.isPending ? "Đang xử lý..." : "Thêm Kế hoạch"}</Button>
            </form>
          </Card>
        </TabsContent>

        {/* Actual Revenue Tab (NEW) */}
        <TabsContent value="actualRevenue">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Doanh thu Thực tế (ĐVKD)</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                actualRevenueMutation.mutate(actualRevenueForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Input type="date" value={actualRevenueForm.date} onChange={(e) => setActualRevenueForm({ ...actualRevenueForm, date: e.target.value })} required />
                <Select value={actualRevenueForm.customerType} onValueChange={(v) => setActualRevenueForm({ ...actualRevenueForm, customerType: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FIT">FIT</SelectItem>
                    <SelectItem value="GIT">GIT</SelectItem>
                    <SelectItem value="Inbound">Inbound</SelectItem>
                    <SelectItem value="Outbound">Outbound</SelectItem>
                  </SelectContent>
                </Select>
                <Input type="number" placeholder="Số khách" value={actualRevenueForm.customerCount} onChange={(e) => setActualRevenueForm({ ...actualRevenueForm, customerCount: parseInt(e.target.value) || 0 })} required />
                <Input placeholder="Doanh thu (VNĐ)" value={actualRevenueForm.revenue} onChange={(e) => setActualRevenueForm({ ...actualRevenueForm, revenue: e.target.value })} required />
                <Input placeholder="Chi phí (VNĐ)" value={actualRevenueForm.cost} onChange={(e) => setActualRevenueForm({ ...actualRevenueForm, cost: e.target.value })} required />
              </div>
              <Button type="submit" disabled={actualRevenueMutation.isPending}>{actualRevenueMutation.isPending ? "Đang xử lý..." : "Thêm Doanh thu"}</Button>
            </form>
          </Card>
        </TabsContent>

        {/* NPS Response Tab (NEW) */}
        <TabsContent value="npsResponse">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Phản hồi NPS (CSKH)</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                npsResponseMutation.mutate(npsResponseForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Input placeholder="Mã KH" value={npsResponseForm.customerId} onChange={(e) => setNpsResponseForm({ ...npsResponseForm, customerId: e.target.value })} required />
                <Input type="number" min="0" max="10" placeholder="Điểm NPS (0-10)" value={npsResponseForm.npsScore} onChange={(e) => setNpsResponseForm({ ...npsResponseForm, npsScore: parseInt(e.target.value) })} required />
                <Select value={npsResponseForm.tourType} onValueChange={(v) => setNpsResponseForm({ ...npsResponseForm, tourType: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FIT">FIT</SelectItem>
                    <SelectItem value="GIT">GIT</SelectItem>
                    <SelectItem value="Inbound">Inbound</SelectItem>
                    <SelectItem value="Outbound">Outbound</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isReturning"
                    checked={npsResponseForm.isReturningCustomer}
                    onChange={(e) => setNpsResponseForm({ ...npsResponseForm, isReturningCustomer: e.target.checked })}
                  />
                  <Label htmlFor="isReturning">Khách quay lại</Label>
                </div>
              </div>
              <Button type="submit" disabled={npsResponseMutation.isPending}>{npsResponseMutation.isPending ? "Đang xử lý..." : "Thêm NPS"}</Button>
            </form>
          </Card>
        </TabsContent>

        {/* Complaint Tab (NEW) */}
        <TabsContent value="complaint">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Khiếu nại (CSKH)</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                complaintMutation.mutate(complaintForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Input placeholder="Mã KH" value={complaintForm.customerId} onChange={(e) => setComplaintForm({ ...complaintForm, customerId: e.target.value })} required />
                <Select value={complaintForm.complaintType} onValueChange={(v) => setComplaintForm({ ...complaintForm, complaintType: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dịch vụ">Dịch vụ</SelectItem>
                    <SelectItem value="Lịch trình">Lịch trình</SelectItem>
                    <SelectItem value="Giá cả">Giá cả</SelectItem>
                    <SelectItem value="Khác">Khác</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={complaintForm.severity} onValueChange={(v) => setComplaintForm({ ...complaintForm, severity: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Thấp">Thấp</SelectItem>
                    <SelectItem value="Trung bình">Trung bình</SelectItem>
                    <SelectItem value="Cao">Cao</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={complaintForm.status} onValueChange={(v) => setComplaintForm({ ...complaintForm, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Đang xử lý">Đang xử lý</SelectItem>
                    <SelectItem value="Đã giải quyết">Đã giải quyết</SelectItem>
                    <SelectItem value="Đóng">Đóng</SelectItem>
                  </SelectContent>
                </Select>
                <Input type="datetime-local" placeholder="Ngày giải quyết" value={complaintForm.resolvedDate} onChange={(e) => setComplaintForm({ ...complaintForm, resolvedDate: e.target.value })} />
              </div>
              <Button type="submit" disabled={complaintMutation.isPending}>{complaintMutation.isPending ? "Đang xử lý..." : "Thêm Khiếu nại"}</Button>
            </form>
          </Card>
        </TabsContent>

        {/* Financial Input Tab (NEW) */}
        <TabsContent value="financialInput">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Dữ liệu Tài chính (TCKT)</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                financialInputMutation.mutate(financialInputForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Input type="number" placeholder="Năm" value={financialInputForm.year} onChange={(e) => setFinancialInputForm({ ...financialInputForm, year: parseInt(e.target.value) })} required />
                <Input type="number" placeholder="Tháng" value={financialInputForm.month} onChange={(e) => setFinancialInputForm({ ...financialInputForm, month: parseInt(e.target.value) })} required />
                <Input placeholder="Chi phí vận hành (VNĐ)" value={financialInputForm.operatingCost} onChange={(e) => setFinancialInputForm({ ...financialInputForm, operatingCost: e.target.value })} required />
                <Input placeholder="Chi phí Marketing (VNĐ)" value={financialInputForm.marketingCost} onChange={(e) => setFinancialInputForm({ ...financialInputForm, marketingCost: e.target.value })} required />
                <Input placeholder="Chi phí Nhân sự (VNĐ)" value={financialInputForm.personnelCost} onChange={(e) => setFinancialInputForm({ ...financialInputForm, personnelCost: e.target.value })} required />
                <Input placeholder="Chi phí Khác (VNĐ)" value={financialInputForm.otherCost} onChange={(e) => setFinancialInputForm({ ...financialInputForm, otherCost: e.target.value })} />
                <Input placeholder="Đầu tư OTA (VNĐ)" value={financialInputForm.otaInvestment} onChange={(e) => setFinancialInputForm({ ...financialInputForm, otaInvestment: e.target.value })} />
                <Input placeholder="Đầu tư CRM (VNĐ)" value={financialInputForm.crmInvestment} onChange={(e) => setFinancialInputForm({ ...financialInputForm, crmInvestment: e.target.value })} />
                <Input placeholder="Đầu tư API Hub (VNĐ)" value={financialInputForm.apiHubInvestment} onChange={(e) => setFinancialInputForm({ ...financialInputForm, apiHubInvestment: e.target.value })} />
              </div>
              <Button type="submit" disabled={financialInputMutation.isPending}>{financialInputMutation.isPending ? "Đang xử lý..." : "Thêm TC"}</Button>
            </form>
          </Card>
        </TabsContent>

        {/* Risk Input Tab (NEW) */}
        <TabsContent value="riskInput">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Dữ liệu Rủi ro (ĐVKD/TCKT)</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                riskInputMutation.mutate(riskInputForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Input type="number" placeholder="Năm" value={riskInputForm.year} onChange={(e) => setRiskInputForm({ ...riskInputForm, year: parseInt(e.target.value) })} required />
                <Input type="number" placeholder="Tháng" value={riskInputForm.month} onChange={(e) => setRiskInputForm({ ...riskInputForm, month: parseInt(e.target.value) })} required />
                <Input type="number" placeholder="Số tour hủy" value={riskInputForm.cancelledTours} onChange={(e) => setRiskInputForm({ ...riskInputForm, cancelledTours: parseInt(e.target.value) || 0 })} required />
                <Input type="number" placeholder="Tổng số tour" value={riskInputForm.totalTours} onChange={(e) => setRiskInputForm({ ...riskInputForm, totalTours: parseInt(e.target.value) || 0 })} required />
                <Input placeholder="Chi phí hủy (VNĐ)" value={riskInputForm.cancellationCost} onChange={(e) => setRiskInputForm({ ...riskInputForm, cancellationCost: e.target.value })} required />
                <Input placeholder="Giá vé TB (USD)" value={riskInputForm.avgFlightPrice} onChange={(e) => setRiskInputForm({ ...riskInputForm, avgFlightPrice: e.target.value })} required />
                <Input type="number" step="0.1" min="1" max="10" placeholder="Market Risk Index (1-10)" value={riskInputForm.marketRiskIndex} onChange={(e) => setRiskInputForm({ ...riskInputForm, marketRiskIndex: parseFloat(e.target.value) })} required />
              </div>
              <Button type="submit" disabled={riskInputMutation.isPending}>{riskInputMutation.isPending ? "Đang xử lý..." : "Thêm Rủi ro"}</Button>
            </form>
          </Card>
        </TabsContent>

        {/* Campaigns Tab */}
        <TabsContent value="campaigns">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Thêm Chiến dịch (Team SP/ĐVKD)</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                campaignMutation.mutate(campaignForm);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Input placeholder="Tên chiến dịch" value={campaignForm.campaignName} onChange={(e) => setCampaignForm({ ...campaignForm, campaignName: e.target.value })} required />
                <Input type="date" placeholder="Ngày bắt đầu" value={campaignForm.startDate} onChange={(e) => setCampaignForm({ ...campaignForm, startDate: e.target.value })} required />
                <Input type="date" placeholder="Ngày kết thúc" value={campaignForm.endDate} onChange={(e) => setCampaignForm({ ...campaignForm, endDate: e.target.value })} required />
                <Input type="number" placeholder="Chỉ tiêu Khách" value={campaignForm.targetCustomers} onChange={(e) => setCampaignForm({ ...campaignForm, targetCustomers: parseInt(e.target.value) || 0 })} required />
                <Input placeholder="Chỉ tiêu DT (VNĐ)" value={campaignForm.targetRevenue} onChange={(e) => setCampaignForm({ ...campaignForm, targetRevenue: e.target.value })} required />
                <Input placeholder="Chỉ tiêu LN (VNĐ)" value={campaignForm.targetProfit} onChange={(e) => setCampaignForm({ ...campaignForm, targetProfit: e.target.value })} required />
                <Input placeholder="Chi phí Marketing (VNĐ)" value={campaignForm.marketingCost} onChange={(e) => setCampaignForm({ ...campaignForm, marketingCost: e.target.value })} />
              </div>
              <Button type="submit" disabled={campaignMutation.isPending}>{campaignMutation.isPending ? "Đang xử lý..." : "Thêm Chiến dịch"}</Button>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
