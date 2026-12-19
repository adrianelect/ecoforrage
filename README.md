[README.md](https://github.com/user-attachments/files/36586231/README.md)
# ecoforrage
Trabajo practico sobre el diseño de un equipó hidroponico
# EcoForraje Móvil — Plataforma Web IoT y Gestión FVH (UTNBA)

> **Trabajo Final Integrador / Proyecto:** Diseño de un **equipo hidropónico** modular automatizado de **Forraje Verde Hidropónico (FVH 5 × 2 m)** y su plataforma web IoT de monitoreo, resiliencia operativa y gestión comercial.  
> **Autor del proyecto:** Adrian Vigne  
> **Organización destinataria:** UTNBA (Universidad Tecnológica Nacional — Facultad Regional Buenos Aires)

---

## Aplicación Web en Vivo (GitHub Pages)

- **Sitio publicado:** **[https://adrianelect.github.io/ecoforraje/](https://adrianelect.github.io/ecoforraje/)**
- **Repositorio oficial:** **[https://github.com/adrianelect/ecoforraje](https://github.com/adrianelect/ecoforraje)**

---

## Breve Presentación del Proyecto

**EcoForraje Móvil** resuelve la escasez de pastura por sequías, heladas o falta de superficie mediante un módulo isotérmico transportable de **5 × 2 × 2,40 m (`10 m²`)** ensamblado en Buenos Aires. Bajo un modelo de alquiler mensual (**`USD 650/mes`**, `USD 0` de inversión inicial), produce **`120 kg/día`** de forraje verde fresco los **365 días del año** con un **90% de ahorro de agua** por recirculación nebulizada.

La plataforma web integra telemetría simulada en el borde (**ESP32 + reloj RTC + búfer FIFO de 7 días + tanque auxiliar de 300 L + UPS 6–8 h**), el ciclo biológico FVH de **5 fases**, calculadoras agronómica y contractual (*IPC* vs. *Hedge Agrícola*), acceso seguro multi-rol, **10 clientes agropecuarios** en Buenos Aires, plano interactivo de la sede técnica (**Av. Mozart 2300, CABA / Panamericana Km 38,5**) y controles de seguridad **OWASP** junto con análisis de **IA Local (Ollama / SLMs)**.

---

## Instrucciones Rápidas para Abrir `index.html`

No requiere instalación de Node.js, compilación ni dependencias externas:

1. **Opción recomendada (en línea):** Ingresá directamente a **[https://adrianelect.github.io/ecoforraje/](https://adrianelect.github.io/ecoforraje/)**.
2. **Opción local rápida (`file://`):**
   - Descargá o cloná el repositorio:
     ```bash
     git clone https://github.com/adrianelect/ecoforraje.git
     ```
   - Abrí la carpeta descargada y hacé **doble clic sobre [`index.html`](./index.html)** para ejecutarla en tu navegador (Chrome, Edge o Firefox).
   - *(Opcional)* Si preferís servirla por HTTP local: ejecutá `python -m http.server 8080` dentro de la carpeta y abrí `http://localhost:8080`.
3. **Credenciales de acceso de demostración:**
   - **Rol Productor** (campo, cosecha y datos anonimizados): Usuario `productor` · Contraseña `campo2026`
   - **Rol Soporte Técnico / Empresa UTNBA** (flota completa, costos CAPEX/OPEX y alertas): Usuario `soporte` · Contraseña `utnba2026`

---

## Documentación y Entregables Principales

| Documento / Archivo | Acceso Directo | Descripción |
| :--- | :--- | :--- |
| **Informe Profesional Completo (PDF)** | [`INFORME_PROFESIONAL_ECOFORRAJE.pdf`](./INFORME_PROFESIONAL_ECOFORRAJE.pdf) | Informe técnico de 17 páginas con portada, arquitectura, stack, evidencias reales, UX/UI Nielsen, OWASP, Co-Work e IA Local. |
| **Seguridad OWASP e IA Local** | [`SECURITY_AND_LOCAL_AI.md`](./SECURITY_AND_LOCAL_AI.md) | Detalle de los 4 riesgos OWASP mitigados en código (`LLM01`, `API3`, privacidad GPS/PII, `API4`) y análisis de SLMs en Ollama (`Q4_K_M`). |
| **Aplicación Web Modular** | [`index.html`](./index.html) | Interfaz principal conectada a `styles.css`, `app.js`, `auth-module.js`, `clients-module.js`, `location-module.js` y `security-module.js`. |
| **Versión Autónoma Empaquetada** | [`ecoforraje-webapp.html`](./ecoforraje-webapp.html) | Archivo HTML único portátil para evaluación rápida sin depender de múltiples archivos. |
