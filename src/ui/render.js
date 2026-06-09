import { BOXER_CONFIG } from "../config/boxerConfig.js";
import { formatNumber as format } from "../utils/formatter.js";
import { setAutoFightOpponent } from "../engine/state.js";

let dom = {}, activeTab = "opponents", punchAnimTicks = 0;
let opponentsElements = [], bagElements = [], gloveElements = [], weightElements = [], upgradeElement = null, rebirthElement = null;

const path = (ctx, color, ...pts) => {
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.stroke();
};

const drawCircle = (ctx, cx, cy, r, fill, stroke) => {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
};


const drawBag = (ctx, angle) => {
  ctx.save();
  ctx.translate(185, 20);
  ctx.rotate((angle * Math.PI) / 180);
  path(ctx, "#555", 0, 0, 0, 40);
  ctx.fillStyle = "#1f6feb";
  ctx.fillRect(-12, 40, 24, 6);
  ctx.fillStyle = "#c2a67a";
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  
  ctx.beginPath();
  ctx.roundRect(-22.5, 46, 45, 130, 15);
  ctx.fill();
  ctx.stroke();

  path(ctx, "#5d4c35", 0, 46, 0, 176);
  ctx.restore();
};

const drawStickman = (ctx, isPunching) => {
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  const hx = isPunching ? 95 : 80;
  const sx = isPunching ? 95 : 80;
  const sy = 190;
  
  drawCircle(ctx, hx, 110, 14, "#c9d1d9", "#fff");
  path(ctx, "#c9d1d9", sx, 124, sx, sy);
  
  if (!isPunching) {
    path(ctx, "#c9d1d9", 80, 135, 100, 130, 110, 110);
    path(ctx, "#c9d1d9", 80, 135, 110, 130, 120, 110);
    path(ctx, "#c9d1d9", 65, 240, 80, sy, 95, 240);
    drawCircle(ctx, 110, 105, 7, "#e3b341");
    drawCircle(ctx, 120, 105, 7, "#e3b341");
  } else {
    path(ctx, "#c9d1d9", 95, 135, 80, 130, 75, 115);
    path(ctx, "#c9d1d9", 95, 135, 145, 125, 170, 125);
    path(ctx, "#c9d1d9", 60, 240, 85, sy, 105, 240);
    drawCircle(ctx, 75, 110, 7, "#e3b341");
    drawCircle(ctx, 172, 125, 8, "#e3b341");
  }
};

const loop = () => {
  if (dom.ctx) {
    dom.ctx.clearRect(0, 0, 280, 280);
    if (punchAnimTicks > 0) {
      punchAnimTicks--;
      drawStickman(dom.ctx, true);
      drawBag(dom.ctx, -20);
    } else {
      drawStickman(dom.ctx, false);
      drawBag(dom.ctx, 0);
    }
  }
  requestAnimationFrame(loop);
};

