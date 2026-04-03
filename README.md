# AVEX BI Dashboard — React + Claude AI

Dashboard ejecutivo para AVEX, construido con Vite + React + Tailwind + Claude AI.

---

## 🚀 Setup rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Correr en desarrollo
```bash
npm run dev
```
Abrí `http://localhost:5173` en el browser.

### 3. Build para producción
```bash
npm run build
```

---

## 📁 Estructura del proyecto

```
src/
├── config.js               ← URL del sheet, modelo Claude, riders internos
├── main.jsx                ← Entry point
├── App.jsx                 ← Componente raíz, estado global
├── index.css               ← Estilos globales + Tailwind
│
├── components/             ← Componentes reutilizables
│   ├── Icon.jsx            ← Sistema de íconos SVG
│   ├── MetricCard.jsx      ← Tarjeta de métrica
│   ├── TableSection.jsx    ← Tabla MTD/Proyección/Anterior
│   ├── BarChart.jsx        ← Gráfico de barras custom
│   ├── AIInsightCard.jsx   ← Card con insights de Claude
│   ├── ChatPanel.jsx       ← Chat con Claude sobre los datos
│   └── Modal.jsx           ← Modal genérico
│
├── tabs/                   ← Una carpeta por pestaña
│   ├── SummaryTab.jsx      ← Resumen del mes
│   ├── TrendsTab.jsx       ← Gráficos de tendencia + mix cobros
│   ├── BatteryTab.jsx      ← Análisis stock/baterías
│   └── RidersTab.jsx       ← Desempeño del equipo
│
├── hooks/
│   └── useSheetData.js     ← Carga del sheet + cálculo de estadísticas
│
└── utils/
    ├── parsers.js           ← Parseo de fechas, números, XLSX
    └── claude.js            ← API de Claude + contexto de datos
```

---

## ⚙️ Configuración

Todo lo que necesitás cambiar está en **`src/config.js`**:

```js
// URL de tu Google Sheet
export const SHEET_URL = 'https://docs.google.com/spreadsheets/d/...'

// Modelo de Claude
export const CLAUDE_MODEL = 'claude-sonnet-4-20250514'

// Riders internos (se muestran destacados en la pestaña Riders)
export const INTERNAL_RIDERS = ['ANDRES', 'ABRAHAM', 'SERGIO', 'MIGUEL']
```

---

## 🤖 Integración con Claude

El dashboard usa Claude de dos formas:

1. **AIInsightCard** — al cargar los datos, Claude analiza automáticamente el mes y genera 3-4 insights accionables.
2. **ChatPanel** — botón "Claude" en el header abre un chat donde podés hacer preguntas en lenguaje natural sobre los datos.

La API se llama desde el browser directamente a `api.anthropic.com`. No necesitás backend.

---

## 🛠️ Trabajar con Claude Code en VS Code

Con la extensión **Claude Code** instalada en VS Code podés:

- Abrir cualquier archivo y pedirle a Claude que lo modifique
- Agregar nuevas pestañas: "Creá un nuevo tab `ProvidersTab.jsx` con..."
- Conectar nuevas hojas del Sheet: "Agregá soporte para la hoja `Proveedores` en `useSheetData.js`"
- Cambiar visualizaciones: "Reemplazá el `BarChart` por un gráfico de líneas con Recharts"

---

## 📦 Dependencias principales

| Paquete    | Uso                              |
|------------|----------------------------------|
| react 18   | UI framework                     |
| vite       | Dev server + bundler             |
| tailwindcss| Estilos utility-first            |
| xlsx       | Parseo del archivo .xlsx         |
| recharts   | (disponible para agregar charts) |
