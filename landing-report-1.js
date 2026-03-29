/* ═══════════════════════════════════════════════════════
   LANDING PAGE INTELLIGENCE REPORT — JAVASCRIPT
   Mock Data + Chart.js + Animations
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ══════════════ PALETTE GLOBALE ══════════════ */
const COLORS = {
  primary: '#4169E1',
  primaryLight: 'rgba(65,105,225,0.12)',
  primaryAlpha: 'rgba(65,105,225,0.7)',
  secondary: '#800080',
  secondaryLight: 'rgba(128,0,128,0.12)',
  orange: '#f97316',
  green: '#22c55e',
  red: '#ef4444',
  muted: '#9ca3af',
  border: '#e5e7eb',
  grid: 'rgba(0,0,0,0.04)',
  palette: ['#4169E1','#800080','#f97316','#22c55e','#06b6d4','#f59e0b','#ec4899'],
};

/* ══════════════ MOCK DATA ══════════════ */
const mockData = {

  trafficData: {
    labels: ['Direct','Facebook','Instagram','TikTok','Google','Referral'],
    values: [3840, 2950, 2180, 1720, 1490, 667],
  },

  engagementData: {
    labels: ['S1','S2','S3','S4','S5','S6','S7','S8','S9','S10','S11','S12','S13','S14','S15','S16','S17','S18','S19','S20','S21','S22','S23','S24','S25','S26','S27','S28'],
    cta: [31,28,35,40,38,45,42,50,48,55,52,60,58,65,62,70,68,75,72,78,76,82,80,85,83,88,86,90],
    scroll: [60,58,65,68,66,70,68,72,70,74,72,76,74,78,76,80,78,82,80,84,82,86,84,88,86,90,88,92],
    images: [20,22,25,24,28,27,30,29,33,32,36,35,38,37,40,39,42,41,44,43,46,45,48,47,50,49,52,51],
    videos: [8,10,9,12,11,14,13,16,15,18,17,20,19,22,21,24,23,26,25,28,27,30,29,32,31,34,33,36],
  },

  scrollData: { labels: ['25%','50%','75%','100%'], values: [91,72,48,29] },

  sectionData: {
    sections: ['Hero','Images','Description','Prix','Avis','Formulaire'],
    temps: [48,32,56,72,38,24],
    scroll: [95,78,62,55,42,29],
    clicks: [12,8,22,45,6,31],
  },

  funnelData: [
    { label: 'Vue Page', value: 12847, pct: 100 },
    { label: 'Scroll 50%', value: 9250, pct: 72 },
    { label: 'Scroll 75%', value: 6166, pct: 48 },
    { label: 'Clic CTA', value: 3982, pct: 31 },
    { label: 'Formulaire Ouvert', value: 2312, pct: 18 },
  ],

  deviceData: {
    labels: ['Mobile','Desktop','Tablette'],
    values: [68, 25, 7],
    colors: ['#4169E1','#800080','#f97316'],
  },

  browserData: {
    labels: ['Chrome','Safari','Firefox','Edge'],
    values: [58, 24, 11, 7],
    colors: ['#4169E1','#800080','#22c55e','#f97316'],
  },

  geoData: [
    { flag: '🇩🇿', name: 'Algérie · Alger', visits: 5840, pct: 45 },
    { flag: '🇩🇿', name: 'Algérie · Oran', visits: 2054, pct: 16 },
    { flag: '🇩🇿', name: 'Algérie · Constantine', visits: 1413, pct: 11 },
    { flag: '🇫🇷', name: 'France · Paris', visits: 1027, pct: 8 },
    { flag: '🇩🇿', name: 'Algérie · Annaba', visits: 771, pct: 6 },
    { flag: '🇲🇦', name: 'Maroc · Casablanca', visits: 514, pct: 4 },
    { flag: '🇹🇳', name: 'Tunisie · Tunis', visits: 385, pct: 3 },
    { flag: '🌍', name: 'Autres', visits: 843, pct: 7 },
  ],

  timeData: {
    labels: ['01 Juin','03','05','07','09','11','13','15','17','19','21','23','25','27','28'],
    visiteurs: [380,420,395,460,510,485,530,570,545,610,590,640,620,680,660],
    sessions: [445,495,470,540,600,570,620,665,640,715,690,748,725,795,772],
  },

  hourlyData: {
    labels: ['00h','01h','02h','03h','04h','05h','06h','07h','08h','09h','10h','11h','12h','13h','14h','15h','16h','17h','18h','19h','20h','21h','22h','23h'],
    values: [40,22,14,8,6,12,45,110,180,240,280,310,290,270,285,300,320,380,420,460,510,480,350,180],
  },

  sessionData: {
    labels: ['0-30s','30s-1m','1-2m','2-4m','4-6m','6m+'],
    values: [820, 1540, 3200, 4650, 2890, 1100],
  },

  exitData: {
    sections: ['Hero','Images','Prix','Formulaire','Description','Avis'],
    values: [18, 12, 31, 24, 8, 7],
  },

  attentionData: {
    sections: ['Hero','Images','Description','Prix','Avis','Formulaire'],
    seconds: [48, 32, 56, 72, 38, 24],
  },

  topElements: [
    { name: 'Bouton Commander', type: 'CTA Principal', count: 3982, maxCount: 3982 },
    { name: 'Image Produit #1', type: 'Visuel', count: 2847, maxCount: 3982 },
    { name: 'Bouton WhatsApp', type: 'CTA Secondaire', count: 2154, maxCount: 3982 },
    { name: 'Section Prix', type: 'Information', count: 1923, maxCount: 3982 },
    { name: 'Galerie Images', type: 'Visuel', count: 1640, maxCount: 3982 },
    { name: 'Section Avis', type: 'Social Proof', count: 1280, maxCount: 3982 },
    { name: 'Formulaire Commande', type: 'Conversion', count: 980, maxCount: 3982 },
  ],

  eventData: [
    { event: 'Clic CTA', element: 'Bouton Commander', count: 3982, pct: 31, trend: '+8.2', up: true, type: 'click' },
    { event: 'Scroll 50%', element: 'Page Entière', count: 9250, pct: 72, trend: '+3.1', up: true, type: 'scroll' },
    { event: 'Scroll 75%', element: 'Page Entière', count: 6166, pct: 48, trend: '+1.8', up: true, type: 'scroll' },
    { event: 'Vue Image', element: 'Galerie Produit', count: 8420, pct: 65, trend: '+12.4', up: true, type: 'view' },
    { event: 'Lecture Vidéo', element: 'Vidéo Hero', count: 2180, pct: 17, trend: '-2.3', up: false, type: 'play' },
    { event: 'Clic WhatsApp', element: 'CTA Secondaire', count: 2154, pct: 16, trend: '+5.7', up: true, type: 'click' },
    { event: 'Survol Prix', element: 'Section Prix', count: 5840, pct: 45, trend: '+0.9', up: true, type: 'view' },
    { event: 'Zoom Image', element: 'Image Principale', count: 1230, pct: 9, trend: '-1.1', up: false, type: 'click' },
  ],
};

/* ══════════════ CHART.JS CONFIG GLOBALE ══════════════ */
Chart.defaults.font.family = "'DM Sans', system-ui, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = COLORS.muted;

function baseGridOpts() {
  return {
    color: COLORS.grid,
    drawBorder: false,
  };
}

function baseLegendOpts(display = false) {
  return { display };
}

/* ══════════════ 1. SPARKLINES ══════════════ */
function makeSparkline(id, data, color) {
  const ctx = document.getElementById(id);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor: color,
        borderWidth: 1.5,
        fill: true,
        backgroundColor: color.replace(')', ', 0.08)').replace('rgb', 'rgba'),
        tension: 0.4,
        pointRadius: 0,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: {
        x: { display: false },
        y: { display: false },
      },
      animation: { duration: 1200 },
    },
  });
}

