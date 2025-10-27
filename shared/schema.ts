import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ==================== USER & ROLE ====================
export const roles = ["SP1", "SP2", "SP3", "PTKD", "TCKT", "CSKH", "ĐHKD", "ĐVKD", "R&D", "Admin"] as const;
export type UserRole = typeof roles[number];

// ==================== BUSINESS HEALTH DATA ====================
export interface RevenueData {
  totalRevenue: number;
  grossProfit: number;
  revenueByRegion: { region: string; revenue: number }[];
  revenueByCustomerType: { type: string; revenue: number; percentage: number }[];
  avgOrderValue: number;
  yoyGrowth: number;
  trend: { date: string; revenue: number; profit: number }[];
}

// ==================== SERVICE REPOSITORY ====================
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  partnerName: text("partner_name").notNull(),
  serviceName: text("service_name").notNull(),
  serviceType: text("service_type").notNull(), // hotel, flight, transport, tour
  quantity: integer("quantity").notNull().default(0),
  price: decimal("price", { precision: 15, scale: 2 }).notNull(),
  quality: text("quality").notNull().default("Good"), // Excellent, Good, Fair, Poor
  paymentStatus: text("payment_status").notNull().default("Pending"), // Paid, Pending, Overdue
  status: text("status").notNull().default("Active"), // Active, Cancelled, Released
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertServiceSchema = createInsertSchema(services).omit({ 
  id: true, 
  lastUpdated: true 
});
export type InsertService = z.infer<typeof insertServiceSchema>;
export type Service = typeof services.$inferSelect;

// ==================== CONTRACT MANAGEMENT ====================
export const contracts = pgTable("contracts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contractNumber: text("contract_number").notNull().unique(),
  contractType: text("contract_type").notNull(), // HDNT (Hợp đồng nguyên tắc), Group
  partnerName: text("partner_name").notNull(),
  productName: text("product_name").notNull(),
  price: decimal("price", { precision: 15, scale: 2 }).notNull(),
  paymentType: text("payment_type").notNull(), // Prepaid, Postpaid
  cancellationPolicy: text("cancellation_policy"),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }),
  signedDate: timestamp("signed_date").notNull(),
  signedBy: text("signed_by").notNull(),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertContractSchema = createInsertSchema(contracts).omit({ id: true }).extend({
  signedDate: z.union([z.date(), z.string().transform((val) => new Date(val))]),
});
export type InsertContract = z.infer<typeof insertContractSchema>;
export type Contract = typeof contracts.$inferSelect;

