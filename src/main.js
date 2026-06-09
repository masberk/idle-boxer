import * as state from "./engine/state.js";
import * as math from "./engine/math.js";
import * as render from "./ui/render.js";

window.addEventListener("load", () => {
  render.initUI();
  render.renderGame(state.getState(), math);

  const punchTrigger = document.getElementById("punching-bag-trigger");
  if (punchTrigger) {
    punchTrigger.addEventListener("mousedown", () => {
      state.punchBag();
      render.triggerPunchAnimation();
    });
  }

  const tabContent = document.getElementById("tab-content");
  if (tabContent) {
    tabContent.addEventListener("click", (e) => {
      const btn = e.target;
      if (!btn.classList.contains("btn-buy")) return;

      if (btn.dataset.fight !== undefined) {
        state.fightOpponent(parseInt(btn.dataset.fight, 10));
      } else if (btn.dataset.buyBag !== undefined) {
        state.buyEquipment("bag", parseInt(btn.dataset.buyBag, 10));
      } else if (btn.dataset.buyGlove !== undefined) {
        state.buyEquipment("glove", parseInt(btn.dataset.buyGlove, 10));
      } else if (btn.dataset.buyWeight !== undefined) {
        state.buyEquipment("weight", parseInt(btn.dataset.buyWeight, 10));
      } else if (btn.dataset.buyUpgrade !== undefined) {
        state.buyUpgrade();
      } else if (btn.dataset.buyBreath !== undefined) {
        state.buyBreathTraining();
      } else if (btn.dataset.buyAutofight !== undefined) {
        state.buyAutoFightUpgrade();
      } else if (btn.dataset.rebirth !== undefined) {
        if (confirm("Are you sure you want to Rebirth? This resets progress for a permanent global multiplier!")) {
          state.triggerRebirth();
        }
      }
    });
  }

  const resetBtn = document.getElementById("btn-hard-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (
        window.confirm(
          "Are you absolutely sure you want to delete your career and reset all boxing data? This cannot be undone."
        )
      ) {
        state.hardResetState();
      }
    });
  }
});

window.addEventListener("game-tick", (e) => {
  render.renderGame(e.detail.state, math);
});
