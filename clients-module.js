/**
 * EcoForraje UTNBA - Módulo de Cartera de 10 Clientes Agropecuarios, Trabajos Realizados y Gráficos SVG
 * IIFE compatible con ejecución directa (file:// y HTTP). Expone window.EcoClients.
 */
(function (global) {
  'use strict';

  function esc(val) {
    if (global.EcoSecurity && typeof global.EcoSecurity.escapeHtml === 'function') {
      return global.EcoSecurity.escapeHtml(val);
    }
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var CLIENTS = [
    {
      id: 1,
      name: 'Estancia La Esperanza',
      owner: 'Juan Pérez',
      city: 'Luján, Bs. As.',
      sector: 'Bovinos',
      sectorLabel: 'Bovinos de Leche',
      units: 1,
      dailyKg: 120,
      waterSavedMonthL: 38880,
      plan: 'Hedge Agrícola (kg novillo)',
      problem: 'Fuerte caída de pastura natural en invierno y alto costo de alimento balanceado.',
      workDone: 'Traslado en camión camilla, conexión monofásica 220 V y agua de pozo, trampa de sólidos a cámara séptica y capacitación de 2 operarios.',
      result: 'Suplementación estable para 10 vacas lecheras (USD 0,18/kg) con +12% de continuidad productiva.'
    },
    {
      id: 2,
      name: 'Club Hípico San Martín',
      owner: 'Lucía Fernández',
      city: 'Pilar, Bs. As.',
      sector: 'Equinos',
      sectorLabel: 'Equinos Deportivos',
      units: 1,
      dailyKg: 125,
      waterSavedMonthL: 40500,
      plan: 'IPC Trimestral',
      problem: 'Cólicos digestivos ocasionales por fardos secos con polvo y escasez de verde en pista.',
      workDone: 'Instalación llave en mano junto a caballerizas, parametrización de ciclos de avena/cebada y alertas RF-02 por WhatsApp.',
      result: 'Alimentación diaria de 14 caballos deportivos con notable mejora del pelaje y digestión.'
    },
    {
      id: 3,
      name: 'Chacra Don Mateo',
      owner: 'Mateo Giménez',
      city: 'Mercedes, Bs. As.',
      sector: 'Bovinos',
      sectorLabel: 'Bovinos de Carne',
      units: 2,
      dailyKg: 240,
      waterSavedMonthL: 77760,
      plan: 'Hedge Agrícola (kg novillo)',
      problem: 'Sequía estacional en lotes de recría con pérdida de peso vivo y compras de emergencia.',
      workDone: 'Despliegue de 2 módulos 5×2 m en paralelo, tanque auxiliar común de 600 L y programación de cosecha alternada.',
      result: '240 kg/día constantes de maíz y cebada hidropónica para 22 terneros en recría.'
    },
    {
      id: 4,
      name: 'Haras Los Robles',
      owner: 'Roberto Álvarez',
      city: 'S. A. de Areco, Bs. As.',
      sector: 'Equinos',
      sectorLabel: 'Equinos de Cría',
      units: 1,
      dailyKg: 130,
      waterSavedMonthL: 42120,
      plan: 'IPC Trimestral',
      problem: 'Cortes frecuentes de señal celular y cortes rurales de energía de 4 a 6 horas.',
      workDone: 'Configuración de controlador Edge ESP32 con memoria FIFO de 7 días y UPS dedicada para RTC/sensores + mantenimiento bimestral.',
      result: 'Cero pérdida de lotes durante apagones rurales; 15 yeguas madre con ración verde todo el año.'
    },
    {
      id: 5,
      name: 'Tambo El Amanecer',
      owner: 'Sofía Echeverría',
      city: 'Cañuelas, Bs. As.',
      sector: 'Bovinos',
      sectorLabel: 'Tambo Bovino',
      units: 2,
      dailyKg: 250,
      waterSavedMonthL: 81000,
      plan: 'Hedge Agrícola (litros leche)',
      problem: 'Pérdida de litros diarios cuando sube el concentrado comercial frente al precio de la leche.',
      workDone: 'Instalación de 2 vagones junto al tambo, ajuste indexado a litros de leche cruda y provisión mensual de semilla tratada.',
      result: 'Refuerzo de ración para 20 vacas en ordeñe reduciendo 28% el gasto en concentrado.'
    },
    {
      id: 6,
      name: 'Cabaña Ovina Pampa Verde',
      owner: 'Carlos Benítez',
      city: 'Chascomús, Bs. As.',
      sector: 'Ovinos/Caprinos',
      sectorLabel: 'Ovinos y Caprinos',
      units: 1,
      dailyKg: 115,
      waterSavedMonthL: 37260,
      plan: 'IPC Trimestral',
      problem: 'Heladas severas sobre verdeos de invierno para majada reproductora.',
      workDone: 'Aislamiento reforzado en puerta sellada, calibración térmica 15–28 °C y entrega inicial de kit de nutrientes orgánicos.',
      result: '35 cabezas ovinas alimentadas diariamente con colchón radicular de 21 cm.'
    },
    {
      id: 7,
      name: 'Granja Integral Las Acacias',
      owner: 'Mariana López',
      city: 'Lobos, Bs. As.',
      sector: 'Aves/Conejos',
      sectorLabel: 'Aves y Conejos',
      units: 1,
      dailyKg: 110,
      waterSavedMonthL: 35640,
      plan: 'IPC Trimestral',
      problem: 'Alto consumo de agua en quinta y dificultad para dar forraje fresco parejo a más de 500 animales.',
      workDone: 'Puesta en marcha de sistema de microaspersión con recirculación (90% ahorro) y protocolo anti-hongos para bandejas.',
      result: 'Raciones verdes diarias para 520 gallinas ponedoras y conejos con mínima huella hídrica.'
    },
    {
      id: 8,
      name: 'Establecimiento Santa Clara',
      owner: 'Diego Morales',
      city: 'Navarro, Bs. As.',
      sector: 'Bovinos',
      sectorLabel: 'Bovinos de Leche',
      units: 1,
      dailyKg: 120,
      waterSavedMonthL: 38880,
      plan: 'Hedge Agrícola (kg novillo)',
      problem: 'Baja presión en la bomba de agua del corral en horas pico de verano.',
      workDone: 'Integración automática con tanque auxiliar de 300 L + electroválvula de emergencia y doble sensor térmico.',
      result: 'Continuidad del riego nebulizado cada 3 h sin estrés hídrico para 11 vacas.'
    },
    {
      id: 9,
      name: 'Centro Ecuestre del Sur',
      owner: 'Fernando Sosa',
      city: 'Ezeiza, Bs. As.',
      sector: 'Equinos',
      sectorLabel: 'Equinos de Salto',
      units: 1,
      dailyKg: 120,
      waterSavedMonthL: 38880,
      plan: 'IPC Trimestral',
      problem: 'Olas de calor de verano arriba de 34 °C en galpones cercanos.',
      workDone: 'Parametrización de extractores doble velocidad al 100% ante >28 °C, baliza sonora exterior y visita preventiva bimestral.',
      result: 'Temperatura interna controlada bajo 26 °C y 13 caballos con suplemento fresco diario.'
    },
    {
      id: 10,
      name: 'Quinta Agroecológica El Brocal',
      owner: 'Elena Quiroga',
      city: 'La Plata, Bs. As.',
      sector: 'Aves/Conejos',
      sectorLabel: 'Caprinos y Aves',
      units: 1,
      dailyKg: 115,
      waterSavedMonthL: 37260,
      plan: 'IPC Trimestral',
      problem: 'Espacio reducido (quinta periurbana) sin hectáreas libres para pastoreo.',
      workDone: 'Instalación compacta en 10 m² (5×2 m), drenaje con trampa de sólidos hacia biofiltro y capacitación familiar.',
      result: 'Equivalente a hectáreas de pastura en 10 m² para 25 cabras y 220 aves de corral.'
    }
  ];

  var SECTOR_COLORS = {
    'Bovinos': 'var(--primary, #2e7d5b)',
    'Equinos': 'var(--accent, var(--chart-2, #4a90b8))',
    'Ovinos/Caprinos': 'var(--warning, #c7822b)',
    'Aves/Conejos': 'var(--success, #2d8a5e)'
  };

  function buildBarsSvg(list) {
    var rowH = 28;
    var topPad = 14;
    var leftPad = 195;
    var rightPad = 65;
    var w = 680;
    var h = topPad + list.length * rowH + 16;
    var maxKg = Math.max.apply(null, list.map(function (c) { return c.dailyKg; }).concat([260]));
    var barArea = w - leftPad - rightPad;

    var rows = list.map(function (c, i) {
      var y = topPad + i * rowH;
      var bw = Math.max(18, Math.round((c.dailyKg / maxKg) * barArea));
      var col = SECTOR_COLORS[c.sector] || 'var(--primary, #2e7d5b)';
      return [
        '<text x="' + (leftPad - 10) + '" y="' + (y + 14) + '" text-anchor="end" font-size="11" fill="var(--text,var(--foreground,#24332b))">' + esc(c.name) + '</text>',
        '<rect x="' + leftPad + '" y="' + (y + 3) + '" width="' + barArea + '" height="16" rx="8" fill="var(--surface-alt,var(--content,#edf3ee))" />',
        '<rect x="' + leftPad + '" y="' + (y + 3) + '" width="' + bw + '" height="16" rx="8" fill="' + esc(col) + '" fill-opacity="0.82" />',
        '<text x="' + (leftPad + bw + 8) + '" y="' + (y + 14) + '" font-size="11" font-weight="700" fill="var(--text,var(--foreground,#24332b))">' + esc(c.dailyKg) + ' kg/d</text>'
      ].join('');
    }).join('');

    return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;display:block;">' + rows + '</svg>';
  }

  function buildSectorSummarySvg() {
    var groups = ['Bovinos', 'Equinos', 'Ovinos/Caprinos', 'Aves/Conejos'].map(function (sec) {
      var items = CLIENTS.filter(function (c) { return c.sector === sec; });
      var kg = items.reduce(function (acc, x) { return acc + x.dailyKg; }, 0);
      return { sec: sec, count: items.length, kg: kg, color: SECTOR_COLORS[sec] };
    });
    var totalKg = groups.reduce(function (a, b) { return a + b.kg; }, 0);
    var xAcc = 20;
    var barW = 540;

    var stacked = groups.map(function (g) {
      var segW = Math.round((g.kg / totalKg) * barW);
      var rect = '<rect x="' + xAcc + '" y="22" width="' + Math.max(12, segW - 3) + '" height="24" rx="6" fill="' + esc(g.color) + '" fill-opacity="0.85" />';
      xAcc += segW;
      return rect;
    }).join('');

    var legend = groups.map(function (g, i) {
      var y = 68 + i * 24;
      var pct = Math.round((g.kg / totalKg) * 100);
      return '<circle cx="28" cy="' + y + '" r="6" fill="' + esc(g.color) + '" />' +
        '<text x="42" y="' + (y + 4) + '" font-size="11.5" fill="var(--text,var(--foreground,#24332b))">' + esc(g.sec) + ': <strong>' + esc(g.count) + ' cliente(s)</strong> · ' + esc(g.kg) + ' kg/día (' + esc(pct) + '%)</text>';
    }).join('');

    return '<svg viewBox="0 0 580 165" style="width:100%;height:auto;display:block;">' +
      '<text x="20" y="14" font-size="11" font-weight="700" fill="var(--text-muted,var(--muted-foreground,#5e7267))">DISTRIBUCIÓN DE PRODUCCIÓN DIARIA POR RUBRO (TOTAL ' + esc(totalKg) + ' KG/DÍA)</text>' +
      stacked + legend +
      '</svg>';
  }

  function render(containerEl, options) {
    if (!containerEl) return;
    var role = (options && options.role) || 'producer';
    var activeSector = 'Todos';
    var selectedId = 5; // Tambo El Amanecer como ejemplo inicial didáctico

    function getVisibleClients() {
      if (!global.EcoSecurity) return CLIENTS;
      return CLIENTS.map(function (c) {
        return global.EcoSecurity.anonymizeClientRecord(c, role);
      });
    }

    function paint() {
      var visibleClients = getVisibleClients();
      var filtered = activeSector === 'Todos'
        ? visibleClients
        : visibleClients.filter(function (c) { return c.sector === activeSector; });

      var totalUnits = visibleClients.reduce(function (a, c) { return a + c.units; }, 0);
      var totalDailyKg = visibleClients.reduce(function (a, c) { return a + c.dailyKg; }, 0);
      var totalWaterL = visibleClients.reduce(function (a, c) { return a + c.waterSavedMonthL; }, 0);
      var sel = visibleClients.find(function (c) { return c.id === selectedId; }) || visibleClients[0];

      var filters = ['Todos', 'Bovinos', 'Equinos', 'Ovinos/Caprinos', 'Aves/Conejos'];

      containerEl.innerHTML = [
        '<div class="page-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:16px;">',
        '  <div>',
        '    <h1 class="page-title" style="font-size:20px;font-weight:700;">10 Clientes Agropecuarios y Trabajos Realizados</h1>',
        '    <p class="page-subtitle" style="font-size:13px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Casos ejemplares en la Provincia de Buenos Aires: cómo el mismo vagón 5×2 m resuelve la falta de pastura en distintos rubros.</p>',
        '  </div>',
        '</div>',

        '<!-- Caja pedagógica -->',
        '<div class="card" style="margin-bottom:16px;padding:14px 16px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);border-radius:14px;">',
        '  <div style="font-size:13px;font-weight:700;color:var(--primary,#2e7d5b);margin-bottom:4px;">¿Cómo leer esta cartera de clientes? (Guía didáctica)</div>',
        '  <div style="font-size:12.5px;color:var(--text-muted,var(--muted-foreground,#5e7267));">',
        '    Cada establecimiento tiene un desafío distinto (sequía, heladas, cortes de luz o falta de superficie). Hacé clic en cualquier fila de la tabla para ver el recorrido completo: <strong>Problema en el campo → Trabajo realizado por EcoForraje → Resultado medido</strong>.',
        (role !== 'tech' ? ' <span style="color:var(--primary,#2e7d5b);font-weight:600;">(Privacidad activa: nombres y establecimientos anonimizados en vista Productor; cambiá a Soporte / Empresa para auditoría completa.)</span>' : ''),
        '  </div>',
        '</div>',

        '<!-- KPIs cartera -->',
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-bottom:16px;">',
        '  <div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:14px;">',
        '    <div style="font-size:12px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Clientes Activos</div>',
        '    <div class="mono" style="font-size:24px;font-weight:700;">10 campos</div>',
        '    <div style="font-size:11.5px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Bs. As. (Luján a La Plata)</div>',
        '  </div>',
        '  <div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:14px;">',
        '    <div style="font-size:12px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Vagones 5×2 m en Campo</div>',
        '    <div class="mono" style="font-size:24px;font-weight:700;">' + esc(totalUnits) + ' módulos</div>',
        '    <div style="font-size:11.5px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Instalación llave en mano</div>',
        '  </div>',
        '  <div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:14px;">',
        '    <div style="font-size:12px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Producción Total Diaria</div>',
        '    <div class="mono" style="font-size:24px;font-weight:700;color:var(--primary,#2e7d5b);">' + esc(totalDailyKg.toLocaleString('es-AR')) + ' kg/día</div>',
        '    <div style="font-size:11.5px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Forraje fresco todo el año</div>',
        '  </div>',
        '  <div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:14px;">',
        '    <div style="font-size:12px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Agua Ahorrada / Mes</div>',
        '    <div class="mono" style="font-size:24px;font-weight:700;color:var(--success,#2d8a5e);">' + esc(Math.round(totalWaterL / 1000).toLocaleString('es-AR')) + ' mil L</div>',
        '    <div style="font-size:11.5px;color:var(--text-muted,var(--muted-foreground,#5e7267));">90% menos vs pastoreo</div>',
        '  </div>',
        '</div>',

        '<!-- Gráficos SVG -->',
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;margin-bottom:16px;">',
        '  <div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:16px;">',
        '    <div style="font-size:14px;font-weight:700;margin-bottom:8px;">Gráfico 1: Producción Diaria por Cliente (kg/día)</div>',
        buildBarsSvg(filtered),
        '  </div>',
        '  <div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">',
        '    <div>',
        '      <div style="font-size:14px;font-weight:700;margin-bottom:8px;">Gráfico 2: Participación por Rubro Ganadero</div>',
        buildSectorSummarySvg(),
        '    </div>',
        '    <div style="padding:12px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);font-size:12px;">',
        '      <strong style="color:var(--primary,#2e7d5b);">Ejemplo numérico paso a paso (Tambo El Amanecer — Cañuelas):</strong><br />',
        '      2 vagones × 125 kg/día = <strong>250 kg/día</strong> (7.500 kg/mes). Con 250 kg diarios suplementan <strong>20 vacas en ordeñe</strong> (12,5 kg c/u) a <strong>~USD 0,17/kg</strong>, ahorrando <strong>81.000 L de agua/mes</strong>.',
        '    </div>',
        '  </div>',
        '</div>',

        '<!-- Ficha del trabajo seleccionado + Tabla de 10 clientes -->',
        '<div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:16px;margin-bottom:16px;">',
        '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">',
        '    <div style="font-size:14px;font-weight:700;">Detalle Pedagógico del Trabajo Realizado: <span style="color:var(--primary,#2e7d5b);">' + esc(sel.name) + ' (' + esc(sel.city) + ')</span></div>',
        '    <span style="font-size:11.5px;padding:3px 9px;border-radius:999px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);font-weight:600;">' + esc(sel.sectorLabel) + ' · ' + esc(sel.units) + ' vagón(es)</span>',
        '  </div>',
        '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;font-size:12.5px;">',
        '    <div style="padding:10px 12px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));"><strong>1. Problema en el campo:</strong><br />' + esc(sel.problem) + '</div>',
        '    <div style="padding:10px 12px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));"><strong>2. Trabajo realizado por EcoForraje:</strong><br />' + esc(sel.workDone) + '</div>',
        '    <div style="padding:10px 12px;border-radius:10px;background:color-mix(in srgb,var(--success,#2d8a5e) 10%,var(--surface,var(--card,#fcfdfc)));border:1px solid color-mix(in srgb,var(--success,#2d8a5e) 25%,var(--border,#d9e4dc));"><strong>3. Resultado medido:</strong><br />' + esc(sel.result) + '</div>',
        '  </div>',
        '</div>',

        '<div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:16px;">',
        '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">',
        '    <div style="font-size:14px;font-weight:700;">Listado Completo (Hacé clic en un cliente para ver su trabajo)</div>',
        '    <div style="display:flex;flex-wrap:wrap;gap:6px;">',
        filters.map(function (f) {
          var on = activeSector === f;
          return '<button type="button" class="eco-sector-btn" data-sec="' + esc(f) + '" style="padding:5px 10px;font-size:12px;border-radius:8px;border:1px solid var(--border,#d9e4dc);cursor:pointer;font-weight:600;background:' + (on ? 'var(--primary,#2e7d5b)' : 'var(--surface-alt,var(--content,#edf3ee))') + ';color:' + (on ? 'var(--primary-fg,var(--primary-foreground,#ffffff))' : 'var(--text,var(--foreground,#24332b))') + ';">' + esc(f) + '</button>';
        }).join(''),
        '    </div>',
        '  </div>',
        '  <div style="overflow-x:auto;">',
        '    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">',
        '      <thead><tr style="border-bottom:1px solid var(--border,#d9e4dc);text-align:left;color:var(--text-muted,var(--muted-foreground,#5e7267));">',
        '        <th style="padding:8px 10px;">#</th><th>Establecimiento</th><th>Localidad</th><th>Rubro</th><th>Vagones</th><th>Producción</th><th>Agua Ahorrada/mes</th><th>Contrato</th>',
        '      </tr></thead>',
        '      <tbody>',
        filtered.map(function (c) {
          var activeRow = c.id === selectedId;
          return '<tr class="eco-client-row" data-cid="' + esc(c.id) + '" style="cursor:pointer;border-bottom:1px solid var(--border,#d9e4dc);background:' + (activeRow ? 'color-mix(in srgb,var(--primary,#2e7d5b) 9%,transparent)' : 'transparent') + ';">' +
            '<td class="mono" style="padding:9px 10px;">' + esc(c.id) + '</td>' +
            '<td><strong>' + esc(c.name) + '</strong><div style="font-size:11px;color:var(--text-muted,var(--muted-foreground,#5e7267));">' + esc(c.owner) + '</div></td>' +
            '<td>' + esc(c.city) + '</td>' +
            '<td>' + esc(c.sectorLabel) + '</td>' +
            '<td class="mono">' + esc(c.units) + '</td>' +
            '<td class="mono"><strong>' + esc(c.dailyKg) + ' kg/d</strong></td>' +
            '<td class="mono">' + esc(c.waterSavedMonthL.toLocaleString('es-AR')) + ' L</td>' +
            '<td>' + esc(c.plan) + '</td>' +
          '</tr>';
        }).join(''),
        '      </tbody>',
        '    </table>',
        '  </div>',
        '</div>'
      ].join('\n');

      containerEl.querySelectorAll('.eco-sector-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          activeSector = b.getAttribute('data-sec');
          paint();
        });
      });

      containerEl.querySelectorAll('.eco-client-row').forEach(function (row) {
        row.addEventListener('click', function () {
          selectedId = Number(row.getAttribute('data-cid'));
          paint();
        });
      });
    }

    paint();
  }

  global.EcoClients = { render: render, CLIENTS: CLIENTS };
})(window);
