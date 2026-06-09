import { BOXER_CONFIG } from "../config/boxerConfig.js";

export const getUpgradeCost = (level) => {
  const { baseCost, costScaling } = BOXER_CONFIG.UPGRADES;
  return Math.floor(baseCost * Math.pow(costScaling, level));
};

export const getWeightCost = (weightId, currentQuantity) => {
  const weight = BOXER_CONFIG.WEIGHTS.find((w) => w.id === weightId);
  if (!weight) return 0;
  return Math.floor(weight.baseCost * Math.pow(weight.costScaling, currentQuantity));
};

export const getRebirthMultiplier = (rebirths) => {
  return 1 + rebirths * BOXER_CONFIG.BALANCING.rebirthFactor;
};

export const getBreathTrainingCost = (level) => {
  const { baseCost, costScaling } = BOXER_CONFIG.BREATH_TRAINING;
  return Math.floor(baseCost * Math.pow(costScaling, level));
};

export const calculateTotalPPC = (upgradesLevel, breathTrainingLevel, bagTier, gloveTier, rebirths) => {
  const { basePPC } = BOXER_CONFIG.BALANCING;
  const flatPowerPerLevel = BOXER_CONFIG.UPGRADES.flatPowerPerLevel;
  const breathFlatPower = BOXER_CONFIG.BREATH_TRAINING.flatPowerPerLevel;
  
  const bag = BOXER_CONFIG.BAGS.find((b) => b.tier === bagTier);
  const glove = BOXER_CONFIG.GLOVES.find((g) => g.tier === gloveTier);

  const bagMultiplier = bag ? bag.multiplier : 1.0;
  const gloveMultiplier = glove ? glove.multiplier : 1.0;
  const rebirthMultiplier = getRebirthMultiplier(rebirths);

  return (basePPC + upgradesLevel * flatPowerPerLevel + breathTrainingLevel * breathFlatPower) * bagMultiplier * gloveMultiplier * rebirthMultiplier;
};

export const calculateTotalPPS = (weightQuantitiesArray, rebirths) => {
  const basePPS = weightQuantitiesArray.reduce((sum, qty, index) => {
    const weight = BOXER_CONFIG.WEIGHTS[index];
    return sum + qty * (weight ? weight.ppsPerUnit : 0);
  }, 0);
  return basePPS * getRebirthMultiplier(rebirths);
};

export const canFightOpponent = (playerPower, opponentPowerRequired) => {
  return playerPower >= opponentPowerRequired;
};

export const getRebirthCost = (rebirths) => {
  const { rebirthBaseCost, rebirthCostScaling } = BOXER_CONFIG.BALANCING;
  return Math.floor(rebirthBaseCost * Math.pow(rebirthCostScaling, rebirths));
};

export const getSingleRebirthCost = (currentRebirths) => {
  const { rebirthBaseCost, rebirthCostScaling } = BOXER_CONFIG.BALANCING;
  return Math.floor(rebirthBaseCost * Math.pow(rebirthCostScaling, currentRebirths));
};

export const getBulkRebirthDetails = (currentCash, currentRebirths) => {
  let count = 0;
  let totalCost = 0;
  let tempRebirths = currentRebirths;
  while (count < 1000) {
    const cost = getSingleRebirthCost(tempRebirths);
    if (totalCost + cost <= currentCash) {
      totalCost += cost;
      count++;
      tempRebirths++;
    } else {
      break;
    }
  }
  const nextCost = getSingleRebirthCost(tempRebirths);
  return { count, totalCost, nextCost };
};
