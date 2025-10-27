import type { IStorage } from "./storage";

export async function seedDatabase(storage: IStorage) {
  console.log("🌱 Starting database seeding...");

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  // 1. Seed Plans
  console.log("Seeding plans...");
  await storage.createPlan({
    year: currentYear,
    quarter: 0,
    month: 0,
    targetRevenue: "500000000000",
    targetProfit: "100000000000",
    targetCustomers: 50000,
    estimatedGrossProfit: "150000000000",
    responsibleRole: "ĐVKD",
  });

  await storage.createPlan({
    year: currentYear,
    quarter: 1,
    month: 0,
    targetRevenue: "120000000000",
    targetProfit: "24000000000",
    targetCustomers: 12000,
    responsibleRole: "ĐVKD",
  });

  // 2. Seed Actual Revenue (last 30 days)
  console.log("Seeding actual revenue...");
  const customerTypes = ["FIT", "GIT", "Inbound", "Outbound"];
  for (let i = 0; i < 30; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    for (const type of customerTypes) {
      const baseRevenue = type === "GIT" ? 300000000 : type === "FIT" ? 200000000 : 150000000;
      const randomMultiplier = 0.8 + Math.random() * 0.4;
      
      await storage.createActualRevenue({
        date,
        customerType: type,
        customerCount: Math.floor(50 + Math.random() * 100),
        revenue: (baseRevenue * randomMultiplier).toString(),
        cost: (baseRevenue * randomMultiplier * 0.7).toString(),
        responsibleRole: "ĐVKD",
      });
    }
  }

  // 3. Seed NPS Responses (100 responses)
  console.log("Seeding NPS responses...");
  const tourTypes = ["FIT", "GIT", "Inbound", "Outbound"];
  for (let i = 0; i < 100; i++) {
    const score = Math.random() < 0.6 ? Math.floor(Math.random() * 3) + 8 : // 60% promoters (8-10)
                  Math.random() < 0.7 ? Math.floor(Math.random() * 2) + 7 : // 30% passives (7-8)
                  Math.floor(Math.random() * 7); // 10% detractors (0-6)
    
    await storage.createNpsResponse({
      customerId: `CUST${String(i + 1).padStart(5, '0')}`,
      npsScore: score,
      tourType: tourTypes[Math.floor(Math.random() * tourTypes.length)],
      isReturningCustomer: Math.random() > 0.5,
      responsibleRole: "CSKH",
    });
  }

  // 4. Seed Complaints (20 complaints)
  console.log("Seeding complaints...");
  const complaintTypes = ["Dịch vụ", "Lịch trình", "Giá cả", "Khác"];
  const severities = ["Thấp", "Trung bình", "Cao"];
  const statuses = ["Đang xử lý", "Đã giải quyết", "Đóng"];
  
  for (let i = 0; i < 20; i++) {
    const receivedDate = new Date();
    receivedDate.setDate(receivedDate.getDate() - Math.floor(Math.random() * 30));
    
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    let resolvedDate = null;
    
    if (status === "Đã giải quyết" || status === "Đóng") {
      resolvedDate = new Date(receivedDate);
      resolvedDate.setHours(receivedDate.getHours() + Math.floor(Math.random() * 60)); // Resolved within 60 hours
    }
    
    await storage.createComplaint({
      customerId: `CUST${String(Math.floor(Math.random() * 100) + 1).padStart(5, '0')}`,
      complaintType: complaintTypes[Math.floor(Math.random() * complaintTypes.length)],
      severity: severities[Math.floor(Math.random() * severities.length)],
      status,
      resolvedDate,
      responsibleRole: "CSKH",
    });
  }

  // 5. Seed Financial Inputs (last 6 months)
  console.log("Seeding financial inputs...");
  for (let i = 0; i < 6; i++) {
    const month = currentMonth - i;
    const year = month > 0 ? currentYear : currentYear - 1;
    const actualMonth = month > 0 ? month : 12 + month;
    
    await storage.createFinancialInput({
      year,
      month: actualMonth,
      operatingCost: "5000000000",
      marketingCost: "2000000000",
      personnelCost: "8000000000",
      otherCost: "1000000000",
      otaInvestment: "3000000000",
      crmInvestment: "2500000000",
      apiHubInvestment: "1500000000",
      responsibleRole: "TCKT",
    });
  }

  // 6. Seed Risk Inputs (last 6 months)
  console.log("Seeding risk inputs...");
  for (let i = 0; i < 6; i++) {
    const month = currentMonth - i;
    const year = month > 0 ? currentYear : currentYear - 1;
    const actualMonth = month > 0 ? month : 12 + month;
    
    await storage.createRiskInput({
      year,
      month: actualMonth,
      cancelledTours: Math.floor(10 + Math.random() * 20),
      totalTours: Math.floor(300 + Math.random() * 200),
      cancellationCost: (Math.random() * 2000000000 + 1000000000).toString(),
      avgFlightPrice: (800 + Math.random() * 200).toString(),
      marketRiskIndex: 4 + Math.random() * 4, // 4-8 range
      responsibleRole: "ĐVKD",
    });
  }

  console.log("✅ Database seeding completed!");
}
