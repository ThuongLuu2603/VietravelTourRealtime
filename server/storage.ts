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
  services,
  contracts,
  plans,
  npsData,
  complaints,
  forecasts,
  financialMetrics,
  riskIndicators,
  campaigns,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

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

export class DatabaseStorage implements IStorage {
  // Services
  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async getService(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service || undefined;
  }

  async createService(insertService: InsertService): Promise<Service> {
    const [service] = await db
      .insert(services)
      .values(insertService)
      .returning();
    return service;
  }

  async updateService(id: string, updates: Partial<InsertService>): Promise<Service> {
    const [service] = await db
      .update(services)
      .set(updates)
      .where(eq(services.id, id))
      .returning();
    if (!service) throw new Error("Service not found");
    return service;
  }

  async deleteService(id: string): Promise<void> {
    await db.delete(services).where(eq(services.id, id));
  }

  // Contracts
  async getContracts(): Promise<Contract[]> {
    return await db.select().from(contracts);
  }

  async getContract(id: string): Promise<Contract | undefined> {
    const [contract] = await db.select().from(contracts).where(eq(contracts.id, id));
    return contract || undefined;
  }

  async createContract(insertContract: InsertContract): Promise<Contract> {
    const [contract] = await db
      .insert(contracts)
      .values(insertContract)
      .returning();
    return contract;
  }

  async updateContract(id: string, updates: Partial<InsertContract>): Promise<Contract> {
    const [contract] = await db
      .update(contracts)
      .set(updates)
      .where(eq(contracts.id, id))
      .returning();
    if (!contract) throw new Error("Contract not found");
    return contract;
  }

  async deleteContract(id: string): Promise<void> {
    await db.delete(contracts).where(eq(contracts.id, id));
  }

  // Plans
  async getPlans(): Promise<Plan[]> {
    return await db.select().from(plans);
  }

  async getPlan(id: string): Promise<Plan | undefined> {
    const [plan] = await db.select().from(plans).where(eq(plans.id, id));
    return plan || undefined;
  }

  async createPlan(insertPlan: InsertPlan): Promise<Plan> {
    const [plan] = await db
      .insert(plans)
      .values(insertPlan)
      .returning();
    return plan;
  }

  async updatePlan(id: string, updates: Partial<InsertPlan>): Promise<Plan> {
    const [plan] = await db
      .update(plans)
      .set(updates)
      .where(eq(plans.id, id))
      .returning();
    if (!plan) throw new Error("Plan not found");
    return plan;
  }

  async deletePlan(id: string): Promise<void> {
    await db.delete(plans).where(eq(plans.id, id));
  }

  // NPS Data
  async getNpsData(): Promise<NpsData[]> {
    return await db.select().from(npsData);
  }

  async getNpsDataById(id: string): Promise<NpsData | undefined> {
    const [nps] = await db.select().from(npsData).where(eq(npsData.id, id));
    return nps || undefined;
  }

  async createNpsData(insertNps: InsertNpsData): Promise<NpsData> {
    const [nps] = await db
      .insert(npsData)
      .values(insertNps)
      .returning();
    return nps;
  }

  // Complaints
  async getComplaints(): Promise<Complaint[]> {
    return await db.select().from(complaints);
  }

  async createComplaint(insertComplaint: InsertComplaint): Promise<Complaint> {
    const [complaint] = await db
      .insert(complaints)
      .values(insertComplaint)
      .returning();
    return complaint;
  }

  // Forecasts
  async getForecasts(): Promise<Forecast[]> {
    return await db.select().from(forecasts);
  }

  async createForecast(insertForecast: InsertForecast): Promise<Forecast> {
    const [forecast] = await db
      .insert(forecasts)
      .values(insertForecast)
      .returning();
    return forecast;
  }

  // Financial Metrics
  async getFinancialMetrics(): Promise<FinancialMetric[]> {
    return await db.select().from(financialMetrics);
  }

  async createFinancialMetric(insertMetric: InsertFinancialMetric): Promise<FinancialMetric> {
    const [metric] = await db
      .insert(financialMetrics)
      .values(insertMetric)
      .returning();
    return metric;
  }

  // Risk Indicators
  async getRiskIndicators(): Promise<RiskIndicator[]> {
    return await db.select().from(riskIndicators);
  }

  async createRiskIndicator(insertRisk: InsertRiskIndicator): Promise<RiskIndicator> {
    const [risk] = await db
      .insert(riskIndicators)
      .values(insertRisk)
      .returning();
    return risk;
  }

  // Campaigns
  async getCampaigns(): Promise<Campaign[]> {
    return await db.select().from(campaigns);
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign || undefined;
  }

  async createCampaign(insertCampaign: InsertCampaign): Promise<Campaign> {
    const [campaign] = await db
      .insert(campaigns)
      .values(insertCampaign)
      .returning();
    return campaign;
  }

  async updateCampaign(id: string, updates: Partial<InsertCampaign>): Promise<Campaign> {
    const [campaign] = await db
      .update(campaigns)
      .set(updates)
      .where(eq(campaigns.id, id))
      .returning();
    if (!campaign) throw new Error("Campaign not found");
    return campaign;
  }

  async deleteCampaign(id: string): Promise<void> {
    await db.delete(campaigns).where(eq(campaigns.id, id));
  }
}

export const storage = new DatabaseStorage();