const buildTierList = (container, title, items, buyKey) => {
  const div = document.createElement("div");
  div.innerHTML = `<div style="color: #e3b341; border-bottom: 2px solid #30363d; padding-bottom: 6px; margin: 16px 0 8px 0; text-transform: uppercase;">${title}</div>`;
  const elements = items.map((item) => {
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div>
        <div style="font-weight: bold; margin-bottom: 4px; color: #fff;">${item.name}</div>
        <div style="color: #888; font-size: 8px;">Mult: x${item.multiplier.toFixed(1)}</div>
      </div>
      <span class="owned-label" style="color:#777; font-size:8px; display:none;">OWNED</span>
      <button class="btn-buy" data-${buyKey}="${item.tier}">$${format(item.cost)}</button>
    `;
    div.appendChild(row);
    return { btn: row.querySelector("button"), label: row.querySelector(".owned-label"), tier: item.tier, cost: item.cost };
  });
  container.appendChild(div);
  return elements;
};

const updateTierItems = (elements, currentTier, cash) => {
  elements.forEach(({ btn, label, tier, cost }) => {
    const isOwned = currentTier >= tier;
    label.style.display = isOwned ? "inline" : "none";
    btn.style.display = isOwned ? "none" : "inline";
    if (!isOwned) btn.disabled = cash < cost || currentTier !== tier - 1;
  });
};

export const initUI = () => {
  ["statPower", "statCash", "statPpc", "statPps", "statRebirths", "tabContent", "gameCanvas"].forEach((name, i) => {
    dom[name] = document.getElementById(["stat-power", "stat-cash", "stat-ppc", "stat-pps", "stat-rebirths", "tab-content", "game-canvas"][i]);
  });
  dom.ctx = dom.gameCanvas.getContext("2d");

  dom.panels = {};
  ["opponents", "equipment", "upgrades", "rebirth"].forEach(key => {
    const p = document.createElement("div");
    p.style.display = key === activeTab ? "block" : "none";
    dom.panels[key] = dom.tabContent.appendChild(p);
  });

  document.querySelectorAll(".tab-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    Object.entries(dom.panels).forEach(([k, p]) => p.style.display = k === activeTab ? "block" : "none");
  }));

  // Opponents & Auto-Fight Setup
  const oppPanel = dom.panels.opponents;
  oppPanel.innerHTML = `
    <div id="auto-fight-container" class="list-item" style="background:#1b212c; border:2px solid #1f6feb; margin-bottom:10px; padding:8px 12px;">
      <div style="font-size:8px; font-weight:bold; color:#fff; display:flex; flex-direction:column; gap:4px; width:100%;">
        <span>Auto-Fight Target:</span>
        <select id="auto-fight-select" style="background:#0d1117; color:#e3b341; border:1px solid #30363d; font-family:inherit; font-size:8px; padding:4px; outline:none; cursor:pointer; width:100%;">
          <option value="none">None (Disabled)</option>
          ${BOXER_CONFIG.OPPONENTS.map(o => `<option value="${o.id}">${o.name}</option>`).join("")}
        </select>
      </div>
    </div>
  `;
  const select = oppPanel.querySelector("#auto-fight-select");
  select.addEventListener("change", (e) => setAutoFightOpponent(e.target.value === "none" ? "none" : parseInt(e.target.value, 10)));

  opponentsElements = BOXER_CONFIG.OPPONENTS.map((opp) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <div>
        <div style="font-weight: bold; color: #fff; margin-bottom: 4px;">${opp.name}</div>
        <div style="color: #888; font-size: 8px;">Req: ${format(opp.powerRequired)} Power</div>
        <div style="color: #e3b341; font-size: 8px; margin-top: 2px;">Reward: $${format(opp.cashReward)}</div>
      </div>
      <button class="btn-buy" data-fight="${opp.id}">DEFEAT</button>
    `;
    oppPanel.appendChild(item);
    return { btn: item.querySelector("button"), powerRequired: opp.powerRequired };
  });

  // Equipment
  const eqPanel = dom.panels.equipment;
  bagElements = buildTierList(eqPanel, "Heavy Bags", BOXER_CONFIG.BAGS, "buy-bag");
  gloveElements = buildTierList(eqPanel, "Boxing Gloves", BOXER_CONFIG.GLOVES, "buy-glove");

  const weightsDiv = document.createElement("div");
  weightsDiv.innerHTML = `<div style="color: #e3b341; border-bottom: 2px solid #30363d; padding-bottom: 6px; margin: 16px 0 8px 0; text-transform: uppercase;">Gym Weights</div>`;
  weightElements = BOXER_CONFIG.WEIGHTS.map((wt) => {
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div>
        <div style="font-weight: bold; margin-bottom: 4px; color: #fff;">${wt.name}</div>
        <div class="weight-desc" style="color: #888; font-size: 8px;">Owned: 0 (+0 PPS)</div>
      </div>
      <button class="btn-buy" data-buy-weight="${wt.id}">$${format(wt.baseCost)}</button>
    `;
    weightsDiv.appendChild(row);
    return { btn: row.querySelector("button"), desc: row.querySelector(".weight-desc"), id: wt.id, baseCost: wt.baseCost, costScaling: wt.costScaling, ppsPerUnit: wt.ppsPerUnit };
  });
  eqPanel.appendChild(weightsDiv);

  // Upgrades
  const upPanel = dom.panels.upgrades;
  upPanel.innerHTML = "";
  
  const upRow = document.createElement("div");
  upRow.className = "list-item";
  upRow.innerHTML = `
    <div>
      <div style="font-weight: bold; color: #e3b341; margin-bottom: 4px;">Strength Training</div>
      <div class="up-desc" style="color: #888; font-size: 8px; line-height: 1.5;">Level: 0<br>+2 Power Per Punch (PPC)</div>
    </div>
    <button class="btn-buy" data-buy-upgrade="true">$10</button>
  `;
  upPanel.appendChild(upRow);

  const breathRow = document.createElement("div");
  breathRow.className = "list-item";
  breathRow.innerHTML = `
    <div>
      <div style="font-weight: bold; color: #e3b341; margin-bottom: 4px;">Breath Training</div>
      <div class="breath-desc" style="color: #888; font-size: 8px; line-height: 1.5;">Level: 0<br>+100 Power Per Punch (PPC)</div>
    </div>
    <button class="btn-buy" data-buy-breath="true">$50000</button>
  `;
  upPanel.appendChild(breathRow);

  const autoFightRow = document.createElement("div");
  autoFightRow.className = "list-item";
  autoFightRow.innerHTML = `
    <div>
      <div style="font-weight: bold; color: #e3b341; margin-bottom: 4px;">Auto-Fight Subsystem</div>
      <div class="autofight-desc" style="color: #888; font-size: 8px; line-height: 1.5;">One-Time Purchase<br>Unlocks background automated battles</div>
    </div>
    <button class="btn-buy" data-buy-autofight="true">$1.00B</button>
  `;
  upPanel.appendChild(autoFightRow);

  upgradeElement = {
    btn: upRow.querySelector("button"),
    desc: upRow.querySelector(".up-desc"),
    breathBtn: breathRow.querySelector("button"),
    breathDesc: breathRow.querySelector(".breath-desc"),
    autofightBtn: autoFightRow.querySelector("button")
  };

  // Rebirth
  const rbPanel = dom.panels.rebirth;
  const rbRow = document.createElement("div");
  rbRow.className = "list-item";
  rbRow.style.flexDirection = "column";
  rbRow.style.alignItems = "stretch";
  rbRow.style.gap = "15px";
  rbRow.innerHTML = `
    <div>
      <div style="font-weight: bold; color: #e3b341; text-align: center; margin-bottom: 8px;">PRESTIGE REBIRTH</div>
      <div class="rb-desc" style="color: #888; font-size: 8px; line-height: 1.6; text-align: center;">
        Current Rebirths: 0<br>
        Current Bonus Multiplier: x1.0<br><br>
        Rebirthing resets your progress for a permanent global multiplier.
      </div>
    </div>
    <div class="rb-req" style="text-align: center; color: #e3b341; font-size: 8px; margin-top: 5px;">
      Requires $1.00M Cash
    </div>
    <button class="btn-buy" style="padding: 12px; font-size: 10px;" data-rebirth="true">TRIGGER REBIRTH</button>
  `;
  rbPanel.appendChild(rbRow);
  rebirthElement = { btn: rbRow.querySelector("button"), desc: rbRow.querySelector(".rb-desc"), req: rbRow.querySelector(".rb-req") };

  requestAnimationFrame(loop);
};

export const triggerPunchAnimation = () => {
  punchAnimTicks = 5;
};

const updateOpponents = (state) => {
  const container = document.getElementById("auto-fight-container");
  if (container) {
    container.style.display = state.autoFightUnlocked ? "flex" : "none";
  }
  const select = document.getElementById("auto-fight-select");
  if (select) {
    const targetVal = state.autoFightOpponentId !== undefined ? state.autoFightOpponentId.toString() : "none";
    if (select.value !== targetVal) select.value = targetVal;
  }
  opponentsElements.forEach(({ btn, powerRequired }) => {
    btn.disabled = state.power < powerRequired;
  });
};

const updateEquipment = (state) => {
  updateTierItems(bagElements, state.bagTier, state.cash);
  updateTierItems(gloveElements, state.gloveTier, state.cash);

  weightElements.forEach(({ btn, desc, id, baseCost, costScaling, ppsPerUnit }) => {
    const qty = state.weights[id] || 0;
    const cost = Math.floor(baseCost * Math.pow(costScaling, qty));
    desc.textContent = `Owned: ${qty} (+${format(qty * ppsPerUnit)} PPS)`;
    btn.textContent = `$${format(cost)}`;
    btn.disabled = state.cash < cost;
  });
};

const updateUpgrades = (state, math) => {
  if (!upgradeElement) return;
  const cost = math.getUpgradeCost(state.upgradesLevel);
  upgradeElement.desc.innerHTML = `Level: ${state.upgradesLevel}<br>+${BOXER_CONFIG.UPGRADES.flatPowerPerLevel} Power Per Punch (PPC)`;
  upgradeElement.btn.textContent = `$${format(cost)}`;
  upgradeElement.btn.disabled = state.cash < cost;

  const breathLevel = state.breathTrainingLevel || 0;
  const breathCost = math.getBreathTrainingCost(breathLevel);
  upgradeElement.breathDesc.innerHTML = `Level: ${breathLevel}<br>+${BOXER_CONFIG.BREATH_TRAINING.flatPowerPerLevel} Power Per Punch (PPC)`;
  upgradeElement.breathBtn.textContent = `$${format(breathCost)}`;
  upgradeElement.breathBtn.disabled = state.cash < breathCost;

  if (state.autoFightUnlocked) {
    upgradeElement.autofightBtn.textContent = "UNLOCKED";
    upgradeElement.autofightBtn.disabled = true;
  } else {
    const autofightCost = BOXER_CONFIG.AUTO_FIGHT_SUBSYSTEM.cost;
    upgradeElement.autofightBtn.textContent = `$${format(autofightCost)}`;
    upgradeElement.autofightBtn.disabled = state.cash < autofightCost;
  }
};

const updateRebirth = (state, math) => {
  if (!rebirthElement) return;
  const multiplier = math.getRebirthMultiplier(state.rebirths);
  const { count, totalCost, nextCost } = math.getBulkRebirthDetails(state.cash, state.rebirths);
  rebirthElement.desc.innerHTML = `
    Current Rebirths: ${state.rebirths}<br>
    Current Bonus Multiplier: x${multiplier.toFixed(1)}<br><br>
    Rebirthing resets your progress for a permanent global multiplier.
  `;
  rebirthElement.req.innerHTML = `
    Afford: +${count} Rebirths<br>
    Total Cost: $${format(totalCost)}<br>
    Next Rebirth Cost: $${format(nextCost)}
  `;
  rebirthElement.btn.disabled = count === 0;
};

export const renderGame = (state, math) => {
  if (!dom.statPower) return;

  if (activeTab === "opponents") updateOpponents(state);
  else if (activeTab === "equipment") updateEquipment(state);
  else if (activeTab === "upgrades") updateUpgrades(state, math);
  else if (activeTab === "rebirth") updateRebirth(state, math);

  const ppc = math.calculateTotalPPC(state.upgradesLevel, state.breathTrainingLevel || 0, state.bagTier, state.gloveTier, state.rebirths);
  const pps = math.calculateTotalPPS(state.weights, state.rebirths);

  dom.statPower.textContent = format(state.power);
  dom.statCash.textContent = "$" + format(state.cash);
  dom.statPpc.textContent = format(ppc);
  dom.statPps.textContent = format(pps);
  dom.statRebirths.textContent = format(state.rebirths);
};