function initSparklines() {
  const sparkData = {
    sparkVisiteurs: { data: [380,420,395,460,510,485,530,570,545,620,590,660], color: COLORS.primary },
    sparkSessions:  { data: [440,490,462,540,600,568,620,665,640,720,690,752], color: COLORS.secondary },
    sparkBounce:    { data: [42,40,38,36,37,35,36,34,35,33,35,34], color: COLORS.orange },
    sparkTemps:     { data: [120,135,128,145,152,148,160,155,165,158,165,154], color: COLORS.green },
    sparkScroll:    { data: [58,62,60,65,67,64,68,70,67,70,69,68], color: COLORS.primary },
    sparkEngagement:{ data: [68,70,72,74,73,76,75,77,76,78,77,78], color: COLORS.secondary },
  };
  for (const [id, cfg] of Object.entries(sparkData)) {
    makeSparkline(id, cfg.data, cfg.color);
  }
}

/* ══════════════ 2. TRAFFIC CHART (Bar) ══════════════ */
function initTrafficChart() {
  const ctx = document.getElementById('trafficChart');
  if (!ctx) return;
  const { labels, values } = mockData.trafficData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Visiteurs',
        data: values,
        backgroundColor: [
          COLORS.primary,
          '#5a7de8',
          COLORS.secondary,
          '#a664a6',
          COLORS.orange,
          COLORS.green,
        ],
        borderRadius: 8,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: {
          backgroundColor: '#1a1d2e',
          titleColor: '#fff',
          bodyColor: 'rgba(255,255,255,.7)',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: ctx => ` ${ctx.parsed.y.toLocaleString('fr-FR')} visiteurs`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: {
          grid: baseGridOpts(), border: { display: false },
          ticks: { callback: v => v >= 1000 ? (v/1000).toFixed(1)+'k' : v },
        },
      },
      animation: { duration: 1000, easing: 'easeOutQuart' },
    },
  });
}

/* ══════════════ 3. ENGAGEMENT CHART (Line) ══════════════ */
function initEngagementChart() {
  const ctx = document.getElementById('engagementChart');
  if (!ctx) return;
  const { labels, cta, scroll, images, videos } = mockData.engagementData;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Clic CTA', data: cta, borderColor: COLORS.primary, backgroundColor: 'rgba(65,105,225,0.08)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 },
        { label: 'Scroll', data: scroll, borderColor: COLORS.secondary, backgroundColor: 'rgba(128,0,128,0.05)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4 },
        { label: 'Images', data: images, borderColor: COLORS.orange, backgroundColor: 'transparent', tension: 0.4, borderWidth: 1.5, pointRadius: 0, pointHoverRadius: 4 },
        { label: 'Vidéos', data: videos, borderColor: COLORS.green, backgroundColor: 'transparent', tension: 0.4, borderWidth: 1.5, borderDash: [4,3], pointRadius: 0, pointHoverRadius: 4 },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, borderRadius: 3, usePointStyle: false, padding: 16, font: { size: 11, weight: '600' } } },
        tooltip: {
          backgroundColor: '#1a1d2e', titleColor: '#fff',
          bodyColor: 'rgba(255,255,255,.7)', padding: 12, cornerRadius: 8,
          mode: 'index', intersect: false,
        },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { maxTicksLimit: 7 } },
        y: { grid: baseGridOpts(), border: { display: false }, beginAtZero: true },
      },
      animation: { duration: 1200, easing: 'easeOutQuart' },
    },
  });
}

/* ══════════════ 4. SECTION PERFORMANCE (Horizontal Bar) ══════════════ */
function initSectionChart() {
  const ctx = document.getElementById('sectionChart');
  if (!ctx) return;
  const { sections, temps, clicks } = mockData.sectionData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sections,
      datasets: [
        { label: 'Temps (s)', data: temps, backgroundColor: 'rgba(65,105,225,0.8)', borderRadius: 6, borderSkipped: false },
        { label: 'Clics (%)', data: clicks, backgroundColor: 'rgba(128,0,128,0.7)', borderRadius: 6, borderSkipped: false },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, font: { size: 11, weight: '600' }, padding: 12 } },
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff' },
      },
      scales: {
        x: { grid: baseGridOpts(), border: { display: false } },
        y: { grid: { display: false }, border: { display: false } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 5. DEVICE CHART (Doughnut) ══════════════ */
function initDeviceChart() {
  const ctx = document.getElementById('deviceChart');
  if (!ctx) return;
  const { labels, values, colors } = mockData.deviceData;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverOffset: 6,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff' },
      },
      animation: { duration: 1200, animateRotate: true },
    },
  });
  buildLegend('deviceLegend', labels, values, colors);
}

/* ══════════════ 6. BROWSER CHART (Doughnut) ══════════════ */
function initBrowserChart() {
  const ctx = document.getElementById('browserChart');
  if (!ctx) return;
  const { labels, values, colors } = mockData.browserData;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverOffset: 6,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff' },
      },
      animation: { duration: 1200, animateRotate: true },
    },
  });
  buildLegend('browserLegend', labels, values, colors);
}

function buildLegend(containerId, labels, values, colors) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const total = values.reduce((a, b) => a + b, 0);
  el.innerHTML = labels.map((label, i) => `
    <div class="legend-item">
      <div class="legend-dot" style="background:${colors[i]}"></div>
      <span class="legend-name">${label}</span>
      <span class="legend-val">${values[i]}%</span>
      <span class="legend-pct">${Math.round(values[i]/total*100)}%</span>
    </div>
  `).join('');
}

/* ══════════════ 7. GEO TABLE ══════════════ */
function initGeoTable() {
  const tbody = document.getElementById('geoTableBody');
  if (!tbody) return;
  const max = Math.max(...mockData.geoData.map(d => d.visits));
  tbody.innerHTML = mockData.geoData.map(d => `
    <tr>
      <td>
        <span class="geo-flag">${d.flag}</span>
        <span style="font-weight:600">${d.name}</span>
        <div class="geo-bar-mini"><div class="geo-bar-fill" style="width:${Math.round(d.visits/max*100)}%"></div></div>
      </td>
      <td style="font-family:var(--font-mono);font-weight:700">${d.visits.toLocaleString('fr-FR')}</td>
      <td style="font-family:var(--font-mono);color:var(--text-muted)">${d.pct}%</td>
      <td></td>
    </tr>
  `).join('');
}

/* ══════════════ 8. GEO CHART ══════════════ */
function initGeoChart() {
  const ctx = document.getElementById('geoChart');
  if (!ctx) return;
  const data = mockData.geoData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(d => d.name.split(' · ')[1] || d.name),
      datasets: [{
        data: data.map(d => d.visits),
        backgroundColor: COLORS.palette,
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', callbacks: { label: c => ` ${c.parsed.y.toLocaleString('fr-FR')} visiteurs` } },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { maxRotation: 35, font: { size: 11 } } },
        y: { grid: baseGridOpts(), border: { display: false }, ticks: { callback: v => v >= 1000 ? (v/1000).toFixed(1)+'k' : v } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 9. TIME CHART ══════════════ */
function initTimeChart() {
  const ctx = document.getElementById('timeChart');
  if (!ctx) return;
  const { labels, visiteurs, sessions } = mockData.timeData;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Visiteurs', data: visiteurs, borderColor: COLORS.primary, backgroundColor: 'rgba(65,105,225,0.08)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3, pointBackgroundColor: COLORS.primary, pointHoverRadius: 5 },
        { label: 'Sessions', data: sessions, borderColor: COLORS.secondary, backgroundColor: 'transparent', tension: 0.4, borderWidth: 2, borderDash: [5,4], pointRadius: 0, pointHoverRadius: 4 },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, font: { size: 11, weight: '600' }, padding: 12 } },
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', mode: 'index', intersect: false },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { maxTicksLimit: 8 } },
        y: { grid: baseGridOpts(), border: { display: false } },
      },
      animation: { duration: 1200 },
    },
  });
}

