(() => {
  "use strict";

  const RESILIENCE_CASES = [
    {
      id: "TC-01",
      name: "Corte total de señal 4G",
      desc: "Qué ocurre: Se cae internet en el campo. → Cómo se protege: El cerebro local ESP32 sigue regando con su reloj interno (RTC) y guarda los datos hasta 7 días en memoria FIFO."
    },
    {
      id: "TC-02",
      name: "Reconexión y volcado FIFO",
      desc: "Qué ocurre: Vuelve la señal 4G tras un corte. → Cómo se protege: La memoria FIFO envía en orden todos los datos guardados hacia la nube (InfluxDB) sin saturar la red."
    },
    {
      id: "TC-03",
      name: "Corte de agua en red",
      desc: "Qué ocurre: Se corta el agua de la chacra o baja la presión. → Cómo se protege: Una válvula automática cambia al tanque auxiliar interno de 300 L y avisa al instante."
    },
    {
      id: "TC-04",
      name: "Falla bomba principal",
      desc: "Qué ocurre: La bomba de riego principal deja de impulsar agua. → Cómo se protege: El sensor de caudal detecta falta de flujo, reintenta y enciende la bomba secundaria de respaldo."
    },
    {
      id: "TC-05",
      name: "Corte eléctrico (UPS)",
      desc: "Qué ocurre: Hay un apagón de luz 220V en el establecimiento. → Cómo se protege: La batería UPS apaga luces LED y extractores para durar 6–8 h cuidando el ESP32, reloj RTC y sensores."
    },
    {
      id: "TC-06",
      name: "Restablecimiento eléctrico",
      desc: "Qué ocurre: Regresa la energía eléctrica 220V. → Cómo se protege: El sistema chequea automáticamente bombas, luces y sensores, y retoma el ciclo normal sin perder la hora ni los turnos de riego."
    },
    {
      id: "RF-02",
      name: "Ola de calor (> 28 °C)",
      desc: "Qué ocurre: La temperatura interna supera el límite seguro de 28 °C. → Cómo se protege: Enciende los extractores al 100%, activa la baliza exterior y envía alerta por SMS/WhatsApp."
    },
    {
      id: "SEC-01",
      name: "Falla sensor dual (> 5 °C)",
      desc: "Qué ocurre: La humedad extrema descalibra un sensor y marca distinto al otro (> 5 °C de diferencia). → Cómo se protege: El autodiagnóstico cruzado lo detecta al instante para evitar lecturas falsas."
    },
    {
      id: "HUM-70",
      name: "Humedad < 70% (> 30 min)",
      desc: "Qué ocurre: El aire se seca por debajo del 70% durante más de 30 minutos. → Cómo se protege: Abre la electroválvula de emergencia con agua del tanque 300 L y genera aviso a soporte."
    }
  ];

  const INITIAL_RACKS = [
    { id: "N-01", trays: 20, grain: "Cebada", day: 7, stage: "Cosecha y Entrega", heightCm: 22, estKg: 20 },
    { id: "N-02", trays: 20, grain: "Avena", day: 7, stage: "Cosecha y Entrega", heightCm: 21, estKg: 20 },
    { id: "N-03", trays: 20, grain: "Maíz", day: 6, stage: "Crecimiento Verde", heightCm: 17, estKg: 19 },
    { id: "N-04", trays: 20, grain: "Cebada", day: 5, stage: "Crecimiento Verde", heightCm: 14, estKg: 20 },
    { id: "N-05", trays: 20, grain: "Trigo", day: 4, stage: "Crecimiento Verde", heightCm: 10, estKg: 18 },
    { id: "N-06", trays: 20, grain: "Cebada", day: 3, stage: "Germinación Oscura", heightCm: 5, estKg: 20 },
    { id: "N-07", trays: 20, grain: "Avena", day: 1, stage: "Germinación Oscura", heightCm: 1, estKg: 20 }
  ];

  const state = {
    theme: "light",
    role: "producer",
    activeTab: "dashboard",
    selectedUnit: "VAG-01",
    activeScenario: null,
    units: {
      "VAG-01": {
        name: "Vagón #01 — Chacra La Esperanza (Bovinos)",
        client: "Estancia La Esperanza · Ruta 5 km 112",
        indexMode: "Opción B — Hedge Agrícola (kg novillo)",
        temp1: 21.4,
        temp2: 21.6,
        humidity: 82,
        waterTank: 94,
        upsBattery: 100,
        online4G: true,
        gridPower: true,
        waterMains: true,
        irrigationActive: false,
        ledActive: true,
        extractorsPct: 40,
        pumpPrimaryOk: true,
        drainTrapOk: true,
        fifoBuffer: 0,
        racks: JSON.parse(JSON.stringify(INITIAL_RACKS)),
        harvestLog: [
          { time: "Ayer 07:30", level: "N-01", grain: "Cebada", kg: 20 },
          { time: "Ayer 07:35", level: "N-02", grain: "Avena", kg: 20 }
        ],
        totalHarvestedKg: 40,
        telemetryHistory: Array.from({ length: 24 }, (_, i) => ({
          hour: `${String(i).padStart(2, "0")}:00`,
          temp: +(20.5 + Math.sin(i / 3.5) * 2.1).toFixed(1),
          hum: Math.round(80 + Math.cos(i / 4) * 5)
        }))
      },
      "VAG-02": {
        name: "Vagón #02 — Club Hípico San Martín (Equinos)",
        client: "Club Hípico San Martín · Zona Norte",
        indexMode: "Opción A — Ajuste Trimestral IPC",
        temp1: 22.8,
        temp2: 22.9,
        humidity: 79,
        waterTank: 88,
        upsBattery: 100,
        online4G: true,
        gridPower: true,
        waterMains: true,
        irrigationActive: true,
        ledActive: true,
        extractorsPct: 50,
        pumpPrimaryOk: true,
        drainTrapOk: true,
        fifoBuffer: 0,
        racks: JSON.parse(JSON.stringify(INITIAL_RACKS)),
        harvestLog: [
          { time: "Hoy 06:45", level: "N-01", grain: "Avena", kg: 21 }
        ],
        totalHarvestedKg: 21,
        telemetryHistory: Array.from({ length: 24 }, (_, i) => ({
          hour: `${String(i).padStart(2, "0")}:00`,
          temp: +(21.5 + Math.sin(i / 3) * 2.4).toFixed(1),
          hum: Math.round(78 + Math.cos(i / 3.5) * 6)
        }))
      }
    },
    alerts: [
      { time: "08:15", unit: "VAG-02", severity: "Info", detail: "Ciclo de riego nebulizado ejecutado (cada 3h) — OK" }
    ],
    supplyOrders: []
  };

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 3200);
  }

  function currentUnit() {
    return state.units[state.selectedUnit];
  }

  function addAlert(unitId, severity, detail) {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    state.alerts.unshift({ time: hhmm, unit: unitId, severity, detail });
    if (state.alerts.length > 15) state.alerts.pop();
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `tab-${tabId}`);
    });
    render();
  }

  function setRole(role) {
    state.role = role;
    $("roleProducer").classList.toggle("active", role === "producer");
    $("roleTech").classList.toggle("active", role === "tech");
    if (window.EcoClients && $("tab-clients")) {
      window.EcoClients.render($("tab-clients"), { role });
    }
    if (role === "tech" && state.activeTab === "rental") {
      switchTab("fleet");
    } else if (role === "producer" && state.activeTab === "fleet") {
      switchTab("dashboard");
    }
    showToast(role === "tech" ? "Vista Soporte Técnico / Empresa activa" : "Vista Productor Rural activa");
  }

  function triggerScenario(id) {
    const u = currentUnit();
    state.activeScenario = id;

    switch (id) {
      case "TC-01":
        u.online4G = false;
        u.fifoBuffer += 18;
        addAlert(state.selectedUnit, "Advertencia", "TC-01: Señal 4G caída. Controlador ESP32 operando en modo autónomo Edge.");
        showToast("TC-01 activado: Sin señal 4G — Borde ESP32 autónomo en curso");
        break;
      case "TC-02":
        u.online4G = true;
        const flushed = u.fifoBuffer || 24;
        u.fifoBuffer = 0;
        addAlert(state.selectedUnit, "Resuelto", `TC-02: Señal 4G restablecida. Sincronizados ${flushed} registros FIFO a InfluxDB.`);
        showToast(`TC-02: Enlace 4G restaurado (${flushed} registros volcados)`);
        break;
      case "TC-03":
        u.waterMains = false;
        u.waterTank = Math.max(42, u.waterTank - 12);
        addAlert(state.selectedUnit, "Alerta", "TC-03: Caída de presión en red de chacra. Conmutado a tanque auxiliar 300 L.");
        showToast("TC-03: Red hídrica caída — Tanque auxiliar 300 L activo");
        break;
      case "TC-04":
        u.pumpPrimaryOk = false;
        u.irrigationActive = true;
        addAlert(state.selectedUnit, "Crítica", "TC-04: Sensor de caudal sin flujo en bomba principal. Reintento + bomba secundaria activa.");
        showToast("TC-04: Falla bomba principal — Respaldo dual activado");
        break;
      case "TC-05":
        u.gridPower = false;
        u.ledActive = false;
        u.extractorsPct = 0;
        u.upsBattery = 84;
        addAlert(state.selectedUnit, "Crítica", "TC-05: Corte eléctrico. UPS alimenta solo ESP32/RTC/sensores (autonomía 6–8h).");
        showToast("TC-05: Apagón — Cargas pesadas apagadas, UPS protegiendo controlador");
        break;
      case "TC-06":
        u.gridPower = true;
        u.ledActive = true;
        u.extractorsPct = 45;
        u.upsBattery = 100;
        addAlert(state.selectedUnit, "Resuelto", "TC-06: Suministro eléctrico restablecido. Autodiagnóstico de actuadores OK.");
        showToast("TC-06: Energía restaurada y autodiagnóstico completado");
        break;
      case "RF-02":
        u.temp1 = 29.8;
        u.temp2 = 29.6;
        u.extractorsPct = 100;
        addAlert(state.selectedUnit, "Crítica", "RF-02: Temp > 28 °C (29.8 °C). Extractores al 100% + SMS/WhatsApp + baliza exterior.");
        showToast("RF-02: Alerta térmica > 28 °C enviada por SMS/WhatsApp");
        break;
      case "SEC-01":
        u.temp1 = 22.0;
        u.temp2 = 28.4;
        addAlert(state.selectedUnit, "Alerta", "Autodiagnóstico: Diferencia > 5 °C entre sensores duales (S1: 22.0 °C / S2: 28.4 °C). Sensor descalibrado.");
        showToast("Alerta preventiva: Sensor dual descalibrado (Δ > 5 °C)");
        break;
      case "HUM-70":
        u.humidity = 64;
        u.irrigationActive = true;
        addAlert(state.selectedUnit, "Crítica", "Humedad < 70% por > 30 min. Electroválvula de emergencia activada desde tanque 300 L.");
        showToast("Humedad crítica < 70%: Electroválvula de emergencia abierta");
        break;
    }
    render();
  }

  function resetConditions() {
    const u = currentUnit();
    state.activeScenario = null;
    u.temp1 = 21.4;
    u.temp2 = 21.6;
    u.humidity = 82;
    u.waterTank = 94;
    u.upsBattery = 100;
    u.online4G = true;
    u.gridPower = true;
    u.waterMains = true;
    u.ledActive = true;
    u.extractorsPct = 40;
    u.pumpPrimaryOk = true;
    u.fifoBuffer = 0;
    showToast("Condiciones nominales restauradas en " + state.selectedUnit);
    render();
  }

  function buildSmoothLine(pts) {
    if (pts.length < 2) return "";
    let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function renderChart(u) {
    const svg = $("telemetryChart");
    const w = 680;
    const h = 220;
    const padL = 38;
    const padR = 16;
    const padT = 16;
    const padB = 26;
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;
    const baseY = padT + innerH;
    const data = u.telemetryHistory;

    const toX = (idx) => padL + (idx / (data.length - 1)) * innerW;
    const toTempY = (t) => padT + innerH - ((Math.min(35, Math.max(10, t)) - 10) / 25) * innerH;
    const toHumY = (hm) => padT + innerH - ((Math.min(100, Math.max(40, hm)) - 40) / 60) * innerH;

    const tempPts = data.map((d, i) => ({ x: toX(i), y: toTempY(d.temp), val: d.temp, hour: d.hour }));
    const humPts = data.map((d, i) => ({ x: toX(i), y: toHumY(d.hum), val: d.hum, hour: d.hour }));

    const tempPath = buildSmoothLine(tempPts);
    const humPath = buildSmoothLine(humPts);
    const tempArea = `${tempPath} L${tempPts[tempPts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} L${tempPts[0].x.toFixed(1)},${baseY.toFixed(1)} Z`;
    const humArea = `${humPath} L${humPts[humPts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} L${humPts[0].x.toFixed(1)},${baseY.toFixed(1)} Z`;

    const y28 = toTempY(28).toFixed(1);
    const y15 = toTempY(15).toFixed(1);
    const gridLevels = [15, 20, 25, 30];

    const keyPoints = (pts, strokeColor) => pts
      .filter((_, i) => i % 3 === 0 || i === pts.length - 1)
      .map((pt, idx, arr) => {
        const isLast = idx === arr.length - 1;
        return isLast
          ? `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="6" fill="${strokeColor}" fill-opacity="0.18" />
             <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.4" fill="var(--surface)" stroke="${strokeColor}" stroke-width="2" />`
          : `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="2.6" fill="var(--surface)" stroke="${strokeColor}" stroke-width="1.6" opacity="0.9" />`;
      }).join("");

    svg.innerHTML = `
      <defs>
        <linearGradient id="tempAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.22" />
          <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.01" />
        </linearGradient>
        <linearGradient id="humAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.16" />
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.01" />
        </linearGradient>
        <linearGradient id="safeBandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--success)" stop-opacity="0.10" />
          <stop offset="100%" stop-color="var(--success)" stop-opacity="0.04" />
        </linearGradient>
      </defs>
      ${gridLevels.map((lvl) => {
        const gy = toTempY(lvl).toFixed(1);
        return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="var(--border)" stroke-opacity="0.25" stroke-width="1" />`;
      }).join("")}
      <rect x="${padL}" y="${y28}" width="${innerW}" height="${(y15 - y28).toFixed(1)}" rx="4" fill="url(#safeBandGrad)" />
      <line x1="${padL}" y1="${y28}" x2="${w - padR}" y2="${y28}" stroke="var(--warning)" stroke-opacity="0.5" stroke-dasharray="4 4" stroke-width="1" />
      <line x1="${padL}" y1="${y15}" x2="${w - padR}" y2="${y15}" stroke="var(--warning)" stroke-opacity="0.5" stroke-dasharray="4 4" stroke-width="1" />
      <text x="4" y="${Number(y28) + 4}" fill="var(--text-muted)" font-size="10">28°C</text>
      <text x="4" y="${Number(y15) + 4}" fill="var(--text-muted)" font-size="10">15°C</text>
      <path d="${humArea}" fill="url(#humAreaGrad)" />
      <path d="${tempArea}" fill="url(#tempAreaGrad)" />
      <path d="${humPath}" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.88" />
      <path d="${tempPath}" fill="none" stroke="var(--primary)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      ${keyPoints(humPts, "var(--accent)")}
      ${keyPoints(tempPts, "var(--primary)")}
      ${data.filter((_, i) => i % 4 === 0).map((d, idx) => {
        const realIdx = idx * 4;
        return `<text x="${toX(realIdx).toFixed(1)}" y="${h - 6}" text-anchor="middle" fill="var(--text-muted)" font-size="10">${d.hour}</text>`;
      }).join("")}
    `;
  }

  function renderDashboard() {
    const u = currentUnit();
    $("unitMetaSubtitle").textContent = `${u.client} · Vagón isotérmico cerrado 5×2 m (10 m²) · 140 bandejas · ~120 kg/día`;

    // Offline banner & pill
    $("offlineBanner").classList.toggle("hidden", u.online4G);
    $("fifoCount").textContent = u.fifoBuffer;
    const connPill = $("connPill");
    connPill.className = "status-pill " + (u.online4G ? "pill-online" : "pill-offline");
    $("connLabel").textContent = u.online4G ? "4G En Línea" : "Sin 4G (Cerebro Local Activo)";

    // KPIs
    const avgTemp = ((u.temp1 + u.temp2) / 2).toFixed(1);
    const diff = Math.abs(u.temp1 - u.temp2).toFixed(1);
    const tempAlert = Number(avgTemp) > 28 || Number(avgTemp) < 15;
    const sensorFault = Number(diff) > 5;

    $("kpiTemp").textContent = `${avgTemp} °C`;
    $("kpiTemp").style.color = tempAlert || sensorFault ? "var(--danger)" : "var(--text)";
    $("kpiTempMeta").textContent = `Sensor 1: ${u.temp1.toFixed(1)} °C · Sensor 2: ${u.temp2.toFixed(1)} °C (Δ ${diff} °C ${sensorFault ? "DESCALIBRADO" : "OK"} · Ideal 15–28 °C)`;

    const diagPill = $("sensorDiagPill");
    diagPill.className = "status-pill " + (sensorFault ? "pill-danger" : "pill-online");
    diagPill.textContent = sensorFault ? "Falla Sensor Dual (Δ > 5°C)" : "Sensores Duales OK";

    $("kpiHum").textContent = `${u.humidity} %`;
    $("kpiHum").style.color = u.humidity < 70 ? "var(--danger)" : "var(--text)";
    $("kpiHumMeta").textContent = u.humidity < 70
      ? "¡Alerta < 70%! Válvula de emergencia abierta para rehidratar"
      : "Mínimo ideal 70% · Rocío automático cada 3 h";

    $("kpiWater").textContent = `${u.waterTank} %`;
    $("kpiWaterMeta").textContent = u.waterMains
      ? "Red de agua activa · Recircula y ahorra 90% de agua"
      : "Red cortada · Usando tanque de reserva 300 L";

    $("kpiUps").textContent = `${u.upsBattery} %`;
    $("kpiUpsMeta").textContent = u.gridPower
      ? "Luz 220V OK · Batería UPS lista (6–8 h p/ ESP32 y reloj RTC)"
      : "Apagón 220V · UPS cuida batería p/ no perder horarios de riego";

    // Actuators
    const actuators = [
      { label: "Nebulización (rocío fino cada 3 h)", val: u.irrigationActive ? "ACTIVO (regando)" : "En espera (próximo turno)", ok: true },
      { label: "Bombas de Presión Duales (1 + 1 respaldo)", val: u.pumpPrimaryOk ? "Principal OK" : "Secundaria Activa", ok: u.pumpPrimaryOk },
      { label: "Luces LED Vegetales (sol artificial días 4–7)", val: u.ledActive ? "Encendidas (fotosíntesis)" : "Apagadas (ahorro UPS)", ok: u.ledActive },
      { label: "Extractores de Aire (bajan calor > 28 °C)", val: `${u.extractorsPct}% potencia`, ok: u.extractorsPct < 100 },
      { label: "Drenaje y Trampa de Sólidos (filtra restos)", val: u.drainTrapOk ? "Flujo limpio y libre" : "Revisar filtro", ok: u.drainTrapOk }
    ];

    $("actuatorsList").innerHTML = actuators.map((a) => `
      <div class="actuator-row">
        <span>${a.label}</span>
        <strong class="mono" style="color:${a.ok ? "var(--primary)" : "var(--warning)"}">${a.val}</strong>
      </div>
    `).join("");

    // Resilience cards
    $("tcGrid").innerHTML = RESILIENCE_CASES.map((tc) => `
      <button type="button" class="tc-btn ${state.activeScenario === tc.id ? "active" : ""}" data-tc="${tc.id}">
        <span class="tc-id">${tc.id}</span>
        <span class="tc-name">${tc.name}</span>
        <div class="tc-desc">${tc.desc}</div>
      </button>
    `).join("");

    document.querySelectorAll(".tc-btn").forEach((btn) => {
      btn.addEventListener("click", () => triggerScenario(btn.dataset.tc));
    });

    renderChart(u);
  }

  function renderProduction() {
    const u = currentUnit();
    const readyCount = u.racks.filter((r) => r.day >= 7).length;
    $("readyHarvestBadge").textContent = `${readyCount} listos`;
    $("totalHarvestedKg").textContent = `${u.totalHarvestedKg} kg`;

    $("rackGrid").innerHTML = u.racks.map((r) => {
      const ready = r.day >= 7;
      const pct = Math.min(100, Math.round((r.day / 7) * 100));
      return `
        <div class="rack-card ${ready ? "ready" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>${r.id} · ${r.grain}</strong>
            <span class="status-pill ${ready ? "pill-online" : "pill-offline"}" style="padding:2px 8px;font-size:11px;">
              Día ${r.day}/7
            </span>
          </div>
          <div style="font-size:12px;color:var(--text-muted);">
            Etapa: <strong>${r.stage}</strong><br />
            ${r.trays} bandejas · Altura de brote/raíz: <strong class="mono">${r.heightCm} cm</strong>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          ${ready
            ? `<button type="button" class="btn btn-primary btn-sm harvest-btn" data-rack="${r.id}">Cosechar y Sanitizar Lote (${r.estKg} kg)</button>`
            : `<div style="font-size:11.5px;color:var(--text-muted);">Listo para cosechar en ${7 - r.day} día(s) (meta ≥ 20 cm)</div>`
          }
        </div>
      `;
    }).join("");

    document.querySelectorAll(".harvest-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rack = u.racks.find((x) => x.id === btn.dataset.rack);
        if (!rack) return;
        const now = new Date();
        const ts = `Hoy ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        u.harvestLog.unshift({ time: ts, level: rack.id, grain: rack.grain, kg: rack.estKg });
        u.totalHarvestedKg += rack.estKg;
        // Cycle back to Selection & Washing -> Day 1 Dark Germination
        rack.day = 1;
        rack.stage = "Germinación Oscura";
        rack.heightCm = 1;
        showToast(`${rack.id} cosechado (${rack.estKg} kg) y sanitizado — nuevo ciclo iniciado`);
        render();
      });
    });

    $("harvestLogBody").innerHTML = u.harvestLog.map((row) => `
      <tr>
        <td class="mono">${row.time}</td>
        <td><strong>${row.level}</strong></td>
        <td>${row.grain}</td>
        <td class="mono">${row.kg} kg</td>
      </tr>
    `).join("");
  }

  function renderCalculator() {
    const cows = Math.max(0, Number($("calcCows").value) || 0);
    const horses = Math.max(0, Number($("calcHorses").value) || 0);
    const sheep = Math.max(0, Number($("calcSheep").value) || 0);
    const poultry = Math.max(0, Number($("calcPoultry").value) || 0);

    const demand = Math.round(cows * 12 + horses * 9 + sheep * 3.5 + poultry * 0.22);
    const units = Math.max(1, Math.ceil(demand / 120));
    const monthlyProd = units * 3600;
    const costPerKg = ((units * 650) / monthlyProd).toFixed(2);
    const waterSaved = units * 38880;

    $("calcDemandKg").textContent = `${demand} kg/día`;
    $("calcUnits").textContent = `${units} vagón${units > 1 ? "es" : ""} de 10 m² (hasta ${units * 120} kg/día)`;
    $("calcCostPerKg").textContent = `${monthlyProd.toLocaleString("es-AR")} kg/mes · $${costPerKg} USD/kg (canon ÷ producción)`;
    $("calcWaterSaved").textContent = `~${waterSaved.toLocaleString("es-AR")} L/mes ahorrados (90% menos agua)`;

    const ipc = Number($("calcIpc").value) || 0;
    const steerPct = Number($("calcSteer").value) || 0;
    const steerPrice = Math.max(0.1, Number($("calcSteerPrice").value) || 2.1);

    const optA = (650 * (1 + ipc / 100)).toFixed(2);
    const optB = (650 * (1 + steerPct / 100)).toFixed(2);
    const eqKg = Math.round(650 / steerPrice);

    $("calcOptA").textContent = `$${optA} USD/mes (sigue inflación general)`;
    $("calcOptB").textContent = `$${optB} USD/mes (equivale a ≈ ${eqKg} kg de novillo)`;
  }

  function renderRental() {
    const u = currentUnit();
    $("contractUnitId").textContent = state.selectedUnit;
    $("contractIndexMode").textContent = u.indexMode;

    if (state.supplyOrders.length === 0) {
      $("supplyOrdersList").textContent = "Sin pedidos pendientes. Cuando solicite semillas o nutrientes, se entregan sin flete extra en la próxima visita técnica bimestral.";
    } else {
      const esc = window.EcoSecurity ? window.EcoSecurity.escapeHtml : (s) => String(s);
      $("supplyOrdersList").innerHTML = state.supplyOrders.map((o) => `
        <div class="actuator-row" style="margin-top:6px;">
          <span>${esc(o.qty)}× ${esc(o.seed)} + ${esc(o.nutrients)}</span>
          <strong class="mono">${esc(o.unit)} · Solicitado</strong>
        </div>
      `).join("");
    }
  }

  function renderFleet() {
    $("alertsCountBadge").textContent = state.alerts.length;
    $("alertsTableBody").innerHTML = state.alerts.map((a) => `
      <tr>
        <td class="mono">${a.time}</td>
        <td><strong>${a.unit}</strong></td>
        <td><span class="status-pill ${a.severity === "Crítica" ? "pill-danger" : a.severity === "Alerta" || a.severity === "Advertencia" ? "pill-offline" : "pill-online"}">${a.severity}</span></td>
        <td>${a.detail}</td>
      </tr>
    `).join("");
  }

  function render() {
    renderDashboard();
    renderProduction();
    renderCalculator();
    renderRental();
    renderFleet();
  }

  function bindEvents() {
    $("unitSelector").addEventListener("change", (e) => {
      state.selectedUnit = e.target.value;
      state.activeScenario = null;
      render();
    });

    $("roleProducer").addEventListener("click", () => setRole("producer"));
    $("roleTech").addEventListener("click", () => setRole("tech"));

    $("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", state.theme);
      $("themeToggle").textContent = state.theme === "light" ? "Tema Oscuro" : "Tema Claro";
    });

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    $("toggleIrrigationBtn").addEventListener("click", () => {
      const u = currentUnit();
      u.irrigationActive = !u.irrigationActive;
      showToast(u.irrigationActive ? "Riego por nebulización activado manualmente" : "Riego puesto en espera (ciclo automático 3h)");
      render();
    });

    $("resetSimBtn").addEventListener("click", resetConditions);
    $("reconnectBtn").addEventListener("click", () => triggerScenario("TC-02"));

    $("advanceDayBtn").addEventListener("click", () => {
      const u = currentUnit();
      u.racks.forEach((r) => {
        if (r.day < 7) {
          r.day += 1;
          r.heightCm = Math.min(24, r.heightCm + 3);
          r.stage = r.day <= 3 ? "Germinación Oscura" : r.day < 7 ? "Crecimiento Verde" : "Cosecha y Entrega";
        }
      });
      showToast("Ciclo rotativo avanzado +1 día");
      render();
    });

    ["calcCows", "calcHorses", "calcSheep", "calcPoultry", "calcIpc", "calcSteer", "calcSteerPrice"].forEach((id) => {
      $(id).addEventListener("input", renderCalculator);
    });

    $("suppliesForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.supplyOrders.unshift({
        unit: state.selectedUnit,
        seed: $("supplySeed").value,
        qty: $("supplyQty").value,
        nutrients: $("supplyNutrients").value
      });
      showToast("Pedido de semillas/nutrientes registrado para entrega");
      renderRental();
    });

    const supportLimiter = window.EcoSecurity
      ? window.EcoSecurity.createRateLimiter({ key: "wa_support", maxAttempts: 3, windowMs: 60000, lockoutMs: 30000 })
      : null;

    $("whatsappSupportBtn").addEventListener("click", () => {
      if (supportLimiter && !supportLimiter.consume().allowed) {
        showToast("Límite de solicitudes de soporte alcanzado (OWASP API4). Esperá 30 s.");
        return;
      }
      addAlert(state.selectedUnit, "Info", "Solicitud de asistencia técnica vía WhatsApp/SMS iniciada por productor.");
      showToast("Ticket de soporte directo abierto (respuesta técnica < 2h / reemplazo ≤ 72h)");
      renderFleet();
    });
  }

  // Periodic subtle Edge telemetry simulation
  setInterval(() => {
    const u = currentUnit();
    if (!state.activeScenario || state.activeScenario === "TC-01") {
      u.temp1 = +(u.temp1 + (Math.random() - 0.5) * 0.2).toFixed(1);
      u.temp2 = +(u.temp1 + 0.2).toFixed(1);
      u.humidity = Math.min(90, Math.max(76, u.humidity + Math.round((Math.random() - 0.5) * 1.4)));
      if (!u.online4G) {
        u.fifoBuffer += 1;
      }
      renderDashboard();
    }
  }, 4500);

  bindEvents();
  render();

  if (window.EcoClients && $("tab-clients")) {
    window.EcoClients.render($("tab-clients"), { role: state.role });
  }
  if (window.EcoLocation && $("tab-location")) {
    window.EcoLocation.render($("tab-location"), {
      onNotify: (msg) => showToast(msg)
    });
  }
  if (window.EcoAuth) {
    window.EcoAuth.renderSessionBadge($("sessionBadgeSlot"));
    window.EcoAuth.init({
      onLoginSuccess: (session) => {
        if (session && session.role) {
          setRole(session.role);
        }
        showToast("Bienvenido/a, " + (session ? session.name : "usuario"));
      },
      onLogout: () => {
        showToast("Sesión cerrada correctamente");
      }
    });
  }
})();
