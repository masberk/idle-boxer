import { BOXER_CONFIG } from "../config/boxerConfig.js";
import {
  getUpgradeCost,
  getWeightCost,
  calculateTotalPPC,
  calculateTotalPPS,
  getBulkRebirthDetails,
  getBreathTrainingCost,
} from "./math.js";

let state = JSON.parse(JSON.stringify(BOXER_CONFIG.INITIAL_STATE));

const saveState = () => {
  try {
    localStorage.setItem("idle_boxer_save", JSON.stringify(state));
  } catch (e) {
    console.error("Error saving state:", e);
  }
};

const loadState = () => {
  try {
    const saved = localStorage.getItem("idle_boxer_save");
    if (saved) {
      const parsed = JSON.parse(saved);
      state = {
        ...JSON.parse(JSON.stringify(BOXER_CONFIG.INITIAL_STATE)),
        ...parsed,
        weights: Array.isArray(parsed.weights) ? [...parsed.weights] : [...BOXER_CONFIG.INITIAL_STATE.weights],
      };
    }
  } catch (e) {
    console.error("Error loading state:", e);
  }
};

loadState();

const dispatchUpdate = () => {
  window.dispatchEvent(new CustomEvent("game-tick", { detail: { state } }));
};

export const getState = () => state;

export const punchBag = () => {
  const ppc = calculateTotalPPC(state.upgradesLevel, state.breathTrainingLevel || 0, state.bagTier, state.gloveTier, state.rebirths);
  state.power += ppc;
  saveState();
  dispatchUpdate();
};

export const buyUpgrade = () => {
  const cost = getUpgradeCost(state.upgradesLevel);
  if (state.cash >= cost) {
    state.cash -= cost;
    state.upgradesLevel += 1;
    saveState();
    dispatchUpdate();
    return true;
  }
  return false;
};

export const buyBreathTraining = () => {
  const cost = getBreathTrainingCost(state.breathTrainingLevel || 0);
  if (state.cash >= cost) {
    state.cash -= cost;
    state.breathTrainingLevel = (state.breathTrainingLevel || 0) + 1;
    saveState();
    dispatchUpdate();
    return true;
  }
  return false;
};

export const buyEquipment = (type, tierIndex) => {
  if (type === "bag") {
    const bag = BOXER_CONFIG.BAGS[tierIndex];
    if (bag && state.cash >= bag.cost && state.bagTier < tierIndex) {
      state.cash -= bag.cost;
      state.bagTier = tierIndex;
      saveState();
      dispatchUpdate();
      return true;
    }
  } else if (type === "glove") {
    const glove = BOXER_CONFIG.GLOVES[tierIndex];
    if (glove && state.cash >= glove.cost && state.gloveTier < tierIndex) {
      state.cash -= glove.cost;
      state.gloveTier = tierIndex;
      saveState();
      dispatchUpdate();
      return true;
    }
  } else if (type === "weight") {
    const cost = getWeightCost(tierIndex, state.weights[tierIndex]);
    if (state.cash >= cost) {
      state.cash -= cost;
      state.weights[tierIndex] = (state.weights[tierIndex] || 0) + 1;
      saveState();
      dispatchUpdate();
      return true;
    }
  }
  return false;
};

export const fightOpponent = (opponentId) => {
  const opponent = BOXER_CONFIG.OPPONENTS.find((o) => o.id === opponentId);
  if (opponent && state.power >= opponent.powerRequired) {
    state.power -= opponent.powerRequired;
    state.cash += opponent.cashReward;
    saveState();
    dispatchUpdate();
    return true;
  }
  return false;
};

export const triggerRebirth = () => {
  const { count } = getBulkRebirthDetails(state.cash, state.rebirths);
  if (count > 0) {
    const nextRebirths = state.rebirths + count;
    state = JSON.parse(JSON.stringify(BOXER_CONFIG.INITIAL_STATE));
    state.rebirths = nextRebirths;
    state.autoFightUnlocked = false;
    state.autoFightOpponentId = "none";
    saveState();
    dispatchUpdate();
    return true;
  }
  return false;
};

export const buyAutoFightUpgrade = () => {
  const cost = BOXER_CONFIG.AUTO_FIGHT_SUBSYSTEM.cost;
  if (state.cash >= cost && !state.autoFightUnlocked) {
    state.cash -= cost;
    state.autoFightUnlocked = true;
    saveState();
    dispatchUpdate();
    return true;
  }
  return false;
};

export const hardResetState = () => {
  try {
    localStorage.removeItem("idle_boxer_save");
  } catch (e) {
    console.error("Error clearing save:", e);
  }
  state = JSON.parse(JSON.stringify(BOXER_CONFIG.INITIAL_STATE));
  saveState();
  dispatchUpdate();
};

export const setAutoFightOpponent = (opponentId) => {
  state.autoFightOpponentId = opponentId;
  saveState();
  dispatchUpdate();
};

let tickCount = 0;
setInterval(() => {
  const pps = calculateTotalPPS(state.weights, state.rebirths);
  state.power += pps * 0.1;
  
  tickCount++;
  if (tickCount >= 10) {
    if (state.autoFightUnlocked && state.autoFightOpponentId !== "none" && state.autoFightOpponentId !== undefined) {
      const opponent = BOXER_CONFIG.OPPONENTS.find((o) => o.id === state.autoFightOpponentId);
      if (opponent && state.power >= opponent.powerRequired) {
        state.power -= opponent.powerRequired;
        state.cash += opponent.cashReward;
      }
    }
    saveState();
    tickCount = 0;
  }
  dispatchUpdate();
}, 100);