/* ══════════════ 10. HOURLY CHART ══════════════ */
function initHourlyChart() {
  const ctx = document.getElementById('hourlyChart');
  if (!ctx) return;
  const { labels, values } = mockData.hourlyData;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Visiteurs/heure',
        data: values,
        borderColor: COLORS.primary,
        backgroundColor: 'rgba(65,105,225,0.1)',
        fill: true,
        tension: 0.5,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointBackgroundColor: COLORS.primary,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: baseLegendOpts(false),
        tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', callbacks: { label: c => ` ${c.parsed.y} visiteurs` } },
      },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: baseGridOpts(), border: { display: false }, beginAtZero: true },
      },
      animation: { duration: 1200 },
    },
  });
}

/* ══════════════ 11. SESSION CHART ══════════════ */
function initSessionChart() {
  const ctx = document.getElementById('sessionChart');
  if (!ctx) return;
  const { labels, values } = mockData.sessionData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Sessions',
        data: values,
        backgroundColor: labels.map((_, i) => {
          const g = ['rgba(239,68,68,.7)','rgba(249,115,22,.7)','rgba(65,105,225,.7)','rgba(65,105,225,.9)','rgba(128,0,128,.7)','rgba(128,0,128,.5)'][i];
          return g;
        }),
        borderRadius: 8,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: baseLegendOpts(false), tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff' } },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: baseGridOpts(), border: { display: false } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 12. EXIT CHART (Horizontal Bar) ══════════════ */
function initExitChart() {
  const ctx = document.getElementById('exitChart');
  if (!ctx) return;
  const { sections, values } = mockData.exitData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sections,
      datasets: [{
        label: 'Sorties (%)',
        data: values,
        backgroundColor: [
          'rgba(239,68,68,.75)',
          'rgba(249,115,22,.75)',
          'rgba(128,0,128,.75)',
          'rgba(65,105,225,.75)',
          'rgba(34,197,94,.75)',
          'rgba(6,182,212,.75)',
        ],
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: baseLegendOpts(false), tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', callbacks: { label: c => ` ${c.parsed.x}% de sorties` } } },
      scales: {
        x: { grid: baseGridOpts(), border: { display: false }, max: 40 },
        y: { grid: { display: false }, border: { display: false } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 13. ATTENTION CHART ══════════════ */
function initAttentionChart() {
  const ctx = document.getElementById('attentionChart');
  if (!ctx) return;
  const { sections, seconds } = mockData.attentionData;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sections,
      datasets: [{
        label: 'Secondes',
        data: seconds,
        backgroundColor: sections.map((_, i) => COLORS.palette[i % COLORS.palette.length]),
        borderRadius: 8,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: baseLegendOpts(false), tooltip: { backgroundColor: '#1a1d2e', padding: 10, cornerRadius: 8, bodyColor: 'rgba(255,255,255,.7)', titleColor: '#fff', callbacks: { label: c => ` ${c.parsed.y}s de temps d'attention` } } },
      scales: {
        x: { grid: { display: false }, border: { display: false } },
        y: { grid: baseGridOpts(), border: { display: false }, ticks: { callback: v => v + 's' } },
      },
      animation: { duration: 1000 },
    },
  });
}

/* ══════════════ 14. TOP ELEMENTS ══════════════ */
function initTopElements() {
  const container = document.getElementById('topElementsList');
  if (!container) return;
  container.innerHTML = mockData.topElements.map((el, i) => `
    <div class="top-el-item">
      <div class="top-el-rank ${i < 2 ? 'rank-' + (i+1) : ''}">${i + 1}</div>
      <div class="top-el-info">
        <div class="top-el-name">${el.name}</div>
        <div class="top-el-type">${el.type}</div>
      </div>
      <div class="top-el-bar-wrap">
        <div class="top-el-bar">
          <div class="top-el-bar-fill" style="width:${Math.round(el.count/el.maxCount*100)}%;background:${i < 2 ? (i === 0 ? COLORS.primary : COLORS.secondary) : '#9ca3af'}"></div>
        </div>
      </div>
      <span class="top-el-count">${el.count.toLocaleString('fr-FR')}</span>
    </div>
  `).join('');
}

/* ══════════════ 15. EVENTS TABLE ══════════════ */
function initEventsTable() {
  const tbody = document.getElementById('eventsTableBody');
  const totalEl = document.getElementById('totalEvents');
  if (!tbody) return;

  const typeMap = { click: 'ev--click', scroll: 'ev--scroll', view: 'ev--view', play: 'ev--play' };
  const typeLabel = { click: 'Clic', scroll: 'Scroll', view: 'Vue', play: 'Lecture' };

  const total = mockData.eventData.reduce((a, b) => a + b.count, 0);
  if (totalEl) totalEl.textContent = total.toLocaleString('fr-FR');

  tbody.innerHTML = mockData.eventData.map(ev => `
    <tr>
      <td>
        <span class="event-type-badge ${typeMap[ev.type] || ''}">
          ${typeLabel[ev.type] || ev.type} · ${ev.event}
        </span>
      </td>
      <td style="color:var(--text-muted)">${ev.element}</td>
      <td><span class="ev-count">${ev.count.toLocaleString('fr-FR')}</span></td>
      <td><span class="ev-pct">${ev.pct}%</span></td>
      <td>
        <span class="trend-mini ${ev.up ? 'up' : 'down'}">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            ${ev.up ? '<polyline points="18 15 12 9 6 15"/>' : '<polyline points="6 9 12 15 18 9"/>'}
          </svg>
          ${ev.trend}%
        </span>
      </td>
    </tr>
  `).join('');
}

/* ══════════════ 16. GAUGE CHARTS ══════════════ */
function makeGauge(canvasId, value, color) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  const pct = value / 100;
  const startAngle = Math.PI;
  const endAngle = startAngle + Math.PI * pct;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [value, 100 - value],
        backgroundColor: [color, '#f1f3f8'],
        borderWidth: 0,
        circumference: 180,
        rotation: -90,
      }],
    },
    options: {
      responsive: false,
      cutout: '72%',
      plugins: { legend: baseLegendOpts(false), tooltip: { enabled: false } },
      animation: { duration: 1400, easing: 'easeOutQuart' },
    },
  });
}

/* ══════════════ KPI COUNTER ANIMATION ══════════════ */
function animateCounters() {
  const cards = document.querySelectorAll('.kpi-value[data-target]');
  cards.forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * ease);
      el.textContent = suffix ? current + (suffix.startsWith('m') ? '' : '') + suffix : current.toLocaleString('fr-FR');
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = suffix ? target + suffix : Math.round(target).toLocaleString('fr-FR');
    }
    requestAnimationFrame(update);
  });
}

/* ══════════════ SCROLL BARS ANIMATION ══════════════ */
function animateScrollBars() {
  const fills = document.querySelectorAll('.scroll-fill[data-w]');
  fills.forEach(el => {
    setTimeout(() => {
      el.style.width = el.dataset.w + '%';
    }, 200);
  });
}

