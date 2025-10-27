import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertServiceSchema, 
  insertContractSchema, 
  insertPlanSchema, 
  insertNpsDataSchema, 
  insertNpsResponseSchema,
  insertActualRevenueSchema,
  insertFinancialInputSchema,
  insertRiskInputSchema,
  insertRiskIndicatorSchema, 
  insertFinancialMetricSchema, 
  insertCampaignSchema,
  insertComplaintSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // ==================== SERVICES API ====================
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  app.post("/api/services", async (req, res) => {
    try {
      const validated = insertServiceSchema.parse(req.body);
      const service = await storage.createService(validated);
      res.json(service);
    } catch (error) {
      res.status(400).json({ error: "Invalid service data" });
    }
  });

  // ==================== CONTRACTS API ====================
  app.get("/api/contracts", async (req, res) => {
    try {
      const contracts = await storage.getContracts();
      res.json(contracts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contracts" });
    }
  });

  app.post("/api/contracts", async (req, res) => {
    try {
      console.log("Contract POST body:", JSON.stringify(req.body, null, 2));
      const validated = insertContractSchema.parse(req.body);
      const contract = await storage.createContract(validated);
      res.json(contract);
    } catch (error) {
      console.error("Contract validation error:", error);
      if (error instanceof Error) {
        res.status(400).json({ error: "Invalid contract data", details: error.message });
      } else {
        res.status(400).json({ error: "Invalid contract data" });
      }
    }
  });

  // ==================== PLANS API ====================
  app.get("/api/plans", async (req, res) => {
    try {
      const plans = await storage.getPlans();
      res.json(plans);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch plans" });
    }
  });

  app.post("/api/plans", async (req, res) => {
    try {
      const validated = insertPlanSchema.parse(req.body);
      const plan = await storage.createPlan(validated);
      res.json(plan);
    } catch (error) {
      res.status(400).json({ error: "Invalid plan data" });
    }
  });

  app.get("/api/plan/targets", async (req, res) => {
    try {
      const plans = await storage.getPlans();
      const currentYear = new Date().getFullYear();
      const yearPlans = plans.filter(p => p.year === currentYear);
      
      const totalTarget = yearPlans.reduce((sum, p) => sum + parseFloat(p.targetRevenue.toString()), 0);
      const mockActual = totalTarget * 0.825; // 82.5% completion
      
      res.json({
        completion: (mockActual / totalTarget) * 100,
        target: totalTarget,
        actual: mockActual,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch targets" });
    }
  });

  // ==================== NPS DATA API ====================
  app.get("/api/nps", async (req, res) => {
    try {
      const npsData = await storage.getNpsData();
      res.json(npsData);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch NPS data" });
    }
  });

  app.get("/api/nps/latest", async (req, res) => {
    try {
      const npsData = await storage.getNpsData();
      const latest = npsData.sort((a, b) => b.year - a.year || b.quarter - a.quarter)[0];
      res.json(latest || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch latest NPS" });
    }
  });

  app.post("/api/nps", async (req, res) => {
    try {
      const validated = insertNpsDataSchema.parse(req.body);
      const nps = await storage.createNpsData(validated);
      res.json(nps);
    } catch (error) {
      res.status(400).json({ error: "Invalid NPS data" });
    }
  });

  // ==================== COMPLAINTS API ====================
  app.get("/api/complaints", async (req, res) => {
    try {
      const complaints = await storage.getComplaints();
      res.json(complaints);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch complaints" });
    }
  });

  app.get("/api/complaints/stats", async (req, res) => {
    try {
      const complaints = await storage.getComplaints();
      const resolvedComplaints = complaints.filter(c => c.resolvedDate && c.status === "Đã giải quyết");
      const resolvedWithin48h = resolvedComplaints.filter(c => {
        if (!c.resolvedDate || !c.receivedDate) return false;
        const diffMs = new Date(c.resolvedDate).getTime() - new Date(c.receivedDate).getTime();
        const diffHours = diffMs / (1000 * 60 * 60);
        return diffHours <= 48;
      }).length;
      
      const resolutionRate = resolvedComplaints.length > 0 
        ? (resolvedWithin48h / resolvedComplaints.length) * 100 
        : 87.5;
      
      res.json({
        total: complaints.length,
        resolved: resolvedComplaints.length,
        resolvedWithin48h,
        resolutionRate,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // ==================== FINANCIAL METRICS API ====================
  app.get("/api/financial-metrics", async (req, res) => {
    try {
      const metrics = await storage.getFinancialMetrics();
      res.json(metrics.sort((a, b) => b.year - a.year || b.quarter - a.quarter));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch financial metrics" });
    }
  });

  app.post("/api/financial-metrics", async (req, res) => {
    try {
      const validated = insertFinancialMetricSchema.parse(req.body);
      const metric = await storage.createFinancialMetric(validated);
      res.json(metric);
    } catch (error) {
      res.status(400).json({ error: "Invalid financial metric data" });
    }
  });

  // ==================== RISK INDICATORS API ====================
  app.get("/api/risk-indicators", async (req, res) => {
    try {
      const indicators = await storage.getRiskIndicators();
      res.json(indicators.sort((a, b) => b.year - a.year || b.month - a.month));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch risk indicators" });
    }
  });

  app.post("/api/risk-indicators", async (req, res) => {
    try {
      const validated = insertRiskIndicatorSchema.parse(req.body);
      const indicator = await storage.createRiskIndicator(validated);
      res.json(indicator);
    } catch (error) {
      res.status(400).json({ error: "Invalid risk indicator data" });
    }
  });

  // ==================== CAMPAIGNS API ====================
  app.get("/api/campaigns", async (req, res) => {
    try {
      const campaigns = await storage.getCampaigns();
      res.json(campaigns);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch campaigns" });
    }
  });

  app.post("/api/campaigns", async (req, res) => {
    try {
      const validated = insertCampaignSchema.parse(req.body);
      const campaign = await storage.createCampaign(validated);
      res.json(campaign);
    } catch (error) {
      res.status(400).json({ error: "Invalid campaign data" });
    }
  });

  // ==================== MOCK APIs - DATANET ====================
  app.get("/api/datanet/revenue", async (req, res) => {
    try {
      res.json({
        totalRevenue: 125000000000,
        grossProfit: 35000000000,
        avgOrderValue: 15000000,
        yoyGrowth: 18.5,
        revenueByRegion: [
          { region: "Miền Bắc", revenue: 45000000000 },
          { region: "Miền Trung", revenue: 25000000000 },
          { region: "Miền Nam", revenue: 40000000000 },
          { region: "Miền Tây", revenue: 15000000000 },
        ],
        revenueByCustomerType: [
          { type: "FIT", revenue: 30000000000, percentage: 24 },
          { type: "GIT", revenue: 45000000000, percentage: 36 },
          { type: "Inbound", revenue: 25000000000, percentage: 20 },
          { type: "Outbound", revenue: 25000000000, percentage: 20 },
        ],
        trend: [
          { date: "T1", revenue: 95000000000, profit: 25000000000 },
          { date: "T2", revenue: 102000000000, profit: 28000000000 },
          { date: "T3", revenue: 108000000000, profit: 30000000000 },
          { date: "T4", revenue: 115000000000, profit: 32000000000 },
          { date: "T5", revenue: 120000000000, profit: 34000000000 },
          { date: "T6", revenue: 125000000000, profit: 35000000000 },
        ],
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch revenue data" });
    }
  });

  app.get("/api/datanet/tours", async (req, res) => {
    try {
      res.json([
        {
          tourId: "T001",
          tourName: "Hạ Long - Cát Bà 3N2Đ",
          destination: "Hạ Long",
          revenue: 45000000000,
          profitMargin: 28.5,
          completionRate: 95,
          isNew: false,
        },
        {
          tourId: "T002",
          tourName: "Đà Nẵng - Hội An 4N3Đ",
          destination: "Đà Nẵng",
          revenue: 38000000000,
          profitMargin: 25.2,
          completionRate: 88,
          isNew: false,
        },
        {
          tourId: "T003",
          tourName: "Phú Quốc Resort 5N4Đ",
          destination: "Phú Quốc",
          revenue: 35000000000,
          profitMargin: 30.1,
          completionRate: 92,
          isNew: true,
          timeToMarket: 45,
        },
        {
          tourId: "T004",
          tourName: "Nha Trang Biển Xanh 3N2Đ",
          destination: "Nha Trang",
          revenue: 30000000000,
          profitMargin: 22.8,
          completionRate: 85,
          isNew: false,
        },
        {
          tourId: "T005",
          tourName: "Sapa Mây Trắng 2N1Đ",
          destination: "Sapa",
          revenue: 25000000000,
          profitMargin: 26.5,
          completionRate: 78,
          isNew: false,
        },
        {
          tourId: "T006",
          tourName: "Singapore - Malaysia 5N4Đ",
          destination: "Singapore",
          revenue: 22000000000,
          profitMargin: 18.5,
          completionRate: 65,
          isNew: false,
        },
        {
          tourId: "T007",
          tourName: "Thái Lan Bangkok - Pattaya 4N3Đ",
          destination: "Bangkok",
          revenue: 20000000000,
          profitMargin: 21.2,
          completionRate: 82,
          isNew: false,
        },
        {
          tourId: "T008",
          tourName: "Đài Loan Tự Do 5N4Đ",
          destination: "Đài Loan",
          revenue: 18000000000,
          profitMargin: 19.8,
          completionRate: 74,
          isNew: true,
          timeToMarket: 60,
        },
        {
          tourId: "T009",
          tourName: "Đà Lạt Lãng Mạn 3N2Đ",
          destination: "Đà Lạt",
          revenue: 16000000000,
          profitMargin: 24.5,
          completionRate: 89,
          isNew: false,
        },
        {
          tourId: "T010",
          tourName: "Mũi Né Resort 2N1Đ",
          destination: "Mũi Né",
          revenue: 15000000000,
          profitMargin: 23.2,
          completionRate: 68,
          isNew: false,
        },
      ]);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tours" });
    }
  });

  app.get("/api/datanet/branches", async (req, res) => {
    try {
      res.json([
        {
          branchId: "B001",
          branchName: "Chi nhánh Hà Nội",
          region: "Miền Bắc",
          revenue: 35000000000,
          grossProfit: 10500000000,
          planCompletion: 95.5,
          alertLevel: "success",
        },
        {
          branchId: "B002",
          branchName: "Chi nhánh HCM",
          region: "Miền Nam",
          revenue: 42000000000,
          grossProfit: 13000000000,
          planCompletion: 105.2,
          alertLevel: "success",
        },
        {
          branchId: "B003",
          branchName: "Chi nhánh Đà Nẵng",
          region: "Miền Trung",
          revenue: 25000000000,
          grossProfit: 7500000000,
          planCompletion: 92.8,
          alertLevel: "success",
        },
        {
          branchId: "B004",
          branchName: "Chi nhánh Cần Thơ",
          region: "Miền Tây",
          revenue: 15000000000,
          grossProfit: 4200000000,
          planCompletion: 88.5,
          alertLevel: "success",
        },
        {
          branchId: "B005",
          branchName: "Chi nhánh Hải Phòng",
          region: "Miền Bắc",
          revenue: 12000000000,
          grossProfit: 3600000000,
          planCompletion: 82.3,
          alertLevel: "warning",
        },
        {
          branchId: "B006",
          branchName: "Chi nhánh Huế",
          region: "Miền Trung",
          revenue: 8000000000,
          grossProfit: 2400000000,
          planCompletion: 76.8,
          alertLevel: "danger",
        },
        {
          branchId: "B007",
          branchName: "Chi nhánh Nha Trang",
          region: "Miền Trung",
          revenue: 18000000000,
          grossProfit: 5400000000,
          planCompletion: 94.2,
          alertLevel: "success",
        },
        {
          branchId: "B008",
          branchName: "Chi nhánh Vũng Tàu",
          region: "Miền Nam",
          revenue: 10000000000,
          grossProfit: 3000000000,
          planCompletion: 86.5,
          alertLevel: "success",
        },
        {
          branchId: "B009",
          branchName: "Chi nhánh Quy Nhơn",
          region: "Miền Trung",
          revenue: 7000000000,
          grossProfit: 2100000000,
          planCompletion: 78.9,
          alertLevel: "danger",
        },
        {
          branchId: "B010",
          branchName: "Chi nhánh Phú Quốc",
          region: "Miền Nam",
          revenue: 22000000000,
          grossProfit: 6800000000,
          planCompletion: 98.7,
          alertLevel: "success",
        },
        {
          branchId: "B011",
          branchName: "Chi nhánh Hạ Long",
          region: "Miền Bắc",
          revenue: 16000000000,
          grossProfit: 4800000000,
          planCompletion: 91.2,
          alertLevel: "success",
        },
        {
          branchId: "B012",
          branchName: "Chi nhánh Đà Lạt",
          region: "Miền Trung",
          revenue: 14000000000,
          grossProfit: 4200000000,
          planCompletion: 89.5,
          alertLevel: "success",
        },
      ]);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch branches" });
    }
  });

  // ==================== MOCK APIs - PPM ====================
  app.get("/api/ppm/partners", async (req, res) => {
    try {
      res.json({
        total: 45,
        active: 42,
        pending: 3,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch partners" });
    }
  });

  // ==================== MOCK APIs - ETOUR ====================
  app.get("/api/etour/customers", async (req, res) => {
    try {
      res.json({
        totalCustomers: 12500,
        fitCount: 4500,
        gitCount: 5200,
        inboundCount: 1800,
        outboundCount: 1000,
        repeatRate: 42.5,
        trend: [
          { date: "T1", customers: 10500 },
          { date: "T2", customers: 11000 },
          { date: "T3", customers: 11200 },
          { date: "T4", customers: 11800 },
          { date: "T5", customers: 12200 },
          { date: "T6", customers: 12500 },
        ],
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch customers" });
    }
  });

  // ==================== NPS RESPONSES API (NEW) ====================
  app.get("/api/nps-responses", async (req, res) => {
    try {
      const responses = await storage.getNpsResponses();
      res.json(responses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch NPS responses" });
    }
  });

  app.post("/api/nps-responses", async (req, res) => {
    try {
      const validated = insertNpsResponseSchema.parse(req.body);
      const response = await storage.createNpsResponse(validated);
      res.json(response);
    } catch (error) {
      console.error("NPS Response validation error:", error);
      res.status(400).json({ error: "Invalid NPS response data" });
    }
  });

  // ==================== ACTUAL REVENUE API (NEW) ====================
  app.get("/api/actual-revenue", async (req, res) => {
    try {
      const revenue = await storage.getActualRevenue();
      res.json(revenue);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch actual revenue" });
    }
  });

  app.post("/api/actual-revenue", async (req, res) => {
    try {
      const validated = insertActualRevenueSchema.parse(req.body);
      const revenue = await storage.createActualRevenue(validated);
      res.json(revenue);
    } catch (error) {
      console.error("Actual Revenue validation error:", error);
      res.status(400).json({ error: "Invalid actual revenue data" });
    }
  });

  // ==================== FINANCIAL INPUTS API (NEW) ====================
  app.get("/api/financial-inputs", async (req, res) => {
    try {
      const inputs = await storage.getFinancialInputs();
      res.json(inputs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch financial inputs" });
    }
  });

  app.post("/api/financial-inputs", async (req, res) => {
    try {
      const validated = insertFinancialInputSchema.parse(req.body);
      const input = await storage.createFinancialInput(validated);
      res.json(input);
    } catch (error) {
      console.error("Financial Input validation error:", error);
      res.status(400).json({ error: "Invalid financial input data" });
    }
  });

  // ==================== RISK INPUTS API (NEW) ====================
  app.get("/api/risk-inputs", async (req, res) => {
    try {
      const inputs = await storage.getRiskInputs();
      res.json(inputs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch risk inputs" });
    }
  });

  app.post("/api/risk-inputs", async (req, res) => {
    try {
      const validated = insertRiskInputSchema.parse(req.body);
      const input = await storage.createRiskInput(validated);
      res.json(input);
    } catch (error) {
      console.error("Risk Input validation error:", error);
      res.status(400).json({ error: "Invalid risk input data" });
    }
  });

  // ==================== COMPLAINTS API (UPDATED) ====================
  app.post("/api/complaints", async (req, res) => {
    try {
      const validated = insertComplaintSchema.parse(req.body);
      const complaint = await storage.createComplaint(validated);
      res.json(complaint);
    } catch (error) {
      console.error("Complaint validation error:", error);
      res.status(400).json({ error: "Invalid complaint data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
