import { db } from "./db";
import {
  services,
  contracts,
  plans,
  npsData,
  financialMetrics,
  riskIndicators,
  campaigns,
} from "@shared/schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing data (in correct order to avoid foreign key issues)
  console.log("🧹 Clearing existing data...");
  await db.delete(campaigns);
  await db.delete(riskIndicators);
  await db.delete(financialMetrics);
  await db.delete(npsData);
  await db.delete(plans);
  await db.delete(contracts);
  await db.delete(services);
  console.log("✅ Existing data cleared");

  // Seed Services
  const service1 = await db.insert(services).values({
    partnerName: "Vinpearl Hotels",
    serviceName: "Vinpearl Nha Trang Resort",
    serviceType: "hotel",
    quantity: 50,
    price: "2500000",
    quality: "Excellent",
    paymentStatus: "Paid",
    status: "Active",
    responsibleRole: "SP1",
  }).returning();

  const service2 = await db.insert(services).values({
    partnerName: "Vietnam Airlines",
    serviceName: "Domestic Flight Services",
    serviceType: "flight",
    quantity: 200,
    price: "1500000",
    quality: "Good",
    paymentStatus: "Paid",
    status: "Active",
    responsibleRole: "SP2",
  }).returning();

  console.log(`✅ Seeded ${2} services`);

  // Seed Contracts
  const contract1 = await db.insert(contracts).values({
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
  }).returning();

  console.log(`✅ Seeded ${1} contract`);

  // Seed Plans
  const plan1 = await db.insert(plans).values({
    year: 2025,
    month: null,
    quarter: null,
    targetRevenue: "1500000000000",
    targetProfit: "450000000000",
    targetCustomers: 150000,
    servicesPlan: "Tăng cường tours cao cấp, mở rộng Đông Nam Á",
    estimatedGrossProfit: "400000000000",
    responsibleRole: "ĐHKD",
  }).returning();

  console.log(`✅ Seeded ${1} plan`);

  // Seed NPS Data
  const nps1 = await db.insert(npsData).values({
    quarter: 2,
    year: 2025,
    promoters: 1250,
    passives: 850,
    detractors: 400,
    responsibleRole: "CSKH",
  }).returning();

  const nps2 = await db.insert(npsData).values({
    quarter: 1,
    year: 2025,
    promoters: 1180,
    passives: 920,
    detractors: 450,
    responsibleRole: "CSKH",
  }).returning();

  console.log(`✅ Seeded ${2} NPS data points`);

  // Seed Financial Metrics
  const financial1 = await db.insert(financialMetrics).values({
    quarter: 2,
    year: 2025,
    ebitdaMargin: "18.5",
    operatingRatio: "75.2",
    roiOTA: "145",
    roiCRM: "128",
    roiAPIHub: "112",
    paybackPeriod: 24,
    responsibleRole: "TCKT",
  }).returning();

  const financial2 = await db.insert(financialMetrics).values({
    quarter: 1,
    year: 2025,
    ebitdaMargin: "17.2",
    operatingRatio: "76.8",
    roiOTA: "138",
    roiCRM: "121",
    roiAPIHub: "105",
    paybackPeriod: 26,
    responsibleRole: "TCKT",
  }).returning();

  console.log(`✅ Seeded ${2} financial metrics`);

  // Seed Risk Indicators
  const risk1 = await db.insert(riskIndicators).values({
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
  }).returning();

  const risk2 = await db.insert(riskIndicators).values({
    month: 9,
    year: 2025,
    exchangeRateRisk: 5,
    visaRisk: 3,
    weatherRisk: 6,
    politicalRisk: 3,
    marketRiskIndex: "5.5",
    tourCancellationRate: "2.8",
    avgFlightPrice: "820",
    cancellationCost: "2200000000",
    responsibleRole: "PTKD",
  }).returning();

  console.log(`✅ Seeded ${2} risk indicators`);

  // Seed Campaigns
  const campaign1 = await db.insert(campaigns).values({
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
  }).returning();

  const campaign2 = await db.insert(campaigns).values({
    campaignName: "Tour Tết Nguyên Đán 2025",
    startDate: new Date("2025-01-20"),
    endDate: new Date("2025-02-10"),
    targetCustomers: 15000,
    targetRevenue: "180000000000",
    targetProfit: "45000000000",
    actualCustomers: 16200,
    actualRevenue: "195000000000",
    actualProfit: "50000000000",
    marketingCost: "12000000000",
    status: "Completed",
    responsibleRole: "PTKD",
  }).returning();

  console.log(`✅ Seeded ${2} campaigns`);

  console.log("🎉 Database seeding complete!");
}

seed()
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  })
  .then(() => {
    console.log("✨ Seeding finished successfully");
    process.exit(0);
  });