/* ══════════════ INTERSECTION OBSERVER (fade-in) ══════════════ */
function initFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ══════════════ INIT ALL ══════════════ */
function init() {
  // Système d'explication ⓘ
  initInfoSystem();

  // Fade-in observer
  initFadeIn();

  // KPI
  animateCounters();
  initSparklines();

  // Charts
  initTrafficChart();
  initEngagementChart();
  initSectionChart();
  initDeviceChart();
  initBrowserChart();
  initGeoTable();
  initGeoChart();
  initTimeChart();
  initHourlyChart();
  initSessionChart();
  initExitChart();
  initAttentionChart();
  initTopElements();
  initEventsTable();

  // Gauges
  makeGauge('engagementGauge', 78, COLORS.primary);
  makeGauge('qualityGauge', 84, COLORS.secondary);

  // Scroll bars
  animateScrollBars();

  // Funnel bars — reset then animate
  setTimeout(() => {
    document.querySelectorAll('.funnel-inner').forEach(el => {
      const w = el.parentElement.parentElement.style.getPropertyValue('--w');
      el.style.width = '0%';
      setTimeout(() => { el.style.width = w; }, 100);
    });
  }, 300);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ══════════════════════════════════════════════════════
   SYSTÈME D'EXPLICATION — MODAL ⓘ
   ══════════════════════════════════════════════════════ */

const INFO_DATA = {

  visiteurs: {
    title: 'Visiteurs Uniques',
    tag: 'KPI Principal',
    icon: 'blue',
    desc: `Le nombre de <strong>visiteurs uniques</strong> représente les personnes distinctes qui ont ouvert votre page de destination au cours de la période sélectionnée (28 jours). Chaque personne est comptée <em>une seule fois</em>, même si elle revient plusieurs fois.`,
    scale: [
      { color: '#22c55e', range: '> 10 000/mois', label: 'Excellent — trafic fort' },
      { color: '#f97316', range: '2 000 – 10 000', label: 'Moyen — à développer' },
      { color: '#ef4444', range: '< 2 000/mois', label: 'Faible — investissez en pub' },
    ],
    points: [
      { icon: 'blue', text: 'Plus ce chiffre augmente, plus votre publicité touche de nouvelles personnes.' },
      { icon: 'green', text: 'La flèche verte ↑ signifie que vous avez plus de visiteurs qu\'avant. C\'est positif !' },
      { icon: 'orange', text: 'Si ce chiffre baisse, vérifiez si vos campagnes Facebook/TikTok sont toujours actives.' },
    ],
    tip: '💡 Visiteurs ≠ Sessions. Un même visiteur peut ouvrir la page plusieurs fois dans la journée.',
  },

  sessions: {
    title: 'Sessions',
    tag: 'KPI Trafic',
    icon: 'purple',
    desc: `Une <strong>session</strong> est une visite complète sur votre page. Elle démarre quand quelqu'un ouvre la page et se termine après 30 minutes d'inactivité. Un même visiteur peut générer <em>plusieurs sessions</em> dans la journée (ex : il ouvre le matin, ferme, puis revient le soir).`,
    scale: [
      { color: '#22c55e', range: 'Sessions > Visiteurs', label: 'Normal — les gens reviennent' },
      { color: '#4169E1', range: 'Ratio 1.1 – 1.5', label: 'Idéal pour une landing page COD' },
      { color: '#ef4444', range: 'Ratio > 3', label: 'Peut indiquer un problème de tracking' },
    ],
    points: [
      { icon: 'blue', text: 'Sessions > Visiteurs est normal. Exemple : 15 203 sessions pour 12 847 visiteurs = ratio 1.18, ce qui est bon.' },
      { icon: 'purple', text: 'Un ratio très élevé peut signifier que les visiteurs hésitent et reviennent plusieurs fois avant de commander.' },
      { icon: 'green', text: 'Pour une landing page COD, un ratio entre 1.1 et 1.5 est idéal.' },
    ],
    tip: '💡 Si les sessions augmentent mais pas les commandes, votre page convainc peu. Retravaillez le prix ou les avis.',
  },

  bounce: {
    title: 'Taux de Rebond (Bounce Rate)',
    tag: 'KPI Qualité',
    icon: 'orange',
    desc: `Le <strong>taux de rebond</strong> est le pourcentage de personnes qui ont quitté votre page <em>sans aucune interaction</em> — sans défiler, sans cliquer, sans rien faire. Elles ont ouvert et fermé immédiatement. Un taux bas est meilleur.`,
    scale: [
      { color: '#22c55e', range: '< 30%', label: 'Excellent — la page accroche bien' },
      { color: '#4169E1', range: '30% – 50%', label: 'Bon pour une landing page produit' },
      { color: '#f97316', range: '50% – 70%', label: 'Moyen — à améliorer' },
      { color: '#ef4444', range: '> 70%', label: 'Mauvais — la page ne retient pas' },
    ],
    points: [
      { icon: 'green', text: 'Votre Bounce Rate actuel est 34% — c\'est excellent ! Cela signifie que 66% des visiteurs interagissent avec la page.' },
      { icon: 'orange', text: 'La flèche rouge ↓ -5.2% est positive ici : le rebond baisse, donc la page s\'améliore.' },
      { icon: 'blue', text: 'Causes fréquentes d\'un rebond élevé : page lente, image produit non attrayante, prix choquant ou titre peu clair.' },
    ],
    tip: '⚠️ Pour le Bounce Rate, une baisse (↓) est une bonne nouvelle, pas une mauvaise !',
  },

  temps: {
    title: 'Temps Moyen sur Page',
    tag: 'KPI Engagement',
    icon: 'green',
    desc: `Le <strong>temps moyen</strong> est la durée moyenne qu'un visiteur passe sur votre page avant de la quitter. Plus il est long, plus la page intéresse. Pour une landing page COD, les visiteurs lisent les détails, regardent les photos et vérifient le prix.`,
    scale: [
      { color: '#22c55e', range: '> 3 minutes', label: 'Excellent — fort intérêt produit' },
      { color: '#4169E1', range: '1m 30s – 3 min', label: 'Bon pour une landing page' },
      { color: '#f97316', range: '45s – 1m 30s', label: 'Moyen — simplifiez le contenu' },
      { color: '#ef4444', range: '< 45 secondes', label: 'Faible — la page n\'engage pas' },
    ],
    points: [
      { icon: 'green', text: 'Votre temps moyen est 2m 34s — c\'est bon ! Les visiteurs lisent vraiment votre page.' },
      { icon: 'blue', text: 'Un temps long combiné à un faible Bounce Rate = la page est engageante et claire.' },
      { icon: 'orange', text: 'Si le temps est très court, vérifiez si la page se charge bien sur mobile (68% de votre trafic).' },
    ],
    tip: '💡 Les vidéos produits augmentent le temps moyen de 40% en moyenne.',
  },

  scroll_moyen: {
    title: 'Scroll Moyen',
    tag: 'KPI Comportement',
    icon: 'blue',
    desc: `Le <strong>scroll moyen</strong> indique jusqu'où les visiteurs font défiler votre page, en pourcentage. 68% signifie qu'en moyenne, les visiteurs voient les 2/3 de votre page. C'est un indicateur crucial : si les visiteurs ne scrollent pas assez, ils ne voient pas votre formulaire de commande.`,
    scale: [
      { color: '#22c55e', range: '> 70%', label: 'Excellent — tout le contenu est vu' },
      { color: '#4169E1', range: '50% – 70%', label: 'Bon — formulaire probablement vu' },
      { color: '#f97316', range: '30% – 50%', label: 'Moyen — déplacez le CTA vers le haut' },
      { color: '#ef4444', range: '< 30%', label: 'Faible — page trop longue ou lente' },
    ],
    points: [
      { icon: 'blue', text: '68% est un bon résultat. Cela signifie que la majorité des visiteurs voient votre section prix et formulaire.' },
      { icon: 'purple', text: 'Placez toujours votre bouton de commande dans les zones les plus scrollées (avant 75%).' },
      { icon: 'orange', text: 'Si le scroll est faible, mettez un bouton CTA "sticky" qui reste visible en permanence.' },
    ],
    tip: '💡 Sur mobile (68% de vos visiteurs), les gens scrollent avec le pouce — rendez la page fluide et légère.',
  },

  engagement_kpi: {
    title: 'Score d\'Engagement',
    tag: 'KPI Global',
    icon: 'purple',
    desc: `L'<strong>engagement</strong> est un score composite (0–100) calculé en combinant plusieurs signaux : les clics sur les boutons, le scroll, le temps passé, et les interactions avec les images. Il résume en un seul chiffre si votre page "captive" les visiteurs.`,
    scale: [
      { color: '#22c55e', range: '75 – 100', label: 'Excellent — page très performante' },
      { color: '#4169E1', range: '55 – 74', label: 'Bon — amélioration possible' },
      { color: '#f97316', range: '35 – 54', label: 'Moyen — revoir le design' },
      { color: '#ef4444', range: '0 – 34', label: 'Faible — refonte nécessaire' },
    ],
    points: [
      { icon: 'purple', text: 'Votre score 78/100 est excellent ! La page engage bien les visiteurs algériens.' },
      { icon: 'blue', text: 'Un score élevé est corrélé avec un meilleur taux de conversion (plus de commandes).' },
      { icon: 'green', text: 'Pour augmenter ce score : ajoutez des avis clients réels, des photos de qualité et un compte à rebours promotionnel.' },
    ],
    tip: '💡 Un score d\'engagement > 70 avec un bon scroll moyen = votre page est prête pour scaler les publicités.',
  },

  trafic: {
    title: 'Sources de Trafic',
    tag: 'Analyse Trafic',
    icon: 'blue',
    desc: `Ce graphique montre d'où viennent vos visiteurs. Chaque barre représente une source : les réseaux sociaux (Facebook, Instagram, TikTok), le trafic direct (personnes qui tapent votre lien), Google, ou d'autres sites (referral). Cela vous aide à savoir quelle plateforme publicitaire fonctionne le mieux.`,
    points: [
      { icon: 'blue', text: 'Direct (3 840) = personnes qui connaissent déjà votre lien ou viennent via WhatsApp.' },
      { icon: 'purple', text: 'Facebook (2 950) = votre principale source payante. Continuez à investir ici.' },
      { icon: 'orange', text: 'TikTok (1 720) = en forte croissance en Algérie. Créez du contenu vidéo court.' },
      { icon: 'green', text: 'La source avec le meilleur ratio commandes/visiteurs est la plus rentable — à identifier avec le backend.' },
    ],
    tip: '💡 En Algérie, Facebook reste dominant pour les 25-45 ans. TikTok touche les 18-30 ans.',
  },

  engagement_chart: {
    title: 'Engagement Analytics',
    tag: 'Analyse Comportement',
    icon: 'purple',
    desc: `Ce graphique en courbes montre l'évolution des 4 types d'interactions sur 28 jours. Chaque ligne représente un comportement différent : les clics sur les boutons CTA, le scroll, les interactions avec les images, et les lectures de vidéos.`,
    points: [
      { icon: 'blue', text: 'La ligne "Clic CTA" (bleue) est la plus importante : elle mesure les personnes qui ont cliqué sur "Commander".' },
      { icon: 'purple', text: 'La ligne "Scroll" (violette) est normalement la plus haute — la plupart des visiteurs scrollent.' },
      { icon: 'orange', text: 'Si les lignes montent globalement → vos publicités attirent de plus en plus de visiteurs qualifiés.' },
      { icon: 'green', text: 'Un écart important entre "Scroll" et "Clic CTA" signifie que les visiteurs voient le produit mais n\'achètent pas — problème de prix ou de confiance.' },
    ],
    tip: '💡 Comparez les pics de courbes avec vos dates de publication de publicités pour mesurer leur impact.',
  },

  scroll_depth: {
    title: 'Profondeur de Défilement',
    tag: 'Analyse Scroll',
    icon: 'blue',
    desc: `Le Scroll Depth mesure combien de votre page est vue par les visiteurs. Chaque barre montre le pourcentage de visiteurs ayant atteint ce point. <strong>91% atteignent 25%</strong> de la page, mais seulement <strong>29% atteignent la fin</strong>. Cette perte progressive est normale.`,
    scale: [
      { color: '#22c55e', range: '25% — 91%', label: 'Quasi-tous les visiteurs (normal)' },
      { color: '#4169E1', range: '50% — 72%', label: 'Bon — section prix visible' },
      { color: '#f97316', range: '75% — 48%', label: 'Acceptable — formulaire probablement vu' },
      { color: '#800080', range: '100% — 29%', label: 'Normal — peu finissent une longue page' },
    ],
    points: [
      { icon: 'blue', text: '91% → 72% : seulement 19% de perte entre 25% et 50% — votre page retient bien l\'attention au début.' },
      { icon: 'orange', text: '72% → 48% : une perte de 24% à mi-page. Vérifiez si votre section prix est attrayante.' },
      { icon: 'purple', text: 'Si votre formulaire est tout en bas et que seuls 29% atteignent le bas → déplacez le formulaire plus haut.' },
    ],
    tip: '💡 Placez votre premier bouton "Commander" entre 25% et 50% de la page pour maximiser les clics.',
  },

  section_perf: {
    title: 'Performance par Section',
    tag: 'Analyse Sections',
    icon: 'blue',
    desc: `Ce graphique compare chaque section de votre page sur deux dimensions : le <strong>temps passé</strong> (combien de secondes les visiteurs regardent cette section) et les <strong>clics</strong> (combien d'interactions elle génère). C'est un radiographie de votre page.`,
    points: [
      { icon: 'blue', text: 'Section "Prix" (72s) : la plus regardée. Normal — les Algériens vérifient le prix attentivement avant de commander.' },
      { icon: 'purple', text: 'Section "Description" (56s) : bonne durée. Les visiteurs lisent le descriptif produit.' },
      { icon: 'green', text: 'Section "Formulaire" (31% clics) : c\'est là que les commandes se finalisent — optimisez sa clarté.' },
      { icon: 'orange', text: 'Section "Avis" (38s) : les témoignages clients jouent un rôle important en COD car il n\'y a pas de paiement anticipé.' },
    ],
    tip: '💡 La section avec le plus de temps mais peu de clics = les gens lisent mais hésitent. Ajoutez une preuve sociale (ex : "214 clients satisfaits").',
  },

  funnel: {
    title: 'Entonnoir de Conversion',
    tag: 'Analyse Conversion',
    icon: 'purple',
    desc: `L'entonnoir montre le parcours de vos visiteurs de l'entrée jusqu'à la commande. À chaque étape, des visiteurs "sortent" — c'est normal. L'objectif est de perdre le moins possible entre chaque étape, surtout entre "Clic CTA" et "Formulaire Ouvert".`,
    scale: [
      { color: '#4169E1', range: '100% Vue Page', label: 'Tous les visiteurs' },
      { color: '#5a7de8', range: '72% Scroll 50%', label: 'Bon — page engageante' },
      { color: '#800080', range: '48% Scroll 75%', label: 'Acceptable' },
      { color: '#9b30a0', range: '31% Clic CTA', label: 'Excellent taux de clic !' },
      { color: '#b55eb8', range: '18% Formulaire', label: 'À améliorer si possible' },
    ],
    points: [
      { icon: 'green', text: '31% de taux de clic CTA est très bon ! En COD algérien, 20-35% est la moyenne.' },
      { icon: 'orange', text: 'Entre "Clic CTA" (31%) et "Formulaire ouvert" (18%) : 13% de perte. Simplifiez le formulaire.' },
      { icon: 'blue', text: 'Si le formulaire exige trop de champs (nom, adresse, téléphone, wilaya...), les gens abandonnent.' },
      { icon: 'purple', text: 'Recommandation : ne demandez que le nom, téléphone et wilaya. L\'opérateur complète le reste.' },
    ],
    tip: '💡 Réduire le formulaire de 6 à 3 champs peut augmenter les commandes finalisées de 25-40%.',
  },

  devices: {
    title: 'Répartition par Appareil',
    tag: 'Analyse Device',
    icon: 'blue',
    desc: `Ce graphique montre sur quel type d'appareil vos visiteurs ouvrent votre page. En Algérie, le mobile domine car la majorité des utilisateurs naviguent sur leur smartphone, notamment depuis Facebook et Instagram.`,
    points: [
      { icon: 'blue', text: 'Mobile 68% : la grande majorité vient du téléphone. Votre page DOIT être parfaite sur mobile.' },
      { icon: 'purple', text: 'Desktop 25% : probablement des revendeurs, grossistes, ou visiteurs curieux depuis un PC.' },
      { icon: 'orange', text: 'Tablette 7% : audience secondaire — ne pas négliger mais pas prioritaire.' },
      { icon: 'green', text: 'Astuce : testez votre page sur un smartphone Android (Samsung Galaxy) — c\'est le plus utilisé en Algérie.' },
    ],
    tip: '💡 Si 68% viennent du mobile, optimisez d\'abord le mobile : boutons larges, texte lisible, formulaire simple.',
  },

  browsers: {
    title: 'Navigateurs Utilisés',
    tag: 'Analyse Technique',
    icon: 'blue',
    desc: `Ce graphique montre quels navigateurs vos visiteurs utilisent pour accéder à votre page. Utile pour s'assurer que votre page s'affiche correctement sur tous les navigateurs, notamment Safari qui a des comportements différents de Chrome.`,
    points: [
      { icon: 'blue', text: 'Chrome 58% : navigateur dominant. Votre page doit être testée en priorité sur Chrome mobile.' },
      { icon: 'purple', text: 'Safari 24% : utilisé sur iPhone (iOS). Vérifiez que les formulaires et animations fonctionnent bien.' },
      { icon: 'green', text: 'Firefox 11% : utilisateurs techniques. Peu de problèmes en général.' },
      { icon: 'orange', text: 'Edge 7% : utilisateurs Windows récents. Comportement similaire à Chrome.' },
    ],
    tip: '💡 Si votre taux de conversion est bas sur Safari, c\'est souvent un problème de CSS ou de cookies tiers (ITP d\'Apple).',
  },

  new_ret: {
    title: 'Nouveaux vs Visiteurs Récurrents',
    tag: 'Analyse Fidélisation',
    icon: 'purple',
    desc: `Cette analyse distingue les <strong>nouveaux visiteurs</strong> (qui découvrent votre page pour la première fois) des <strong>visiteurs récurrents</strong> (qui sont déjà venus et reviennent). En landing page COD, la plupart des visiteurs sont nouveaux — ils viennent via une pub.`,
    points: [
      { icon: 'blue', text: '75% de nouveaux visiteurs : normal pour une landing page COD. La pub attire toujours de nouvelles personnes.' },
      { icon: 'purple', text: '25% de visiteurs récurrents : ces personnes hésitent ou comparent. C\'est une opportunité de remarketing.' },
      { icon: 'orange', text: 'Astuce : ciblez les "récurrents" avec une pub de rappel + une offre limitée dans le temps.' },
      { icon: 'green', text: 'Un taux récurrent > 30% peut indiquer que les visiteurs font confiance à votre marque et reviennent volontairement.' },
    ],
    tip: '💡 Les visiteurs récurrents ont un taux de conversion 2-3x plus élevé que les nouveaux. Ciblez-les avec du remarketing Facebook.',
  },

  geo: {
    title: 'Analyse Géographique',
    tag: 'Analyse Géo',
    icon: 'blue',
    desc: `Ce tableau et graphique montrent d'où viennent vos visiteurs géographiquement. Pour une boutique COD algérienne, c'est crucial : cela vous aide à concentrer vos publicités sur les villes avec le plus grand potentiel et à planifier la logistique livraison.`,
    points: [
      { icon: 'blue', text: 'Alger (45%) : logique — capitale et plus grande ville. Ciblez en priorité les publicités ici.' },
      { icon: 'purple', text: 'Oran (16%) + Constantine (11%) : deuxième et troisième marchés. Assurez-vous d\'avoir des partenaires livraison dans ces wilayas.' },
      { icon: 'green', text: 'France (8%) : diaspora algérienne. Envisagez une option livraison internationale ou des cadeaux à envoyer en Algérie.' },
      { icon: 'orange', text: 'Wilayas avec peu de trafic mais bonnes commandes = zones sous-exploitées à cibler avec des pubs locales.' },
    ],
    tip: '💡 Croisez les données géo avec les commandes confirmées pour trouver vos wilayas les plus rentables.',
  },

  time_perf: {
    title: 'Performance Temporelle',
    tag: 'Analyse Temps',
    icon: 'blue',
    desc: `Ce graphique montre l'évolution du nombre de visiteurs et de sessions sur 4 semaines. Il permet d'identifier les tendances (hausse ou baisse), les pics de trafic (liés aux publicités) et les creux (weekends, jours fériés, panne de pub).`,
    points: [
      { icon: 'blue', text: 'Une courbe montante = vos publicités gagnent en portée. Continuez à augmenter le budget progressivement.' },
      { icon: 'purple', text: 'Un pic brutal suivi d\'une chute = une pub virale ou un boost ponctuel. Le trafic n\'est pas organique.' },
      { icon: 'orange', text: 'Les weekends (vendredi-samedi en Algérie) génèrent souvent plus de trafic sur les produits lifestyle.' },
      { icon: 'green', text: 'Ramadan, l\'Aïd et la rentrée scolaire = périodes clés. Préparez des offres spéciales à l\'avance.' },
    ],
    tip: '💡 Identifiez les jours où le trafic est bas et évitez de lancer de nouvelles publicités ces jours-là.',
  },

  hourly: {
    title: 'Analyse Horaire',
    tag: 'Analyse Timing',
    icon: 'blue',
    desc: `Ce graphique montre à quelles heures de la journée votre page reçoit le plus de visiteurs. C'est une information précieuse pour programmer vos publicités aux moments où votre audience est la plus active sur les réseaux sociaux.`,
    scale: [
      { color: '#22c55e', range: '19h – 22h', label: 'Pic principal (maison, soirée)' },
      { color: '#4169E1', range: '09h – 12h', label: 'Pic secondaire (matin)' },
      { color: '#f97316', range: '12h – 14h', label: 'Pause déjeuner — trafic mobile' },
      { color: '#ef4444', range: '00h – 06h', label: 'Très faible — évitez de publier' },
    ],
    points: [
      { icon: 'blue', text: 'Les pics du soir (19h-22h) correspondent à l\'heure où les Algériens sont chez eux et scrollent Facebook.' },
      { icon: 'green', text: 'Programmez vos publications Facebook et TikTok entre 19h et 21h pour maximiser la portée.' },
      { icon: 'purple', text: 'Si vous faites de la publicité payante, activez les "plages horaires" dans Facebook Ads Manager.' },
    ],
    tip: '💡 En Algérie, le pic de navigation mobile est entre 20h et 22h (après le dîner). C\'est votre meilleure fenêtre pub.',
  },

  sessions_analysis: {
    title: 'Analyse des Sessions',
    tag: 'Analyse Durée',
    icon: 'blue',
    desc: `Cette analyse décompose la durée des sessions en trois métriques : la plus courte (minimum), la plus longue (maximum) et la moyenne. Le graphique en barres montre combien de visiteurs passent chaque tranche de temps sur la page.`,
    points: [
      { icon: 'blue', text: 'Minimum 0m 12s : ce sont des rebonds rapides — personnes qui ouvrent et ferment immédiatement (pub mal ciblée).' },
      { icon: 'green', text: 'Moyenne 2m 34s : très bon résultat. Les visiteurs prennent le temps de lire votre page.' },
      { icon: 'purple', text: 'Maximum 8m 47s : certains visiteurs restent longtemps — ils comparent, lisent les avis, hésitent.' },
      { icon: 'orange', text: 'La plus grande tranche dans le graphique (1-2 min) = la plupart des visiteurs passent 1 à 2 minutes sur la page.' },
    ],
    tip: '💡 Si la tranche "0-30s" est la plus haute, votre pub cible mal. Affinez votre audience Facebook (âge, intérêts, wilaya).',
  },

  exit: {
    title: 'Analyse des Points de Sortie',
    tag: 'Analyse Sorties',
    icon: 'orange',
    desc: `Ce graphique montre quelles sections de votre page font fuir les visiteurs. La section avec le plus de sorties est celle où les gens abandonnent leur lecture et ferment la page. C'est l'information la plus actionnable pour améliorer votre taux de conversion.`,
    points: [
      { icon: 'orange', text: 'Section "Prix" (31%) : le prix est le facteur de sortie principal. Si votre prix est trop élevé ou peu clair, les gens partent.' },
      { icon: 'purple', text: 'Section "Formulaire" (24%) : trop de champs ou formulaire confus = abandon. Simplifiez !' },
      { icon: 'blue', text: 'Section "Hero" (18%) : certains partent dès l\'arrivée — prob. pub mal alignée avec la page.' },
      { icon: 'green', text: 'Sections "Description" et "Avis" (8% et 7%) : faibles sorties — ces sections retiennent bien l\'attention.' },
    ],
    tip: '💡 Corriger les 2 premières causes de sortie (Prix + Formulaire) peut augmenter vos commandes de 30-50%.',
  },

  load_time: {
    title: 'Temps de Chargement',
    tag: 'Performance Technique',
    icon: 'blue',
    desc: `Le temps de chargement est la durée nécessaire pour que votre page soit entièrement visible et utilisable. Chaque seconde de délai fait fuir les visiteurs, surtout sur connexion mobile en Algérie (3G/4G variable selon les wilayas).`,
    scale: [
      { color: '#22c55e', range: '< 2 secondes', label: 'Excellent — aucune perte de visiteurs' },
      { color: '#4169E1', range: '2 – 3 secondes', label: 'Acceptable — quelques départs' },
      { color: '#f97316', range: '3 – 5 secondes', label: 'Lent — 25% des visiteurs partent' },
      { color: '#ef4444', range: '> 5 secondes', label: 'Critique — compressez les images' },
    ],
    points: [
      { icon: 'green', text: '1.42s : excellent ! Votre page charge très rapidement même sur connexion mobile.' },
      { icon: 'blue', text: 'Les images sont souvent la principale cause de lenteur. Utilisez le format WebP et compressez à < 200KB.' },
      { icon: 'orange', text: 'Testez votre page sur une connexion 3G simulée (Chrome DevTools) pour voir l\'expérience réelle des visiteurs hors zones urbaines.' },
    ],
    tip: '💡 En Algérie, une connexion 4G moyenne télécharge 1MB/s. Une image de 2MB = 2 secondes de chargement.',
  },

  fid: {
    title: 'Première Interaction (FID)',
    tag: 'Performance Technique',
    icon: 'purple',
    desc: `Le <strong>FID (First Input Delay)</strong> mesure le délai entre le moment où un visiteur tente d'interagir avec votre page (taper, cliquer, scroller) et le moment où la page répond réellement. Un FID court = page réactive et fluide.`,
    scale: [
      { color: '#22c55e', range: '< 100ms', label: 'Excellent — page très réactive' },
      { color: '#4169E1', range: '100 – 300ms', label: 'Bon — légère latence imperceptible' },
      { color: '#f97316', range: '300ms – 1s', label: 'Moyen — l\'utilisateur perçoit un délai' },
      { color: '#ef4444', range: '> 1 seconde', label: 'Mauvais — page "gelée" au démarrage' },
    ],
    points: [
      { icon: 'green', text: '0.87s de FID : excellent ! La page répond immédiatement aux interactions des visiteurs.' },
      { icon: 'blue', text: 'Un FID lent est souvent causé par trop de JavaScript qui bloque le navigateur au chargement.' },
      { icon: 'orange', text: 'Pour YouzinElegancia : limitez les scripts tiers (chatbots, pixels multiples) qui ralentissent la réactivité.' },
    ],
    tip: '💡 Sur mobile avec une connexion lente, un FID > 300ms donne l\'impression que la page est "gelée". Optimisez le JS.',
  },

  page_size: {
    title: 'Taille de la Page',
    tag: 'Performance Technique',
    icon: 'orange',
    desc: `La taille de la page représente le poids total de tous les fichiers nécessaires pour l'afficher : images, vidéos, scripts, styles CSS. Plus la page est légère, plus elle charge vite sur toutes les connexions.`,
    scale: [
      { color: '#22c55e', range: '< 1 MB', label: 'Excellent — ultra-rapide' },
      { color: '#4169E1', range: '1 – 2 MB', label: 'Bon — acceptable sur 4G' },
      { color: '#f97316', range: '2 – 4 MB', label: 'Moyen — à optimiser (votre cas : 2.8MB)' },
      { color: '#ef4444', range: '> 4 MB', label: 'Critique — optimisation urgente' },
    ],
    points: [
      { icon: 'orange', text: '2.8MB : moyen. Votre page peut être lente sur connexions 3G ou zones rurales.' },
      { icon: 'blue', text: 'Solution principale : compressez les images avec TinyPNG.com ou convertissez en format WebP.' },
      { icon: 'purple', text: 'Si vous avez une vidéo embarquée, hébergez-la sur YouTube et intégrez-la — ne mettez pas le fichier vidéo directement.' },
    ],
    tip: '💡 Objectif cible : passer de 2.8MB à moins de 1.5MB en compressant les images produit.',
  },

  core_web: {
    title: 'Score Core Web Vitals',
    tag: 'Performance Google',
    icon: 'green',
    desc: `Les <strong>Core Web Vitals</strong> sont les critères de performance définis par Google pour évaluer l'expérience utilisateur d'une page. Ce score (0-100) combine la vitesse de chargement, la réactivité et la stabilité visuelle de votre page.`,
    scale: [
      { color: '#22c55e', range: '90 – 100', label: 'Excellent — Google récompense la page' },
      { color: '#4169E1', range: '70 – 89', label: 'Bon — expérience acceptable' },
      { color: '#f97316', range: '50 – 69', label: 'Moyen — à améliorer' },
      { color: '#ef4444', range: '< 50', label: 'Mauvais — pénalité SEO possible' },
    ],
    points: [
      { icon: 'green', text: '92/100 : excellent ! Votre page est techniquement très solide selon les standards Google.' },
      { icon: 'blue', text: 'Un score élevé améliore aussi le référencement SEO si vous avez un trafic organique.' },
      { icon: 'purple', text: 'Pour une landing page COD, ce score influence directement la qualité des publicités Facebook (Quality Score).' },
    ],
    tip: '💡 Un score Core Web > 90 peut réduire votre coût par clic Facebook de 10-15% (meilleure "Qualité d\'annonce").',
  },

  attention: {
    title: 'Analyse d\'Attention',
    tag: 'Analyse Comportement',
    icon: 'blue',
    desc: `Ce graphique mesure combien de secondes (en moyenne) les visiteurs passent à regarder chaque section de votre page. C'est différent du temps total de session : ici on mesure le temps d'attention visuelle sur chaque bloc spécifique.`,
    points: [
      { icon: 'blue', text: 'Section "Prix" (72s) : c\'est le bloc le plus regardé. Les visiteurs algériens vérifient attentivement le prix avant de commander.' },
      { icon: 'purple', text: 'Section "Description" (56s) : les visiteurs lisent les détails du produit — signe d\'intérêt réel.' },
      { icon: 'orange', text: 'Section "Formulaire" (24s) : peu de temps — soit ils remplissent vite, soit ils abandonnent. Analysez avec le Funnel.' },
      { icon: 'green', text: 'Astuce : placez votre argument le plus fort (ex : "Livraison gratuite partout en Algérie") dans la section la plus regardée.' },
    ],
    tip: '💡 La section la plus regardée ≠ la plus cliquée. Ajoutez un CTA dans la section "Prix" pour convertir cet intérêt en commande.',
  },

  top_elements: {
    title: 'Éléments les Plus Populaires',
    tag: 'Analyse Interactions',
    icon: 'blue',
    desc: `Ce classement montre les éléments de votre page qui génèrent le plus d'interactions (clics, survols, vues). C'est un heatmap simplifié qui identifie ce qui attire le plus l'attention de vos visiteurs.`,
    points: [
      { icon: 'blue', text: '"Bouton Commander" #1 (3 982 interactions) : excellent ! Votre CTA principal fonctionne bien.' },
      { icon: 'purple', text: '"Image Produit #1" #2 (2 847) : les photos sont cruciales. Investissez dans des photos professionnelles du produit.' },
      { icon: 'green', text: '"Bouton WhatsApp" #3 (2 154) : beaucoup de visiteurs préfèrent commander via WhatsApp. Ne le supprimez pas !' },
      { icon: 'orange', text: 'Les éléments en bas du classement (faibles interactions) peuvent être supprimés pour alléger la page.' },
    ],
    tip: '💡 Si "Image Produit" est très cliquée = vos visiteurs veulent zoomer. Ajoutez une galerie avec zoom/swipe.',
  },

  events: {
    title: 'Suivi des Événements',
    tag: 'Analyse Events',
    icon: 'purple',
    desc: `Le tracking d'événements enregistre chaque interaction spécifique sur votre page. Contrairement aux métriques générales, ici on voit exactement quelle action a été réalisée, sur quel élément, combien de fois et par quel pourcentage de visiteurs.`,
    points: [
      { icon: 'blue', text: '"Clic CTA" 31% : nearly 1 visiteur sur 3 clique sur "Commander". C\'est un excellent taux pour une landing page COD.' },
      { icon: 'purple', text: '"Vue Image" 65% : la galerie photos est très consultée — la qualité visuelle est déterminante.' },
      { icon: 'orange', text: '"Lecture Vidéo" 17% : si vous avez une vidéo produit, seul 1 sur 6 la regarde. Placez-la plus haut.' },
      { icon: 'green', text: 'La colonne "Tendance" montre si chaque événement augmente ou baisse — idéal pour mesurer l\'impact des modifications.' },
    ],
    tip: '💡 Focalisez vos optimisations sur les events avec beaucoup de vues mais peu de clics = l\'intention est là mais quelque chose bloque.',
  },

  score_engagement: {
    title: 'Score d\'Engagement Global',
    tag: 'Score Composite',
    icon: 'blue',
    desc: `Le score d'engagement (0-100) est un indice synthétique calculé automatiquement à partir de 4 critères : le taux de clic sur les CTA, la profondeur de scroll, le nombre d'interactions sur la page, et le temps passé. Il résume la performance globale de votre page en un seul chiffre.`,
    scale: [
      { color: '#22c55e', range: '80 – 100', label: 'Excellent — page très performante' },
      { color: '#4169E1', range: '65 – 79', label: 'Bon — performances solides' },
      { color: '#f97316', range: '45 – 64', label: 'Moyen — optimisations nécessaires' },
      { color: '#ef4444', range: '0 – 44', label: 'Faible — refonte recommandée' },
    ],
    points: [
      { icon: 'green', text: '78/100 : très bon ! Votre page engage efficacement les visiteurs algériens.' },
      { icon: 'blue', text: 'Sous-score le plus bas : "Scroll depth" (68). Améliorez en raccourcissant la page ou en ajoutant des éléments visuels attractifs pour inciter au scroll.' },
      { icon: 'purple', text: 'Sous-score le plus haut : "Clics CTA" (82). Votre bouton commander est bien visible et incitatif.' },
    ],
    tip: '💡 Un score d\'engagement > 75 indique que vous pouvez augmenter votre budget pub avec confiance — la page convertira.',
  },

  score_qualite: {
    title: 'Score Qualité Page',
    tag: 'Score Qualité',
    icon: 'purple',
    desc: `Le score de qualité (0-100) évalue la santé globale de votre landing page selon 4 critères objectifs : le Bounce Rate (rétention), le scroll moyen (lecture), le temps de session (intérêt) et l'engagement (interactions). C'est une note globale pour savoir si votre page est "prête" à convertir.`,
    scale: [
      { color: '#22c55e', range: '80 – 100', label: 'Excellent — page prête à scaler' },
      { color: '#4169E1', range: '65 – 79', label: 'Bon — quelques ajustements' },
      { color: '#f97316', range: '50 – 64', label: 'Moyen — refonte partielle conseillée' },
      { color: '#ef4444', range: '0 – 49', label: 'Faible — refonte complète urgente' },
    ],
    points: [
      { icon: 'green', text: '84/100 : excellent ! Votre page est de haute qualité et prête pour des campagnes publicitaires à plus grande échelle.' },
      { icon: 'purple', text: 'Sous-score "Engagement" (78) : la plus faible composante. Focus sur les interactions (ajout de quiz, compte à rebours, avis cliquables).' },
      { icon: 'blue', text: 'Sous-score "Bounce Rate" (88) : excellent ! Très peu de visiteurs partent immédiatement — la page accroche.' },
    ],
    tip: '💡 Un score qualité > 80 + des publicités bien ciblées = recette idéale pour une campagne COD rentable en Algérie.',
  },
};

function openInfoModal(key) {
  const data = INFO_DATA[key];
  if (!data) return;

  const overlay = document.getElementById('infoOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalTag = document.getElementById('modalTag');
  const modalIconWrap = document.getElementById('modalIconWrap');
  const modalBody = document.getElementById('modalBody');
  const modalTip = document.getElementById('modalTip');

  // Title + tag
  modalTitle.textContent = data.title;
  modalTag.textContent = data.tag;

  // Icon color
  const iconColors = { blue: '#4169E1', purple: '#800080', green: '#16a34a', orange: '#f97316' };
  const iconBgs = { blue: '#eef1fd', purple: '#f5eaf5', green: '#f0fdf4', orange: '#fff7ed' };
  const ic = data.icon || 'blue';
  modalIconWrap.style.background = iconBgs[ic];
  modalIconWrap.style.color = iconColors[ic];

  // Body content
  let html = '';

  // Description
  if (data.desc) {
    html += `<div class="modal-section">
      <div class="modal-section-title">📖 Définition</div>
      <p class="modal-desc">${data.desc}</p>
    </div>`;
  }

  // Scale
  if (data.scale && data.scale.length) {
    html += `<div class="modal-section">
      <div class="modal-section-title">📊 Échelle de référence</div>
      <div class="modal-scale">
        ${data.scale.map(s => `
          <div class="scale-row">
            <div class="scale-dot" style="background:${s.color}"></div>
            <span class="scale-range">${s.range}</span>
            <span class="scale-label">${s.label}</span>
          </div>
        `).join('')}
      </div>
    </div>`;
  }

  // Points
  if (data.points && data.points.length) {
    const pointBgs = { blue: '#eef1fd', purple: '#f5eaf5', green: '#f0fdf4', orange: '#fff7ed' };
    const pointColors = { blue: '#4169E1', purple: '#800080', green: '#16a34a', orange: '#f97316' };
    const pointIcons = { blue: '→', purple: '◆', green: '✓', orange: '⚠' };

    html += `<div class="modal-section">
      <div class="modal-section-title">💡 Points clés</div>
      <div class="modal-points">
        ${data.points.map(p => `
          <div class="modal-point">
            <div class="point-icon" style="background:${pointBgs[p.icon]};color:${pointColors[p.icon]}">
              ${pointIcons[p.icon]}
            </div>
            <span>${p.text}</span>
          </div>
        `).join('')}
      </div>
    </div>`;
  }

  modalBody.innerHTML = html;

  // Tip
  modalTip.textContent = data.tip || '';

  // Show
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Focus trap
  setTimeout(() => document.getElementById('modalClose').focus(), 50);
}

function closeInfoModal() {
  const overlay = document.getElementById('infoOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function initInfoSystem() {
  // Overlay click
  document.getElementById('infoOverlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeInfoModal();
  });

  // Close buttons
  document.getElementById('modalClose').addEventListener('click', closeInfoModal);
  document.getElementById('modalBtnClose').addEventListener('click', closeInfoModal);

  // Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeInfoModal();
  });

  // All info buttons
  document.querySelectorAll('.info-btn[data-key]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openInfoModal(btn.dataset.key);
    });
  });
}

