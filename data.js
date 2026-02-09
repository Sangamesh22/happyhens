// ============================================================
// HAPPYHENS FARM - QR LANDING PAGE DATA
// Mock data for egg batch traceability
// ============================================================

const BATCH_DATA = {
  // Batch Identification
  batchId: "HH-2026-0205-001",
  qrCode: "https://happyhens.farm/trace/HH-2026-0205-001",

  // Product Information
  product: {
    name: "Premium Free-Range Eggs",
    type: "Table Eggs - Grade A",
    packSize: 6,
    packingDate: "2026-02-03",
    bestBefore: "2026-02-28",
    weight: "Large (53-63g each)",
    shellColor: "Brown"
  },

  // Farm & Source Details (SOW 3.1.1)
  farm: {
    id: "HHF-003",
    name: "HappyHens Farm - Unit 3",
    location: "Namakkal, Tamil Nadu, India",
    coordinates: { lat: 11.2189, lng: 78.1674 },
    shedId: "SHED-12",
    flockId: "FL-2024-089",
    breed: "BV-380 Plus",
    birdAge: "42 weeks",
    feedType: "Organic Corn & Soy Mix",
    feedSupplier: "GreenGrow Feeds Pvt Ltd",
    supervisor: "Rajesh Kumar",
    certifications: [
      { name: "Free-Range Certified", icon: "🌿" },
      { name: "Antibiotic-Free", icon: "💊" },
      { name: "FSSAI Approved", icon: "✅" },
      { name: "Animal Welfare Certified", icon: "🐔" }
    ]
  },

  // Nutrition Facts (per 1 large egg ~55g)
  nutrition: {
    servingSize: "1 Large Egg (55g)",
    servingsPerPack: 6,
    calories: 72,
    nutrients: [
      {
        name: "Total Fat", amount: "5g", dv: "6%", sub: [
          { name: "Saturated Fat", amount: "1.5g", dv: "8%" },
          { name: "Trans Fat", amount: "0g", dv: "-" }
        ]
      },
      { name: "Cholesterol", amount: "186mg", dv: "62%" },
      { name: "Sodium", amount: "71mg", dv: "3%" },
      {
        name: "Total Carbohydrate", amount: "0.4g", dv: "<1%", sub: [
          { name: "Dietary Fiber", amount: "0g", dv: "0%" },
          { name: "Sugars", amount: "0.4g", dv: "-" }
        ]
      },
      { name: "Protein", amount: "6.3g", dv: "13%" }
    ],
    vitaminsAndMinerals: [
      { name: "Vitamin A", amount: "80mcg", dv: "9%" },
      { name: "Vitamin D", amount: "1.1mcg", dv: "6%" },
      { name: "Vitamin B12", amount: "0.5mcg", dv: "21%" },
      { name: "Riboflavin (B2)", amount: "0.23mg", dv: "18%" },
      { name: "Calcium", amount: "28mg", dv: "2%" },
      { name: "Iron", amount: "0.9mg", dv: "5%" },
      { name: "Phosphorus", amount: "99mg", dv: "8%" },
      { name: "Selenium", amount: "15.4mcg", dv: "28%" },
      { name: "Choline", amount: "147mg", dv: "27%" }
    ],
    disclaimer: "Percent Daily Values based on a 2,000 calorie diet."
  },

  // Full Traceability Timeline (SOW 3.1.1 - 3.1.8)
  traceability: [
    {
      stage: "Farm & Laying",
      icon: "🥚",
      location: "HappyHens Farm - Shed 12, Namakkal",
      timestamp: "2026-02-01T06:30:00+05:30",
      details: {
        flockId: "FL-2024-089",
        breed: "BV-380 Plus",
        feedType: "Organic Corn & Soy Mix",
        temperature: "24°C",
        humidity: "65%"
      },
      operator: "Rajesh Kumar",
      status: "completed"
    },
    {
      stage: "Collection & Sorting",
      icon: "📥",
      location: "HappyHens Farm Collection Center",
      timestamp: "2026-02-01T10:15:00+05:30",
      details: {
        quantityCollected: "1,200 eggs",
        gradeA: "1,150 eggs",
        gradeB: "38 eggs",
        rejected: "12 eggs (shell defects)",
        inspectionNotes: "Visual inspection passed"
      },
      operator: "Suresh M",
      status: "completed"
    },
    {
      stage: "Batch Creation",
      icon: "📦",
      location: "HappyHens Processing Unit",
      timestamp: "2026-02-01T14:00:00+05:30",
      details: {
        batchId: "HH-2026-0205-001",
        parentSource: "SHED-12, FL-2024-089",
        quantity: "1,150 Grade A eggs",
        aggregationType: "Single Source"
      },
      operator: "Quality Control Team",
      status: "completed"
    },
    {
      stage: "Processing & Grading",
      icon: "⚙️",
      location: "HappyHens Processing Unit",
      timestamp: "2026-02-02T08:00:00+05:30",
      details: {
        cleaningMethod: "Dry Brush Cleaning",
        gradeClassification: "Grade A - Large",
        weightCategory: "53-63g",
        breakageLoss: "8 eggs (0.7%)",
        processingUnit: "PU-001"
      },
      operator: "Arun K (QA Officer)",
      status: "completed"
    },
    {
      stage: "Packaging & Labeling",
      icon: "🏷️",
      location: "HappyHens Packaging Unit",
      timestamp: "2026-02-03T09:30:00+05:30",
      details: {
        packType: "6-Egg Carton",
        material: "Recycled Cardboard",
        packingDate: "2026-02-03",
        bestBefore: "2026-02-28",
        qrCodeGenerated: true,
        packagingUnit: "PKG-002"
      },
      operator: "Priya S",
      status: "completed"
    },
    {
      stage: "Cold Storage",
      icon: "❄️",
      location: "HappyHens Cold Storage Facility",
      timestamp: "2026-02-03T11:00:00+05:30",
      details: {
        storageUnit: "CS-A1",
        entryTime: "2026-02-03T11:00:00",
        exitTime: "2026-02-04T05:30:00",
        temperatureRange: "4-6°C",
        duration: "18.5 hours",
        tempCompliance: "100%"
      },
      operator: "Cold Storage Team",
      status: "completed"
    },
    {
      stage: "Logistics & Transport",
      icon: "🚚",
      location: "In Transit → Chennai Distribution",
      timestamp: "2026-02-04T06:00:00+05:30",
      details: {
        logisticsPartner: "ColdChain Express",
        vehicleId: "TN-38-AB-4521",
        dispatchTime: "2026-02-04T06:00:00",
        deliveryTime: "2026-02-04T12:30:00",
        temperatureCompliance: "Maintained 4-8°C",
        proofOfHandover: "POH-20260204-001"
      },
      operator: "Driver: Mohammed S",
      status: "completed"
    },
    {
      stage: "Retail Receipt",
      icon: "🏪",
      location: "FreshMart Supermarket - Anna Nagar",
      timestamp: "2026-02-04T12:45:00+05:30",
      details: {
        retailerId: "FM-CHE-042",
        quantityAccepted: "50 cartons",
        quantityRejected: "0 cartons",
        qualityRemarks: "All cartons in excellent condition",
        shelfAssignment: "Refrigerated Aisle 3"
      },
      operator: "Store Manager: Kavitha R",
      status: "completed"
    }
  ],

  // Quality & Safety Checks
  qualityChecks: [
    { name: "Visual Inspection", status: "passed", date: "2026-02-01" },
    { name: "Shell Strength Test", status: "passed", date: "2026-02-02" },
    { name: "Weight Grading", status: "passed", date: "2026-02-02" },
    { name: "Temperature Compliance", status: "passed", date: "2026-02-04" },
    { name: "Packaging Integrity", status: "passed", date: "2026-02-03" }
  ],

  // Verification Details
  verification: {
    type: "blockchain", // "blockchain" or "database"
    txHash: "0x7f3a8b2c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a",
    blockNumber: 18234567,
    network: "Hyperledger Fabric",
    timestamp: "2026-02-03T14:30:00Z",
    verifiedBy: "TransGenie Blockchain Network",
    anchor: {
      batchHash: "sha256:7f3a8b2c1d4e5f6a...",
      merkleRoot: "sha256:9a0b1c2d3e4f5a6b..."
    }
  },

  // Sustainability & Welfare
  sustainability: {
    freeRangeAccess: true,
    outdoorAccessHours: "8+ hours daily",
    stockingDensity: "9 birds per sq meter",
    enrichedEnvironment: true,
    antibioticFree: true,
    vegetarianFed: true,
    carbonFootprint: "2.1 kg CO2e per dozen",
    packagingRecyclable: true
  }
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = BATCH_DATA;
}
