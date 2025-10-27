import {
  type Service,
  type InsertService,
  type Contract,
  type InsertContract,
  type Plan,
  type InsertPlan,
  type NpsData,
  type InsertNpsData,
  type Complaint,
  type InsertComplaint,
  type Forecast,
  type InsertForecast,
  type FinancialMetric,
  type InsertFinancialMetric,
  type RiskIndicator,
  type InsertRiskIndicator,
  type Campaign,
  type InsertCampaign,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Services
  getServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service>;
  deleteService(id: string): Promise<void>;

  // Contracts
  getContracts(): Promise<Contract[]>;
  getContract(id: string): Promise<Contract | undefined>;
  createContract(contract: InsertContract): Promise<Contract>;
  updateContract(id: string, contract: Partial<InsertContract>): Promise<Contract>;
  deleteContract(id: string): Promise<void>;

  // Plans
  getPlans(): Promise<Plan[]>;
  getPlan(id: string): Promise<Plan | undefined>;
  createPlan(plan: InsertPlan): Promise<Plan>;
  updatePlan(id: string, plan: Partial<InsertPlan>): Promise<Plan>;
  deletePlan(id: string): Promise<void>;

  // NPS Data
  getNpsData(): Promise<NpsData[]>;
  getNpsDataById(id: string): Promise<NpsData | undefined>;
  createNpsData(nps: InsertNpsData): Promise<NpsData>;

  // Complaints
  getComplaints(): Promise<Complaint[]>;
  createComplaint(complaint: InsertComplaint): Promise<Complaint>;

  // Forecasts
  getForecasts(): Promise<Forecast[]>;
  createForecast(forecast: InsertForecast): Promise<Forecast>;

  // Financial Metrics
  getFinancialMetrics(): Promise<FinancialMetric[]>;
  createFinancialMetric(metric: InsertFinancialMetric): Promise<FinancialMetric>;

  // Risk Indicators
  getRiskIndicators(): Promise<RiskIndicator[]>;
  createRiskIndicator(risk: InsertRiskIndicator): Promise<RiskIndicator>;

  // Campaigns
  getCampaigns(): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign>;
  deleteCampaign(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private services: Map<string, Service>;
  private contracts: Map<string, Contract>;
  private plans: Map<string, Plan>;
  private npsData: Map<string, NpsData>;
  private complaints: Map<string, Complaint>;
  private forecasts: Map<string, Forecast>;
  private financialMetrics: Map<string, FinancialMetric>;
  private riskIndicators: Map<string, RiskIndicator>;
  private campaigns: Map<string, Campaign>;

  constructor() {
    this.services = new Map();
    this.contracts = new Map();
    this.plans = new Map();
    this.npsData = new Map();
    this.complaints = new Map();
    this.forecasts = new Map();
    this.financialMetrics = new Map();
    this.riskIndicators = new Map();
    this.campaigns = new Map();
    this.initializeMockData();
  }

  private initializeMockData() {
    // Initialize some mock data for demonstration
    // Services
    const service1: Service = {
      id: randomUUID(),
      partnerName: "Vinpearl Hotels",
      serviceName: "Vinpearl Nha Trang Resort",
      serviceType: "hotel",
      quantity: 50,
      price: "2500000",
      quality: "Excellent",
      paymentStatus: "Paid",
      status: "Active",
      lastUpdated: new Date(),
      responsibleRole: "SP1",
    };
    this.services.set(service1.id, service1);

    // Contracts
    const contract1: Contract = {
      id: randomUUID(),
      contractNumber: "HDNT-2025-001",
      contractType: "HDNT",
      partnerName: "Vinpearl Hotels",
      productName: "Gói resort cao cấp",
      price: "150000000",
      paymentType: "Prepaid",
      cancellationPolicy: "Hủy trước 7 ngày: hoàn 80%, trước 3 ngày: hoàn 50%",
      commissionRate: "12.5",
      signedDate: new Date("2025-01-15"),
      signedBy: "Nguyễn Văn A",
      responsibleRole: "SP1",
    };
    this.contracts.set(contract1.id, contract1);

    // Plans
    const plan1: Plan = {
      id: randomUUID(),
      year: 2025,
      month: null,
      quarter: null,
      targetRevenue: "1500000000000",
      targetProfit: "450000000000",
      targetCustomers: 150000,
      servicesPlan: "Tăng cường tours cao cấp, mở rộng Đông Nam Á",
      estimatedGrossProfit: "400000000000",
      responsibleRole: "ĐHKD",
    };
    this.plans.set(plan1.id, plan1);

    // NPS Data
    const nps1: NpsData = {
      id: randomUUID(),
      quarter: 2,
      year: 2025,
      promoters: 1250,
      passives: 850,
      detractors: 400,
      npsScore: "52",
      responsibleRole: "CSKH",
    };
    this.npsData.set(nps1.id, nps1);

    // Financial Metrics
    const financial1: FinancialMetric = {
      id: randomUUID(),
      quarter: 2,
      year: 2025,
      ebitdaMargin: "18.5",
      operatingRatio: "75.2",
      roiOTA: "145",
      roiCRM: "128",
      roiAPIHub: "112",
      paybackPeriod: 24,
      responsibleRole: "TCKT",
    };
    this.financialMetrics.set(financial1.id, financial1);

    // Risk Indicators
    const risk1: RiskIndicator = {
      id: randomUUID(),
      month: 10,
      year: 2025,
      exchangeRateRisk: 6,
      visaRisk: 4,
      weatherRisk: 5,
      politicalRisk: 3,
      marketRiskIndex: "5.8",
      tourCancellationRate: "3.2",
      avgFlightPrice: "850",
      cancellationCost: "2500000000",
      responsibleRole: "PTKD",
    };
    this.riskIndicators.set(risk1.id, risk1);

    // Campaigns
    const campaign1: Campaign = {
      id: randomUUID(),
      campaignName: "Khuyến mãi mùa hè 2025",
      startDate: new Date("2025-06-01"),
      endDate: new Date("2025-08-31"),
      targetCustomers: 25000,
      targetRevenue: "300000000000",
      targetProfit: "75000000000",
      actualCustomers: 18500,
      actualRevenue: "250000000000",
      actualProfit: "62000000000",
      marketingCost: "15000000000",
      status: "Active",
      responsibleRole: "PTKD",
    };
    this.campaigns.set(campaign1.id, campaign1);
  }

  // Services
  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = {
      ...insertService,
      id,
      price: insertService.price.toString(),
      lastUpdated: new Date(),
    };
    this.services.set(id, service);
    return service;
  }

  async updateService(id: string, updates: Partial<InsertService>): Promise<Service> {
    const existing = this.services.get(id);
    if (!existing) throw new Error("Service not found");
    const updated: Service = {
      ...existing,
      ...updates,
      id,
      lastUpdated: new Date(),
    };
    this.services.set(id, updated);
    return updated;
  }

  async deleteService(id: string): Promise<void> {
    this.services.delete(id);
  }

  // Contracts
  async getContracts(): Promise<Contract[]> {
    return Array.from(this.contracts.values());
  }

  async getContract(id: string): Promise<Contract | undefined> {
    return this.contracts.get(id);
  }

  async createContract(insertContract: InsertContract): Promise<Contract> {
    const id = randomUUID();
    const contract: Contract = {
      ...insertContract,
      id,
      price: insertContract.price.toString(),
      commissionRate: insertContract.commissionRate?.toString() || null,
      signedDate: new Date(insertContract.signedDate),
    };
    this.contracts.set(id, contract);
    return contract;
  }

  async updateContract(id: string, updates: Partial<InsertContract>): Promise<Contract> {
    const existing = this.contracts.get(id);
    if (!existing) throw new Error("Contract not found");
    const updated: Contract = { ...existing, ...updates, id };
    this.contracts.set(id, updated);
    return updated;
  }

  async deleteContract(id: string): Promise<void> {
    this.contracts.delete(id);
  }

  // Plans
  async getPlans(): Promise<Plan[]> {
    return Array.from(this.plans.values());
  }

  async getPlan(id: string): Promise<Plan | undefined> {
    return this.plans.get(id);
  }

  async createPlan(insertPlan: InsertPlan): Promise<Plan> {
    const id = randomUUID();
    const plan: Plan = {
      ...insertPlan,
      id,
      targetRevenue: insertPlan.targetRevenue.toString(),
      targetProfit: insertPlan.targetProfit.toString(),
      estimatedGrossProfit: insertPlan.estimatedGrossProfit?.toString() || null,
    };
    this.plans.set(id, plan);
    return plan;
  }

  async updatePlan(id: string, updates: Partial<InsertPlan>): Promise<Plan> {
    const existing = this.plans.get(id);
    if (!existing) throw new Error("Plan not found");
    const updated: Plan = { ...existing, ...updates, id };
    this.plans.set(id, updated);
    return updated;
  }

  async deletePlan(id: string): Promise<void> {
    this.plans.delete(id);
  }

  // NPS Data
  async getNpsData(): Promise<NpsData[]> {
    return Array.from(this.npsData.values());
  }

  async getNpsDataById(id: string): Promise<NpsData | undefined> {
    return this.npsData.get(id);
  }

  async createNpsData(insertNps: InsertNpsData): Promise<NpsData> {
    const id = randomUUID();
    const total = insertNps.promoters + insertNps.passives + insertNps.detractors;
    const npsScore = total > 0
      ? (((insertNps.promoters - insertNps.detractors) / total) * 100).toFixed(2)
      : "0";
    const nps: NpsData = {
      ...insertNps,
      id,
      npsScore,
    };
    this.npsData.set(id, nps);
    return nps;
  }

  // Complaints
  async getComplaints(): Promise<Complaint[]> {
    return Array.from(this.complaints.values());
  }

  async createComplaint(insertComplaint: InsertComplaint): Promise<Complaint> {
    const id = randomUUID();
    const complaint: Complaint = {
      ...insertComplaint,
      id,
      complaintDate: new Date(insertComplaint.complaintDate),
      resolvedDate: insertComplaint.resolvedDate ? new Date(insertComplaint.resolvedDate) : null,
    };
    this.complaints.set(id, complaint);
    return complaint;
  }

  // Forecasts
  async getForecasts(): Promise<Forecast[]> {
    return Array.from(this.forecasts.values());
  }

  async createForecast(insertForecast: InsertForecast): Promise<Forecast> {
    const id = randomUUID();
    const forecast: Forecast = {
      ...insertForecast,
      id,
      forecastDate: new Date(insertForecast.forecastDate),
      forecastValue: insertForecast.forecastValue.toString(),
      confidence: insertForecast.confidence?.toString() || null,
      actualValue: insertForecast.actualValue?.toString() || null,
    };
    this.forecasts.set(id, forecast);
    return forecast;
  }

  // Financial Metrics
  async getFinancialMetrics(): Promise<FinancialMetric[]> {
    return Array.from(this.financialMetrics.values());
  }

  async createFinancialMetric(insertMetric: InsertFinancialMetric): Promise<FinancialMetric> {
    const id = randomUUID();
    const metric: FinancialMetric = {
      ...insertMetric,
      id,
      ebitdaMargin: insertMetric.ebitdaMargin?.toString() || null,
      operatingRatio: insertMetric.operatingRatio?.toString() || null,
      roiOTA: insertMetric.roiOTA?.toString() || null,
      roiCRM: insertMetric.roiCRM?.toString() || null,
      roiAPIHub: insertMetric.roiAPIHub?.toString() || null,
    };
    this.financialMetrics.set(id, metric);
    return metric;
  }

  // Risk Indicators
  async getRiskIndicators(): Promise<RiskIndicator[]> {
    return Array.from(this.riskIndicators.values());
  }

  async createRiskIndicator(insertRisk: InsertRiskIndicator): Promise<RiskIndicator> {
    const id = randomUUID();
    const avgRisk =
      (insertRisk.exchangeRateRisk +
        insertRisk.visaRisk +
        insertRisk.weatherRisk +
        insertRisk.politicalRisk) /
      4;
    const risk: RiskIndicator = {
      ...insertRisk,
      id,
      marketRiskIndex: avgRisk.toFixed(1),
      tourCancellationRate: insertRisk.tourCancellationRate?.toString() || null,
      avgFlightPrice: insertRisk.avgFlightPrice?.toString() || null,
      cancellationCost: insertRisk.cancellationCost?.toString() || null,
    };
    this.riskIndicators.set(id, risk);
    return risk;
  }

  // Campaigns
  async getCampaigns(): Promise<Campaign[]> {
    return Array.from(this.campaigns.values());
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    return this.campaigns.get(id);
  }

  async createCampaign(insertCampaign: InsertCampaign): Promise<Campaign> {
    const id = randomUUID();
    const campaign: Campaign = {
      ...insertCampaign,
      id,
      startDate: new Date(insertCampaign.startDate),
      endDate: new Date(insertCampaign.endDate),
      targetRevenue: insertCampaign.targetRevenue.toString(),
      targetProfit: insertCampaign.targetProfit.toString(),
      actualRevenue: insertCampaign.actualRevenue?.toString() || "0",
      actualProfit: insertCampaign.actualProfit?.toString() || "0",
      marketingCost: insertCampaign.marketingCost?.toString() || null,
    };
    this.campaigns.set(id, campaign);
    return campaign;
  }

  async updateCampaign(id: string, updates: Partial<InsertCampaign>): Promise<Campaign> {
    const existing = this.campaigns.get(id);
    if (!existing) throw new Error("Campaign not found");
    const updated: Campaign = { ...existing, ...updates, id };
    this.campaigns.set(id, updated);
    return updated;
  }

  async deleteCampaign(id: string): Promise<void> {
    this.campaigns.delete(id);
  }
}

export const storage = new MemStorage();
