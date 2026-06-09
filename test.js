import { BOXER_CONFIG } from "./src/config/boxerConfig.js";
import {
  getUpgradeCost,
  getWeightCost,
  getRebirthMultiplier,
  calculateTotalPPC,
  calculateTotalPPS,
  canFightOpponent,
} from "./src/engine/math.js";

console.log("Testing Boxer Config:");
console.log("INITIAL_STATE:", BOXER_CONFIG.INITIAL_STATE);
console.log("BALANCING:", BOXER_CONFIG.BALANCING);
console.log("First Opponent:", BOXER_CONFIG.OPPONENTS[0]);
console.log("Last Opponent:", BOXER_CONFIG.OPPONENTS[9]);

console.log("\nTesting Math Functions:");
console.log("getUpgradeCost(0):", getUpgradeCost(0), "expected: 10");
console.log("getUpgradeCost(5):", getUpgradeCost(5), "expected: 20");
console.log("getWeightCost(0, 0):", getWeightCost(0, 0), "expected: 15");
console.log("getWeightCost(0, 5):", getWeightCost(0, 5), "expected: 26");
console.log("getRebirthMultiplier(0):", getRebirthMultiplier(0), "expected: 1");
console.log("getRebirthMultiplier(2):", getRebirthMultiplier(2), "expected: 2");

const totalPPC = calculateTotalPPC(5, 1, 1, 2);
console.log("calculateTotalPPC(5, 1, 1, 2):", totalPPC, "expected: (1 + 10) * 2.5 * 3.0 * 2.0 = 165");

const totalPPS = calculateTotalPPS([10, 5, 2, 0], 1);
console.log("calculateTotalPPS([10, 5, 2, 0], 1):", totalPPS, "expected: (10*1 + 5*5 + 2*25) * 1.5 = 127.5");

console.log("canFightOpponent(150, 100):", canFightOpponent(150, 100), "expected: true");
console.log("canFightOpponent(50, 100):", canFightOpponent(50, 100), "expected: false");

// Verify config immutability
try {
  BOXER_CONFIG.INITIAL_STATE.power = 100;
  console.error("FAIL: Boxer Config is mutable!");
} catch (e) {
  console.log("SUCCESS: Boxer Config is frozen and immutable.");
}