// ==================== PLANNING DATA ====================
export const plans = pgTable("plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  year: integer("year").notNull(),
  month: integer("month"),
  quarter: integer("quarter"),
  targetRevenue: decimal("target_revenue", { precision: 16, scale: 2 }).notNull(),
  targetProfit: decimal("target_profit", { precision: 16, scale: 2 }).notNull(),
  targetCustomers: integer("target_customers").notNull(),
  servicesPlan: text("services_plan"),
  estimatedGrossProfit: decimal("estimated_gross_profit", { precision: 16, scale: 2 }),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertPlanSchema = createInsertSchema(plans).omit({ id: true });
export type InsertPlan = z.infer<typeof insertPlanSchema>;
export type Plan = typeof plans.$inferSelect;

// ==================== PRODUCT & TOUR DATA ====================
export interface TourPerformance {
  tourId: string;
  tourName: string;
  destination: string;
  revenue: number;
  profitMargin: number;
  completionRate: number;
  isNew: boolean;
  timeToMarket?: number; // days
}

// ==================== CUSTOMER DATA ====================
export interface CustomerMetrics {
  totalCustomers: number;
  fitCount: number;
  gitCount: number;
  inboundCount: number;
  outboundCount: number;
  repeatRate: number;
  trend: { date: string; customers: number }[];
}

// ==================== NPS & CUSTOMER SERVICE ====================
// NPS Data - Aggregated by quarter (kept for backward compatibility)
export const npsData = pgTable("nps_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  quarter: integer("quarter").notNull(),
  year: integer("year").notNull(),
  promoters: integer("promoters").notNull().default(0),
  passives: integer("passives").notNull().default(0),
  detractors: integer("detractors").notNull().default(0),
  npsScore: decimal("nps_score", { precision: 5, scale: 2 }),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertNpsDataSchema = createInsertSchema(npsData).omit({ id: true, npsScore: true });
export type InsertNpsData = z.infer<typeof insertNpsDataSchema>;
export type NpsData = typeof npsData.$inferSelect;

// NPS Responses - Individual customer responses (NEW)
export const npsResponses = pgTable("nps_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  surveyDate: timestamp("survey_date").notNull().defaultNow(),
  customerId: text("customer_id").notNull(),
  npsScore: integer("nps_score").notNull(), // 0-10
  tourType: text("tour_type").notNull(), // FIT, GIT, Inbound, Outbound
  isReturningCustomer: boolean("is_returning_customer").notNull().default(false),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertNpsResponseSchema = createInsertSchema(npsResponses).omit({ id: true, surveyDate: true });
export type InsertNpsResponse = z.infer<typeof insertNpsResponseSchema>;
export type NpsResponse = typeof npsResponses.$inferSelect;

// Complaints - Customer complaints (EXPANDED)
export const complaints = pgTable("complaints", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  receivedDate: timestamp("received_date").notNull().defaultNow(),
  customerId: text("customer_id").notNull(),
  complaintType: text("complaint_type").notNull(), // Dịch vụ, Lịch trình, Giá cả, Khác
  severity: text("severity").notNull(), // Thấp, Trung bình, Cao
  resolvedDate: timestamp("resolved_date"),
  status: text("status").notNull().default("Đang xử lý"), // Đang xử lý, Đã giải quyết, Đóng
  responsibleRole: text("responsible_role").notNull(),
});

export const insertComplaintSchema = createInsertSchema(complaints).omit({ id: true, receivedDate: true });
export type InsertComplaint = z.infer<typeof insertComplaintSchema>;
export type Complaint = typeof complaints.$inferSelect;

// ==================== FORECASTING ====================
export const forecasts = pgTable("forecasts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  forecastType: text("forecast_type").notNull(), // booking, revenue, risk
  period: text("period").notNull(), // week, month, quarter
  forecastDate: timestamp("forecast_date").notNull(),
  forecastValue: decimal("forecast_value", { precision: 12, scale: 2 }).notNull(),
  confidence: decimal("confidence", { precision: 5, scale: 2 }),
  actualValue: decimal("actual_value", { precision: 12, scale: 2 }),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertForecastSchema = createInsertSchema(forecasts).omit({ id: true });
export type InsertForecast = z.infer<typeof insertForecastSchema>;
export type Forecast = typeof forecasts.$inferSelect;

// ==================== BRANCH PERFORMANCE ====================
export interface BranchPerformance {
  branchId: string;
  branchName: string;
  region: string; // Miền Bắc, Miền Trung, Miền Nam, Miền Tây
  revenue: number;
  grossProfit: number;
  planCompletion: number; // percentage
  alertLevel?: "success" | "warning" | "danger"; // based on <85% plan
}

// ==================== FINANCIAL & STRATEGIC ====================
export const financialMetrics = pgTable("financial_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  quarter: integer("quarter").notNull(),
  year: integer("year").notNull(),
  ebitdaMargin: decimal("ebitda_margin", { precision: 5, scale: 2 }),
  operatingRatio: decimal("operating_ratio", { precision: 5, scale: 2 }),
  roiOTA: decimal("roi_ota", { precision: 5, scale: 2 }),
  roiCRM: decimal("roi_crm", { precision: 5, scale: 2 }),
  roiAPIHub: decimal("roi_api_hub", { precision: 5, scale: 2 }),
  paybackPeriod: integer("payback_period"), // months
  responsibleRole: text("responsible_role").notNull(),
});

export const insertFinancialMetricSchema = createInsertSchema(financialMetrics).omit({ id: true });
export type InsertFinancialMetric = z.infer<typeof insertFinancialMetricSchema>;
export type FinancialMetric = typeof financialMetrics.$inferSelect;

// ==================== RISK MANAGEMENT ====================
export const riskIndicators = pgTable("risk_indicators", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  month: integer("month").notNull(),
  year: integer("year").notNull(),
  exchangeRateRisk: integer("exchange_rate_risk").notNull().default(5), // 1-10 scale
  visaRisk: integer("visa_risk").notNull().default(5),
  weatherRisk: integer("weather_risk").notNull().default(5),
  politicalRisk: integer("political_risk").notNull().default(5),
  marketRiskIndex: decimal("market_risk_index", { precision: 5, scale: 2 }),
  tourCancellationRate: decimal("tour_cancellation_rate", { precision: 5, scale: 2 }),
  avgFlightPrice: decimal("avg_flight_price", { precision: 10, scale: 2 }),
  cancellationCost: decimal("cancellation_cost", { precision: 16, scale: 2 }),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertRiskIndicatorSchema = createInsertSchema(riskIndicators).omit({ 
  id: true, 
  marketRiskIndex: true 
});
export type InsertRiskIndicator = z.infer<typeof insertRiskIndicatorSchema>;
export type RiskIndicator = typeof riskIndicators.$inferSelect;

// ==================== CAMPAIGN & MARKETING ====================
export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  campaignName: text("campaign_name").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  targetCustomers: integer("target_customers").notNull(),
  targetRevenue: decimal("target_revenue", { precision: 16, scale: 2 }).notNull(),
  targetProfit: decimal("target_profit", { precision: 16, scale: 2 }).notNull(),
  actualCustomers: integer("actual_customers").default(0),
  actualRevenue: decimal("actual_revenue", { precision: 16, scale: 2 }).default("0"),
  actualProfit: decimal("actual_profit", { precision: 16, scale: 2 }).default("0"),
  marketingCost: decimal("marketing_cost", { precision: 16, scale: 2 }),
  status: text("status").notNull().default("Active"), // Active, Completed, Cancelled
  responsibleRole: text("responsible_role").notNull(),
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({ id: true });
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaigns.$inferSelect;

// ==================== ACTUAL REVENUE (NEW) ====================
export const actualRevenue = pgTable("actual_revenue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: timestamp("date").notNull(),
  customerType: text("customer_type").notNull(), // FIT, GIT, Inbound, Outbound
  customerCount: integer("customer_count").notNull().default(0),
  revenue: decimal("revenue", { precision: 16, scale: 2 }).notNull(),
  cost: decimal("cost", { precision: 16, scale: 2 }).notNull(),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertActualRevenueSchema = createInsertSchema(actualRevenue).omit({ id: true });
export type InsertActualRevenue = z.infer<typeof insertActualRevenueSchema>;
export type ActualRevenue = typeof actualRevenue.$inferSelect;

// ==================== FINANCIAL INPUTS (NEW) ====================
export const financialInputs = pgTable("financial_inputs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  year: integer("year").notNull(),
  month: integer("month").notNull(),
  operatingCost: decimal("operating_cost", { precision: 16, scale: 2 }).notNull(),
  marketingCost: decimal("marketing_cost", { precision: 16, scale: 2 }).notNull(),
  personnelCost: decimal("personnel_cost", { precision: 16, scale: 2 }).notNull(),
  otherCost: decimal("other_cost", { precision: 16, scale: 2 }).notNull().default("0"),
  otaInvestment: decimal("ota_investment", { precision: 16, scale: 2 }).default("0"),
  crmInvestment: decimal("crm_investment", { precision: 16, scale: 2 }).default("0"),
  apiHubInvestment: decimal("api_hub_investment", { precision: 16, scale: 2 }).default("0"),
  responsibleRole: text("responsible_role").notNull(),
});

export const insertFinancialInputSchema = createInsertSchema(financialInputs).omit({ id: true });
export type InsertFinancialInput = z.infer<typeof insertFinancialInputSchema>;
export type FinancialInput = typeof financialInputs.$inferSelect;

// ==================== RISK INPUTS (NEW) ====================
export const riskInputs = pgTable("risk_inputs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  year: integer("year").notNull(),
  month: integer("month").notNull(),
  cancelledTours: integer("cancelled_tours").notNull().default(0),
  totalTours: integer("total_tours").notNull(),
  cancellationCost: decimal("cancellation_cost", { precision: 16, scale: 2 }).notNull().default("0"),
  avgFlightPrice: decimal("avg_flight_price", { precision: 10, scale: 2 }).notNull(), // USD
  marketRiskIndex: decimal("market_risk_index", { precision: 3, scale: 1 }).notNull(), // 1-10
  responsibleRole: text("responsible_role").notNull(),
});

export const insertRiskInputSchema = createInsertSchema(riskInputs).omit({ id: true });
export type InsertRiskInput = z.infer<typeof insertRiskInputSchema>;
export type RiskInput = typeof riskInputs.$inferSelect;

// ==================== DATE RANGE FILTER ====================
export interface DateRange {
  from: Date;
  to: Date;
}

export type TimeFilter = "day" | "week" | "month" | "quarter" | "year";
