/**
 * EcoForraje UTNBA - Módulo de Contacto, Sede Buenos Aires y Plano Esquemático SVG
 * IIFE compatible con ejecución directa (file:// y HTTP). Expone window.EcoLocation.
 */
(function (global) {
  'use strict';

  var ZONES = [
    {
      id: 1,
      title: '1. Oficina Técnica & Monitoreo Cloud',
      short: 'Recepción UTNBA / Centro 4G',
      desc: 'Aquí se configuran los controladores ESP32, se prueban los sensores duales de temperatura/humedad y se monitorean las alertas SMS/WhatsApp de toda la flota.',
      color: 'var(--accent, var(--chart-2, #4a90b8))'
    },
    {
      id: 2,
      title: '2. Taller de Ensamble Modular (5×2 m)',
      short: 'Armado Estandarizado',
      desc: 'Se ensambla la estructura isotérmica con paneles sándwich, piso fenólico, 4 racks dobles (140 bandejas), iluminación LED vegetal y extractores duales.',
      color: 'var(--primary, #2e7d5b)'
    },
    {
      id: 3,
      title: '3. Banco de Pruebas Hidráulicas y UPS',
      short: 'Estanqueidad y Respaldo',
      desc: 'Antes de salir al campo, cada vagón pasa pruebas de riego nebulizado con tanque auxiliar de 300 L, trampa de sólidos y autonomía UPS de 6 a 8 horas.',
      color: 'var(--success, #2d8a5e)'
    },
    {
      id: 4,
      title: '4. Playa de Carga — Camión Camilla',
      short: 'Despacho a Rutas 5, 7, 8 y 9',
      desc: 'Zona de maniobra con salida directa hacia Av. Gral. Paz y autopistas para transportar el vagón terminado hasta la chacra del productor.',
      color: 'var(--warning, #c7822b)'
    }
  ];

  function buildMacroSvg(activeZone) {
    return [
      '<svg viewBox="0 0 760 350" class="eco-loc-svg" style="width:100%;height:auto;display:block;border-radius:12px;border:1px solid var(--border,#d9e4dc);background:var(--surface-alt,var(--content,#edf3ee));">',
      '  <defs>',
      '    <pattern id="locGrid" width="38" height="38" patternUnits="userSpaceOnUse">',
      '      <path d="M 38 0 L 0 0 0 38" fill="none" stroke="var(--border,#d9e4dc)" stroke-width="0.7" stroke-opacity="0.55" />',
      '    </pattern>',
      '  </defs>',
      '  <rect width="760" height="350" fill="url(#locGrid)" />',
      '  <!-- Manzana / Campus verde suave -->',
      '  <rect x="220" y="95" width="310" height="175" rx="16" fill="color-mix(in srgb, var(--primary,#2e7d5b) 10%, var(--surface,var(--card,#fcfdfc)))" stroke="var(--primary,#2e7d5b)" stroke-width="1.5" stroke-dasharray="5 4" />',
      '  <text x="235" y="116" font-size="11" font-weight="700" fill="var(--primary,#2e7d5b)">PREDIO CAMPUS UTNBA / SEDE ECOFORRAJE (VILLA LUGANO, CABA)</text>',
      '  <!-- Avenidas principales -->',
      '  <line x1="0" y1="62" x2="760" y2="62" stroke="color-mix(in srgb, var(--warning,#c7822b) 55%, var(--border,#d9e4dc))" stroke-width="14" />',
      '  <text x="22" y="66" font-size="10.5" font-weight="700" fill="var(--text,var(--foreground,#24332b))">Au. Dellepiane / Conexión Au. Riccheri → Rutas Nacionales 5, 7 y 8 (Campo)</text>',
      '  <line x1="115" y1="0" x2="115" y2="350" stroke="color-mix(in srgb, var(--accent,var(--chart-2,#4a90b8)) 42%, var(--border,#d9e4dc))" stroke-width="16" />',
      '  <text x="119" y="215" font-size="10.5" font-weight="700" fill="var(--text,var(--foreground,#24332b))" transform="rotate(-90 119 215)">Av. General Paz (Acceso Norte/Oeste)</text>',
      '  <line x1="0" y1="298" x2="760" y2="298" stroke="color-mix(in srgb, var(--text-muted,#5e7267) 25%, transparent)" stroke-width="10" />',
      '  <text x="240" y="302" font-size="10" font-weight="600" fill="var(--text,var(--foreground,#24332b))">Av. Mozart 2300 (Frente Institucional)</text>',
      '  <line x1="595" y1="0" x2="595" y2="350" stroke="color-mix(in srgb, var(--text-muted,#5e7267) 25%, transparent)" stroke-width="10" />',
      '  <text x="602" y="215" font-size="10" font-weight="600" fill="var(--text,var(--foreground,#24332b))" transform="rotate(-90 602 215)">Av. Escalada (CABA)</text>',
      '  <!-- 4 sectores dentro del predio -->',
      '  <g class="eco-map-zone" data-zone="1" style="cursor:pointer">',
      '    <rect x="238" y="130" width="128" height="58" rx="10" fill="var(--surface,var(--card,#fcfdfc))" stroke="' + (activeZone === 1 ? 'var(--accent,var(--chart-2,#4a90b8))' : 'var(--border,#d9e4dc)') + '" stroke-width="' + (activeZone === 1 ? '2.5' : '1.2') + '" />',
      '    <circle cx="256" cy="148" r="10" fill="var(--accent,var(--chart-2,#4a90b8))" />',
      '    <text x="256" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1</text>',
      '    <text x="272" y="151" font-size="10.5" font-weight="700" fill="var(--text,var(--foreground,#24332b))">Oficina Técnica</text>',
      '    <text x="248" y="172" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Soporte UTNBA &amp; 4G</text>',
      '  </g>',
      '  <g class="eco-map-zone" data-zone="2" style="cursor:pointer">',
      '    <rect x="382" y="130" width="132" height="58" rx="10" fill="var(--surface,var(--card,#fcfdfc))" stroke="' + (activeZone === 2 ? 'var(--primary,#2e7d5b)' : 'var(--border,#d9e4dc)') + '" stroke-width="' + (activeZone === 2 ? '2.5' : '1.2') + '" />',
      '    <circle cx="400" cy="148" r="10" fill="var(--primary,#2e7d5b)" />',
      '    <text x="400" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2</text>',
      '    <text x="416" y="151" font-size="10.5" font-weight="700" fill="var(--text,var(--foreground,#24332b))">Taller Modular</text>',
      '    <text x="392" y="172" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Ensamble vagón 5×2 m</text>',
      '  </g>',
      '  <g class="eco-map-zone" data-zone="3" style="cursor:pointer">',
      '    <rect x="238" y="198" width="128" height="58" rx="10" fill="var(--surface,var(--card,#fcfdfc))" stroke="' + (activeZone === 3 ? 'var(--success,#2d8a5e)' : 'var(--border,#d9e4dc)') + '" stroke-width="' + (activeZone === 3 ? '2.5' : '1.2') + '" />',
      '    <circle cx="256" cy="216" r="10" fill="var(--success,#2d8a5e)" />',
      '    <text x="256" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3</text>',
      '    <text x="272" y="219" font-size="10.5" font-weight="700" fill="var(--text,var(--foreground,#24332b))">Banco Hidráulico</text>',
      '    <text x="248" y="240" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Pruebas 300 L + UPS</text>',
      '  </g>',
      '  <g class="eco-map-zone" data-zone="4" style="cursor:pointer">',
      '    <rect x="382" y="198" width="132" height="58" rx="10" fill="var(--surface,var(--card,#fcfdfc))" stroke="' + (activeZone === 4 ? 'var(--warning,#c7822b)' : 'var(--border,#d9e4dc)') + '" stroke-width="' + (activeZone === 4 ? '2.5' : '1.2') + '" />',
      '    <circle cx="400" cy="216" r="10" fill="var(--warning,#c7822b)" />',
      '    <text x="400" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">4</text>',
      '    <text x="416" y="219" font-size="10.5" font-weight="700" fill="var(--text,var(--foreground,#24332b))">Playa Camilla</text>',
      '    <text x="392" y="240" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Carga hacia rutas</text>',
      '  </g>',
      '  <!-- Flecha logística hacia autopista -->',
      '  <path d="M 448 198 L 448 80 L 145 80" fill="none" stroke="var(--warning,#c7822b)" stroke-width="2" stroke-dasharray="4 3" />',
      '  <polygon points="145,75 133,80 145,85" fill="var(--warning,#c7822b)" />',
      '  <text x="615" y="112" font-size="10" font-weight="700" fill="var(--text,var(--foreground,#24332b))">Taller Norte (Pilar)</text>',
      '  <text x="615" y="126" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Panamericana Km 38,5</text>',
      '  <text x="615" y="140" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Salida Ruta 8 y 9</text>',
      '  <!-- Rosa de los vientos simple -->',
      '  <circle cx="715" cy="312" r="18" fill="var(--surface,var(--card,#fcfdfc))" stroke="var(--border,#d9e4dc)" />',
      '  <text x="715" y="307" text-anchor="middle" font-size="9" font-weight="700" fill="var(--primary,#2e7d5b)">N</text>',
      '  <path d="M 715 309 L 711 321 L 715 318 L 719 321 Z" fill="var(--primary,#2e7d5b)" />',
      '</svg>'
    ].join('\n');
  }

  function buildPlantSvg(activeZone) {
    return [
      '<svg viewBox="0 0 760 350" class="eco-loc-svg" style="width:100%;height:auto;display:block;border-radius:12px;border:1px solid var(--border,#d9e4dc);background:var(--surface-alt,var(--content,#edf3ee));">',
      '  <rect x="26" y="24" width="708" height="302" rx="16" fill="var(--surface,var(--card,#fcfdfc))" stroke="var(--border,#d9e4dc)" stroke-width="1.5" />',
      '  <text x="44" y="50" font-size="12" font-weight="700" fill="var(--primary,#2e7d5b)">PLANO INTERNO DEL CENTRO DE ENSAMBLE Y PRUEBAS (ECOFORRAJE BUENOS AIRES)</text>',
      '  <!-- Zona 1 -->',
      '  <g class="eco-map-zone" data-zone="1" style="cursor:pointer">',
      '    <rect x="46" y="70" width="165" height="232" rx="12" fill="color-mix(in srgb, var(--accent,var(--chart-2,#4a90b8)) 10%, transparent)" stroke="var(--accent,var(--chart-2,#4a90b8))" stroke-width="' + (activeZone === 1 ? '2.5' : '1.2') + '" />',
      '    <text x="58" y="92" font-size="11" font-weight="700" fill="var(--text,var(--foreground,#24332b))">1. Oficina &amp; Lab IoT</text>',
      '    <text x="58" y="112" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">• Programación ESP32</text>',
      '    <text x="58" y="128" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">• Calibración Dual</text>',
      '    <text x="58" y="144" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">• Capacitación cliente</text>',
      '    <text x="58" y="286" font-size="9.5" font-weight="700" fill="var(--accent,var(--chart-2,#4a90b8))">Acceso Av. Mozart</text>',
      '  </g>',
      '  <!-- Zona 2 -->',
      '  <g class="eco-map-zone" data-zone="2" style="cursor:pointer">',
      '    <rect x="226" y="70" width="215" height="232" rx="12" fill="color-mix(in srgb, var(--primary,#2e7d5b) 10%, transparent)" stroke="var(--primary,#2e7d5b)" stroke-width="' + (activeZone === 2 ? '2.5' : '1.2') + '" />',
      '    <text x="238" y="92" font-size="11" font-weight="700" fill="var(--text,var(--foreground,#24332b))">2. Bahía de Ensamble 5×2 m</text>',
      '    <!-- Dibujo esquemático del vagón 5x2m -->',
      '    <rect x="248" y="115" width="170" height="82" rx="6" fill="var(--surface,var(--card,#fcfdfc))" stroke="var(--primary,#2e7d5b)" stroke-width="1.8" />',
      '    <line x1="258" y1="138" x2="408" y2="138" stroke="var(--success,#2d8a5e)" stroke-width="5" stroke-linecap="round" />',
      '    <line x1="258" y1="174" x2="408" y2="174" stroke="var(--success,#2d8a5e)" stroke-width="5" stroke-linecap="round" />',
      '    <text x="333" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Pasillo Central (4 racks)</text>',
      '    <text x="238" y="220" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Panel sándwich + 140 bandejas</text>',
      '    <text x="238" y="236" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">LED espectro vegetal + Extractores</text>',
      '  </g>',
      '  <!-- Zona 3 -->',
      '  <g class="eco-map-zone" data-zone="3" style="cursor:pointer">',
      '    <rect x="456" y="70" width="135" height="232" rx="12" fill="color-mix(in srgb, var(--success,#2d8a5e) 10%, transparent)" stroke="var(--success,#2d8a5e)" stroke-width="' + (activeZone === 3 ? '2.5' : '1.2') + '" />',
      '    <text x="466" y="92" font-size="11" font-weight="700" fill="var(--text,var(--foreground,#24332b))">3. Pruebas Hídricas</text>',
      '    <text x="466" y="114" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">• Tanque 300 L</text>',
      '    <text x="466" y="130" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">• Bombas duales</text>',
      '    <text x="466" y="146" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">• Trampa sólidos</text>',
      '    <text x="466" y="162" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">• Test UPS 6–8 h</text>',
      '  </g>',
      '  <!-- Zona 4 -->',
      '  <g class="eco-map-zone" data-zone="4" style="cursor:pointer">',
      '    <rect x="605" y="70" width="112" height="232" rx="12" fill="color-mix(in srgb, var(--warning,#c7822b) 11%, transparent)" stroke="var(--warning,#c7822b)" stroke-width="' + (activeZone === 4 ? '2.5' : '1.2') + '" />',
      '    <text x="615" y="92" font-size="11" font-weight="700" fill="var(--text,var(--foreground,#24332b))">4. Camión</text>',
      '    <text x="615" y="106" font-size="11" font-weight="700" fill="var(--text,var(--foreground,#24332b))">Camilla</text>',
      '    <text x="615" y="132" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">Carga directa</text>',
      '    <text x="615" y="148" font-size="9.5" fill="var(--text-muted,var(--muted-foreground,#5e7267))">hacia el campo</text>',
      '    <text x="615" y="286" font-size="9.5" font-weight="700" fill="var(--warning,#c7822b)">Salida Gral. Paz →</text>',
      '  </g>',
      '</svg>'
    ].join('\n');
  }

  function render(containerEl, options) {
    if (!containerEl) return;
    var onNotify = options && options.onNotify ? options.onNotify : function () {};
    var viewMode = 'macro';
    var activeZone = 2;

    function paint() {
      var z = ZONES.find(function (item) { return item.id === activeZone; }) || ZONES[1];

      containerEl.innerHTML = [
        '<div class="page-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:16px;">',
        '  <div>',
        '    <h1 class="page-title" style="font-size:20px;font-weight:700;">Contacto en Buenos Aires y Plano de Ubicación Física</h1>',
        '    <p class="page-subtitle" style="font-size:13px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Sede técnica vinculada a UTNBA, taller central de ensamble modular (5×2 m) y canales de atención directa para productores.</p>',
        '  </div>',
        '</div>',

        '<!-- Caja pedagógica -->',
        '<div class="card" style="margin-bottom:16px;padding:14px 16px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);border-radius:14px;">',
        '  <div style="font-size:13px;font-weight:700;color:var(--primary,#2e7d5b);margin-bottom:4px;">¿Por qué centralizamos la fabricación en Buenos Aires? (Guía didáctica)</div>',
        '  <div style="font-size:12.5px;color:var(--text-muted,var(--muted-foreground,#5e7267));">',
        '    Para mantener un alquiler accesible (<strong>USD 650/mes</strong>), los vagones se ensamblan de forma estandarizada en nuestro taller de Buenos Aires, pasan pruebas completas de estanqueidad y electrónica antes de viajar, y salen listos en <strong>camión camilla</strong> para conectarse en el día a la luz y agua de tu campo.',
        '  </div>',
        '</div>',

        '<!-- Contacto + Plano -->',
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:16px;margin-bottom:16px;">',
        '  <div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:16px;">',
        '    <div style="font-size:14px;font-weight:700;margin-bottom:12px;">Datos de Contacto en Buenos Aires</div>',
        '    <div style="display:grid;gap:10px;font-size:13px;">',
        '      <div style="padding:10px 12px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);">',
        '        <div style="font-size:11px;font-weight:700;color:var(--primary,#2e7d5b);">SEDE TÉCNICA Y VINCULACIÓN UTNBA (CABA)</div>',
        '        <div><strong>Av. Mozart 2300</strong> — Villa Lugano (C1407), Ciudad Autónoma de Buenos Aires</div>',
        '      </div>',
        '      <div style="padding:10px 12px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);">',
        '        <div style="font-size:11px;font-weight:700;color:var(--primary,#2e7d5b);">TALLER LOGÍSTICO NORTE (DESPACHO A CAMPO)</div>',
        '        <div><strong>Colectora Panamericana Km 38,5</strong> — Polo Logístico Norte, Prov. de Buenos Aires</div>',
        '      </div>',
        '      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">',
        '        <div style="padding:10px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);">',
        '          <div style="font-size:11px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Teléfono Sede</div>',
        '          <strong class="mono">+54 11 4850-7200</strong>',
        '        </div>',
        '        <div style="padding:10px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);">',
        '          <div style="font-size:11px;color:var(--text-muted,var(--muted-foreground,#5e7267));">WhatsApp Campo</div>',
        '          <strong class="mono">+54 9 11 6420-8815</strong>',
        '        </div>',
        '      </div>',
        '      <div style="padding:10px 12px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));border:1px solid var(--border,#d9e4dc);">',
        '        <div style="font-size:11px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Correos Oficiales y Horario</div>',
        '        <div><strong>contacto@ecoforraje.com.ar</strong> · soporte.utnba@ecoforraje.com.ar</div>',
        '        <div style="font-size:12px;color:var(--text-muted,var(--muted-foreground,#5e7267));margin-top:2px;">Lunes a Viernes de 08:00 a 18:00 h · Guardia alertas críticas 365 días</div>',
        '      </div>',
        '    </div>',
        '  </div>',

        '  <div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:16px;">',
        '    <div style="font-size:14px;font-weight:700;margin-bottom:8px;">Coordinar Visita al Taller o Pedir Asesoramiento</div>',
        '    <p style="font-size:12px;color:var(--text-muted,var(--muted-foreground,#5e7267));margin-bottom:12px;">Podés venir a ver un vagón 5×2 m funcionando en vivo antes de alquilarlo.</p>',
        '    <form id="ecoContactForm" style="display:grid;gap:10px;font-size:12.5px;">',
        '      <input id="locName" required placeholder="Tu nombre o establecimiento (ej. Chacra Don José)" style="padding:8px 10px;border-radius:8px;border:1px solid var(--border,#d9e4dc);background:var(--surface-alt,var(--content,#edf3ee));color:var(--text,var(--foreground,#24332b));" />',
        '      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">',
        '        <input id="locPhone" required placeholder="Teléfono / WhatsApp" style="padding:8px 10px;border-radius:8px;border:1px solid var(--border,#d9e4dc);background:var(--surface-alt,var(--content,#edf3ee));color:var(--text,var(--foreground,#24332b));" />',
        '        <select id="locTopic" style="padding:8px 10px;border-radius:8px;border:1px solid var(--border,#d9e4dc);background:var(--surface-alt,var(--content,#edf3ee));color:var(--text,var(--foreground,#24332b));">',
        '          <option>Visitar taller en Buenos Aires</option>',
        '          <option>Cotizar alquiler de vagón 5×2 m</option>',
        '          <option>Consulta técnica / mantenimiento</option>',
        '        </select>',
        '      </div>',
        '      <textarea id="locMsg" rows="3" placeholder="Contanos cuántos animales tenés o en qué localidad está tu campo..." style="padding:8px 10px;border-radius:8px;border:1px solid var(--border,#d9e4dc);background:var(--surface-alt,var(--content,#edf3ee));color:var(--text,var(--foreground,#24332b));resize:vertical;"></textarea>',
        '      <button type="submit" style="padding:9px 14px;border-radius:8px;border:none;background:var(--primary,#2e7d5b);color:var(--primary-fg,var(--primary-foreground,#ffffff));font-weight:700;cursor:pointer;">Enviar Consulta a Sede Buenos Aires</button>',
        '      <div id="locFormFeedback" style="font-size:12px;color:var(--success,#2d8a5e);display:none;"></div>',
        '    </form>',
        '  </div>',
        '</div>',

        '<!-- Plano SVG Interactivo -->',
        '<div class="card" style="background:var(--surface,var(--card,#fcfdfc));border:1px solid var(--border,#d9e4dc);border-radius:14px;padding:16px;">',
        '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">',
        '    <div>',
        '      <div style="font-size:14px;font-weight:700;">Plano Esquemático de Ubicación Física en Buenos Aires</div>',
        '      <div style="font-size:12px;color:var(--text-muted,var(--muted-foreground,#5e7267));">Hacé clic en las zonas 1 a 4 del plano para ver qué etapa técnica ocurre en cada sector.</div>',
        '    </div>',
        '    <div style="display:inline-flex;gap:6px;">',
        '      <button type="button" id="btnViewMacro" style="padding:6px 10px;font-size:12px;border-radius:8px;border:1px solid var(--border,#d9e4dc);cursor:pointer;font-weight:600;background:' + (viewMode === 'macro' ? 'var(--primary,#2e7d5b)' : 'var(--surface-alt,var(--content,#edf3ee))') + ';color:' + (viewMode === 'macro' ? 'var(--primary-fg,var(--primary-foreground,#ffffff))' : 'var(--text,var(--foreground,#24332b))') + ';">Vista Macro: Accesos Bs. As.</button>',
        '      <button type="button" id="btnViewPlant" style="padding:6px 10px;font-size:12px;border-radius:8px;border:1px solid var(--border,#d9e4dc);cursor:pointer;font-weight:600;background:' + (viewMode === 'plant' ? 'var(--primary,#2e7d5b)' : 'var(--surface-alt,var(--content,#edf3ee))') + ';color:' + (viewMode === 'plant' ? 'var(--primary-fg,var(--primary-foreground,#ffffff))' : 'var(--text,var(--foreground,#24332b))') + ';">Vista Detalle: Planta 5×2 m</button>',
        '    </div>',
        '  </div>',
        (viewMode === 'macro' ? buildMacroSvg(activeZone) : buildPlantSvg(activeZone)),
        '  <div style="margin-top:12px;padding:12px 14px;border-radius:10px;background:var(--surface-alt,var(--content,#edf3ee));border-left:4px solid ' + z.color + ';font-size:12.5px;">',
        '    <strong>' + z.title + ':</strong> ' + z.desc,
        '  </div>',
        '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;margin-top:10px;">',
        ZONES.map(function (item) {
          var isSel = item.id === activeZone;
          return '<button type="button" class="eco-zone-btn" data-zone="' + item.id + '" style="text-align:left;padding:9px 10px;border-radius:10px;border:1px solid ' + (isSel ? item.color : 'var(--border,#d9e4dc)') + ';background:' + (isSel ? 'color-mix(in srgb,' + item.color + ' 10%, var(--surface,var(--card,#fcfdfc)))' : 'var(--surface-alt,var(--content,#edf3ee))') + ';color:var(--text,var(--foreground,#24332b));cursor:pointer;font-size:12px;">' +
            '<div style="font-weight:700;">' + item.title + '</div>' +
            '<div style="font-size:11px;color:var(--text-muted,var(--muted-foreground,#5e7267));">' + item.short + '</div>' +
          '</button>';
        }).join(''),
        '  </div>',
        '</div>'
      ].join('\n');

      containerEl.querySelector('#btnViewMacro').addEventListener('click', function () {
        viewMode = 'macro';
        paint();
      });
      containerEl.querySelector('#btnViewPlant').addEventListener('click', function () {
        viewMode = 'plant';
        paint();
      });
      containerEl.querySelectorAll('[data-zone]').forEach(function (el) {
        el.addEventListener('click', function () {
          activeZone = Number(el.getAttribute('data-zone'));
          paint();
        });
      });

      var form = containerEl.querySelector('#ecoContactForm');
      if (form) {
        var contactLimiter = global.EcoSecurity
          ? global.EcoSecurity.createRateLimiter({ key: 'contact_form', maxAttempts: 3, windowMs: 60000, lockoutMs: 30000 })
          : null;

        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var fb = containerEl.querySelector('#locFormFeedback');
          if (contactLimiter) {
            var rl = contactLimiter.consume();
            if (!rl.allowed) {
              fb.style.color = 'var(--danger, var(--error, #c75450))';
              fb.textContent = 'Límite de envíos alcanzado (OWASP API4). Esperá unos segundos antes de reenviar.';
              fb.style.display = 'block';
              return;
            }
          }

          var rawName = containerEl.querySelector('#locName').value.trim();
          var rawMsg = containerEl.querySelector('#locMsg').value.trim();
          var topic = containerEl.querySelector('#locTopic').value;
          var safeName = global.EcoSecurity ? global.EcoSecurity.sanitizeUserInput(rawName, 80) : { rawSafeText: rawName, flaggedInjection: false };
          var safeMsg = global.EcoSecurity ? global.EcoSecurity.sanitizeUserInput(rawMsg, 350) : { flaggedInjection: false };

          fb.style.color = (safeName.flaggedInjection || safeMsg.flaggedInjection)
            ? 'var(--warning, #c7822b)'
            : 'var(--success, #2d8a5e)';
          fb.textContent = (safeName.flaggedInjection || safeMsg.flaggedInjection)
            ? 'Consulta registrada con sanitización activa (OWASP LLM01): se bloquearon patrones sospechosos.'
            : 'Consulta registrada para ' + safeName.rawSafeText + ' (' + topic + '). El equipo de Buenos Aires responderá en menos de 24 h hábiles.';
          fb.style.display = 'block';
          onNotify('Consulta enviada a sede Buenos Aires (' + topic + ')');
          form.reset();
        });
      }
    }

    paint();
  }

  global.EcoLocation = { render: render };
})(window);
