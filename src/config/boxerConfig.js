const deepFreeze = (obj) => {
  Object.keys(obj).forEach((key) => {
    const prop = obj[key];
    if (typeof prop === "object" && prop !== null) {
      deepFreeze(prop);
    }
  });
  return Object.freeze(obj);
};

export const BOXER_CONFIG = deepFreeze({
  INITIAL_STATE: {
    power: 0,
    cash: 0,
    rebirths: 0,
    upgradesLevel: 0,
    breathTrainingLevel: 0,
    autoFightUnlocked: false,
    autoFightOpponentId: "none",
    bagTier: 0,
    gloveTier: 0,
    weights: [0, 0, 0, 0, 0, 0, 0],
  },
  BALANCING: {
    basePPC: 1,
    rebirthFactor: 1.0,
    rebirthBaseCost: 1000000000000,
    rebirthCostScaling: 2.5,
  },
  OPPONENTS: [
    { id: 0, name: "Canvas Cruiser", powerRequired: 10, cashReward: 250 },
    { id: 1, name: "Glass-Jaw Garry", powerRequired: 200, cashReward: 5000 },
    { id: 2, name: "The Southpaw Shadow", powerRequired: 8000, cashReward: 150000 },
    { id: 3, name: "Concrete Carl", powerRequired: 150000, cashReward: 6000000 },
    { id: 4, name: "The Sparring Cyborg", powerRequired: 5000000, cashReward: 250000000 },
    { id: 5, name: "Contender Cruz", powerRequired: 400000000, cashReward: 15000000000 },
    { id: 6, name: "The Iron Phalanx", powerRequired: 60000000000, cashReward: 2000000000000 },
    { id: 7, name: "Dynamite Dan", powerRequired: 9000000000000, cashReward: 800000000000000 },
    { id: 8, name: "The Ageless Champ", powerRequired: 3000000000000000, cashReward: 900000000000000000000 },
    { id: 9, name: "Apex Titan", powerRequired: 500000000000000000000, cashReward: 1000000000000000000000000000000000 },
  ],
  UPGRADES: {
    baseCost: 10,
    costScaling: 1.14,
    flatPowerPerLevel: 2,
  },
  BREATH_TRAINING: {
    baseCost: 50000,
    costScaling: 1.18,
    flatPowerPerLevel: 100,
  },
  AUTO_FIGHT_SUBSYSTEM: {
    cost: 1000000000,
    isOneTime: true,
  },
  BAGS: [
    { tier: 0, name: "Canvas Sack", cost: 0, multiplier: 1.0 },
    { tier: 1, name: "Stitched Leather Bag", cost: 200, multiplier: 2.5 },
    { tier: 2, name: "Water-Core Tear-Drop", cost: 5000, multiplier: 8.0 },
    { tier: 3, name: "Double-End Reflex Sphere", cost: 150000, multiplier: 30.0 },
    { tier: 4, name: "Chrono-Strobe Double-End", cost: 5000000, multiplier: 120.0 },
    { tier: 5, name: "Grav-Anchor Heavy Cylinder", cost: 200000000, multiplier: 500.0 },
    { tier: 6, name: "Pneumatic Aegis Torpedo", cost: 10000000000, multiplier: 2500.0 },
  ],
  GLOVES: [
    { tier: 0, name: "Threadbare Mitts", cost: 0, multiplier: 1.0 },
    { tier: 1, name: "Gel-Injected Wraps", cost: 800, multiplier: 3.0 },
    { tier: 2, name: "Premium Horsehair Gloves", cost: 20000, multiplier: 12.0 },
    { tier: 3, name: "Titanium-Weave Cleto's", cost: 500000, multiplier: 50.0 },
    { tier: 4, name: "Carbon-Armor Sparring Shells", cost: 15000000, multiplier: 220.0 },
    { tier: 5, name: "Plasma-Core Kinetic Gauntlets", cost: 600000000, multiplier: 1000.0 },
    { tier: 6, name: "Quantum-Stitch Mythic Mitts", cost: 30000000000, multiplier: 5000.0 },
  ],
  WEIGHTS: [
    { id: 0, name: "Rusty Kettlebells", baseCost: 15, costScaling: 1.12, ppsPerUnit: 1 },
    { id: 1, name: "Solid Steel Dumbbells", baseCost: 100, costScaling: 1.14, ppsPerUnit: 8 },
    { id: 2, name: "Olympic Cast-Iron Plates", baseCost: 800, costScaling: 1.15, ppsPerUnit: 50 },
    { id: 3, name: "High-Density Bumper Barbells", baseCost: 6000, costScaling: 1.15, ppsPerUnit: 300 },
    { id: 4, name: "Vulcanized Magnetic Hex-Bells", baseCost: 30000000, costScaling: 1.15, ppsPerUnit: 120000 },
    { id: 5, name: "Tungsten-Core Precision Racks", baseCost: 8000000000, costScaling: 1.16, ppsPerUnit: 5000000 },
    { id: 6, name: "Anti-Grav Nanoparticle Stacks", baseCost: 6000000000000, costScaling: 1.18, ppsPerUnit: 300000000 },
  ],
});
