const messages = {
  es: {
    skipLink: "Saltar al contenido",
    languageLabel: "Idioma",
    systemTheme: "Tema del sistema",
    eyebrow: "Gas natural · tarifa regulada",
    title: 'El precio de la TUR,<br /><span>claro y al día.</span>',
    description: "Consulta las tarifas TUR vigentes, sus fuentes oficiales y la evolución histórica de sus precios.",
    unitNoteLabel: "Precios publicados",
    unitNoteValue: "Antes de impuestos",
    unitNoteDetail: "No incluye el cálculo de una factura individual.",
    currentKicker: "EN VIGOR",
    currentTitle: "Precios actuales",
    currentAside: "TUR.1–3 · tramos de menor consumo",
    historyKicker: "2009 — ACTUALIDAD",
    historyTitle: "Cómo ha cambiado la TUR",
    historyAside: "TUR.1–11 · términos fijo y variable",
    chartFirstLabel: "ENERGÍA",
    chartSecondLabel: "CUOTA",
    variableTitle: "Término variable",
    fixedTitle: "Término fijo",
    fixedUnit: "€/mes",
    variableFootnote: "El término variable se expresa por kilovatio hora.",
    fixedFootnote: "El término fijo se expresa por cliente y mes.",
    chartInteractionHint: "Arrastra el minimapa para elegir fechas, mueve la selección para recorrer el histórico y usa el cursor para comparar las tarifas.",
    historyNote: "La serie mensual de la CNMC llega a septiembre de 2021 para TUR.1 y TUR.2; TUR.3 comienza en octubre de 2021 y TUR.4–11, en julio de 2024. Las líneas conectan los valores de cada revisión; la trayectoria entre puntos es orientativa.",
    selectedRangeLabel: "Periodo visible",
    fullRange: "Histórico completo",
    rangeStartLabel: "Inicio del periodo visible",
    rangeEndLabel: "Fin del periodo visible",
    rangeNavigatorLabel: "Selector del rango del gráfico",
    footerDescriptor: "Fuentes oficiales, precios regulados",
    attribution: "Serie histórica adaptada de datos de la CNMC, enero de 2009–septiembre de 2021",
    cnmcSourceLink: "datos de la CNMC",
    cnmcLicenseLink: "licencia CC BY-SA 4.0",
    boeAttribution: "Desde octubre de 2021: resoluciones del BOE; cada precio enlaza a su publicación oficial.",
    footerCredit: "Creado con IA · Mantenimiento asistido por agentes",
    footerDisclaimer: "Tarifas TUR · Importes antes de impuestos · No es una estimación de factura",
    legendLabel: "Mostrar u ocultar tarifas en los gráficos",
    fixedMetric: "Fijo",
    variableMetric: "Variable",
    effectiveFrom: "Vigente desde",
    officialSource: "Ver fuente oficial",
    moreTariffs: "Ver TUR.4–11 · consumos superiores a 50.000 kWh/año",
    changeVsPrevious: "vs. anterior",
    firstRevision: "Primera revisión",
    noData: "Sin dato",
    temporaryMeasure: "Cálculo sujeto a medidas extraordinarias vigentes para este periodo.",
    bandTUR1: "Hasta 5.000 kWh/año",
    bandTUR2: "Más de 5.000 y hasta 15.000 kWh/año",
    bandTUR3: "Más de 15.000 y hasta 50.000 kWh/año",
    bandTUR4: "Más de 50.000 y hasta 300.000 kWh/año",
    bandTUR5: "Más de 300.000 y hasta 1.500.000 kWh/año",
    bandTUR6: "Más de 1.500.000 y hasta 5.000.000 kWh/año",
    bandTUR7: "Más de 5.000.000 y hasta 15.000.000 kWh/año",
    bandTUR8: "Más de 15.000.000 y hasta 50.000.000 kWh/año",
    bandTUR9: "Más de 50.000.000 y hasta 150.000.000 kWh/año",
    bandTUR10: "Más de 150.000.000 y hasta 500.000.000 kWh/año",
    bandTUR11: "Más de 500.000.000 kWh/año",
    chartVariableDescription: "Evolución histórica del precio variable de las tarifas TUR. TUR.3 comienza en octubre de 2021 y TUR.4–11, en julio de 2024.",
    chartFixedDescription: "Evolución histórica del precio fijo de las tarifas TUR. TUR.3 comienza en octubre de 2021 y TUR.4–11, en julio de 2024.",
    chartNoSeries: "Activa una tarifa en la leyenda para mostrarla.",
    dataError: "No se han podido cargar los precios. Vuelve a intentarlo más tarde.",
    chartPointLabel: (tariff, date) => `${tariff}, ${date}`,
  },
  en: {
    skipLink: "Skip to content",
    languageLabel: "Language",
    systemTheme: "System theme",
    eyebrow: "Natural gas · regulated tariff",
    title: 'The TUR price,<br /><span>clear and up to date.</span>',
    description: "Explore current TUR tariffs, their official sources and historical price changes.",
    unitNoteLabel: "Published prices",
    unitNoteValue: "Before tax",
    unitNoteDetail: "Does not calculate an individual bill.",
    currentKicker: "IN EFFECT",
    currentTitle: "Current prices",
    currentAside: "TUR.1–3 · lower consumption bands",
    historyKicker: "2009 — TODAY",
    historyTitle: "How the TUR has changed",
    historyAside: "TUR.1–11 · fixed and variable charges",
    chartFirstLabel: "ENERGY",
    chartSecondLabel: "STANDING CHARGE",
    variableTitle: "Variable charge",
    fixedTitle: "Fixed charge",
    fixedUnit: "€/month",
    variableFootnote: "The variable charge is shown per kilowatt hour.",
    fixedFootnote: "The fixed charge is shown per customer and month.",
    chartInteractionHint: "Drag the minimap to choose dates, move the selection to pan through history, and hover over the chart to compare tariffs.",
    historyNote: "The CNMC monthly series covers TUR.1 and TUR.2 through September 2021; TUR.3 starts in October 2021 and TUR.4–11 in July 2024. Lines connect values at each revision; the path between points is illustrative.",
    selectedRangeLabel: "Visible period",
    fullRange: "Full history",
    rangeStartLabel: "Visible period start",
    rangeEndLabel: "Visible period end",
    rangeNavigatorLabel: "Chart range selector",
    footerDescriptor: "Official sources, regulated prices",
    attribution: "Adapted historical series based on CNMC data, January 2009–September 2021",
    cnmcSourceLink: "CNMC dataset",
    cnmcLicenseLink: "CC BY-SA 4.0 license",
    boeAttribution: "From October 2021: BOE resolutions; each price links to its official publication.",
    footerCredit: "Built with AI · Maintained with agent assistance",
    footerDisclaimer: "TUR tariffs · Prices before tax · Not an individual bill estimate",
    legendLabel: "Show or hide tariffs in the charts",
    fixedMetric: "Fixed",
    variableMetric: "Variable",
    effectiveFrom: "In effect from",
    officialSource: "View official source",
    moreTariffs: "Show TUR.4–11 · consumption over 50,000 kWh/year",
    changeVsPrevious: "vs. prev.",
    firstRevision: "First revision",
    noData: "No data",
    temporaryMeasure: "Calculation is subject to temporary measures in effect for this period.",
    bandTUR1: "Up to 5,000 kWh/year",
    bandTUR2: "More than 5,000 and up to 15,000 kWh/year",
    bandTUR3: "More than 15,000 and up to 50,000 kWh/year",
    bandTUR4: "More than 50,000 and up to 300,000 kWh/year",
    bandTUR5: "More than 300,000 and up to 1,500,000 kWh/year",
    bandTUR6: "More than 1,500,000 and up to 5,000,000 kWh/year",
    bandTUR7: "More than 5,000,000 and up to 15,000,000 kWh/year",
    bandTUR8: "More than 15,000,000 and up to 50,000,000 kWh/year",
    bandTUR9: "More than 50,000,000 and up to 150,000,000 kWh/year",
    bandTUR10: "More than 150,000,000 and up to 500,000,000 kWh/year",
    bandTUR11: "More than 500,000,000 kWh/year",
    chartVariableDescription: "Historical variable prices for TUR tariffs. TUR.3 starts in October 2021 and TUR.4–11 in July 2024.",
    chartFixedDescription: "Historical fixed prices for TUR tariffs. TUR.3 starts in October 2021 and TUR.4–11 in July 2024.",
    chartNoSeries: "Turn on a tariff in the legend to show it.",
    dataError: "Prices could not be loaded. Please try again later.",
    chartPointLabel: (tariff, date) => `${tariff}, ${date}`,
  },
};

const tariffOrder = Array.from({ length: 11 }, (_, index) => `TUR.${index + 1}`);
const primaryTariffs = tariffOrder.slice(0, 3);
const additionalTariffs = tariffOrder.slice(3);
const paletteKeys = Object.fromEntries(tariffOrder.map((tariff, index) => [tariff, `--series-${index + 1}`]));
const root = document.documentElement;
const numberFormatters = new Map();
let language = getInitialLanguage();
let dataset;
let visibleTariffs = new Set(primaryTariffs);
const chartRanges = new Map();
const rangeSliderMax = 1000;
const minimumRangeSpan = 8;

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem("tur-gas-language");
    if (saved === "es" || saved === "en") return saved;
  } catch {
    // Storage can be unavailable in private browsing; use the browser locale.
  }
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "es";
}

function currentMessages() {
  return messages[language];
}

function setLanguage(nextLanguage) {
  if (!(nextLanguage in messages)) return;
  language = nextLanguage;
  try {
    localStorage.setItem("tur-gas-language", language);
  } catch {
    // The language still changes for this visit when storage is unavailable.
  }
  applyLanguage();
  if (dataset) renderPage();
}

function applyLanguage() {
  const copy = currentMessages();
  root.lang = language;
  document.title = language === "es" ? "dmarcosl.github.io/tur · Precios oficiales TUR" : "dmarcosl.github.io/tur · Official TUR prices";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = copy[element.dataset.i18n];
    if (typeof value === "string") element.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = copy[element.dataset.i18nAria];
    if (typeof value === "string") element.setAttribute("aria-label", value);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    const selected = button.dataset.language === language;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function applySystemTheme() {
  const supportsColorScheme = typeof window.matchMedia === "function";
  root.dataset.theme = !supportsColorScheme || window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function locale() {
  return language === "es" ? "es-ES" : "en-GB";
}

function numberFormatter(minimumFractionDigits, maximumFractionDigits = minimumFractionDigits) {
  const key = `${language}:${minimumFractionDigits}:${maximumFractionDigits}`;
  if (!numberFormatters.has(key)) {
    numberFormatters.set(key, new Intl.NumberFormat(locale(), { minimumFractionDigits, maximumFractionDigits }));
  }
  return numberFormatters.get(key);
}

function formatVariable(valueCent) {
  const valueEur = Number(valueCent) / 100;
  return `${numberFormatter(5, 8).format(valueEur)} €/kWh`;
}

function formatFixed(value) {
  return language === "es"
    ? `${numberFormatter(2).format(Number(value))} €/mes`
    : `€${numberFormatter(2).format(Number(value))}/month`;
}

function periodTime(period, precision) {
  const parts = period.split("-").map(Number);
  const year = parts[0];
  const month = parts[1] - 1;
  const day = precision === "day" ? parts[2] : 1;
  return Date.UTC(year, month, day);
}

function formatPeriod(period, precision, includeDay = precision === "day") {
  const [year, month, day] = period.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day || 1));
  const options = includeDay
    ? { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
    : { month: "long", year: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat(locale(), options).format(date);
}

function getTariffLabel(tariff) {
  return currentMessages()[`band${tariff.replace(".", "")}`];
}

function observationsByTariff() {
  const grouped = new Map(tariffOrder.map((tariff) => [tariff, []]));
  for (const item of dataset.observations) grouped.get(item.tariff)?.push(item);
  for (const items of grouped.values()) {
    items.sort((a, b) => periodTime(a.period, a.precision) - periodTime(b.period, b.precision));
  }
  return grouped;
}

function percentageChange(current, previous) {
  const before = Number(previous);
  if (!Number.isFinite(before) || before === 0) return null;
  return ((Number(current) - before) / before) * 100;
}

function formatChange(change) {
  const copy = currentMessages();
  if (change === null || !Number.isFinite(change)) return { direction: "first", text: copy.firstRevision };
  const direction = change > 0 ? "up" : change < 0 ? "down" : "unchanged";
  const arrow = change > 0 ? "↑" : change < 0 ? "↓" : "→";
  return { direction, text: `${arrow} ${numberFormatter(2).format(Math.abs(change))} % ${copy.changeVsPrevious}` };
}

function renderCards() {
  const cards = document.getElementById("price-cards");
  const histories = observationsByTariff();
  const copy = currentMessages();
  cards.replaceChildren();

  for (const tariff of primaryTariffs) {
    const history = histories.get(tariff) || [];
    const item = history.at(-1);
    if (!item) continue;
    const previous = history.at(-2);
    const variableChange = formatChange(previous ? percentageChange(item.variableCentKwh, previous.variableCentKwh) : null);
    const fixedChange = formatChange(previous ? percentageChange(item.fixedEurMonth, previous.fixedEurMonth) : null);

    const card = document.createElement("article");
    card.className = "price-card";
    card.dataset.tariff = tariff;
    card.innerHTML = `
      <div class="card-topline">
        <div class="card-heading">
          <span class="tariff-index" aria-hidden="true">${tariff.replace("TUR.", "T")}</span>
          <h3>${tariff}</h3>
        </div>
        <div class="effective-date">${copy.effectiveFrom}<strong>${formatPeriod(item.period, item.precision, true)}</strong></div>
      </div>
      <p class="consumption-band">${getTariffLabel(tariff)}</p>
      <div class="metric-block">
        <div class="metric-content"><span class="metric-label">${copy.variableMetric}</span><strong class="metric-value">${formatVariable(item.variableCentKwh)}</strong><span class="metric-change" data-direction="${variableChange.direction}">${variableChange.text}</span></div>
      </div>
      <div class="metric-block">
        <div class="metric-content"><span class="metric-label">${copy.fixedMetric}</span><strong class="metric-value">${formatFixed(item.fixedEurMonth)}</strong><span class="metric-change" data-direction="${fixedChange.direction}">${fixedChange.text}</span></div>
      </div>
      <a class="card-source" href="${escapeAttribute(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">
        <span>${copy.officialSource}</span><span class="external-arrow" aria-hidden="true">↗</span>
      </a>
      ${item.noticeCode === "temporary-calculation" ? `<p class="card-note">${copy.temporaryMeasure}</p>` : ""}
    `;
    cards.append(card);
  }
  cards.setAttribute("aria-busy", "false");
  renderAdditionalTariffs(histories, copy);
}

function renderAdditionalTariffs(histories, copy) {
  const list = document.getElementById("other-tariff-list");
  list.replaceChildren();

  for (const tariff of additionalTariffs) {
    const history = histories.get(tariff) || [];
    const item = history.at(-1);
    if (!item) continue;

    const row = document.createElement("article");
    row.className = "other-tariff-row";
    row.innerHTML = `
      <div class="other-tariff-heading" style="--series-color: var(${paletteKeys[tariff]})">
        <strong>${tariff}</strong>
        <span>${getTariffLabel(tariff)}</span>
      </div>
      <div class="other-tariff-metric">
        <span>${copy.variableMetric}</span>
        <strong>${formatVariable(item.variableCentKwh)}</strong>
      </div>
      <div class="other-tariff-metric">
        <span>${copy.fixedMetric}</span>
        <strong>${formatFixed(item.fixedEurMonth)}</strong>
      </div>
      <div class="other-tariff-source">
        <span>${copy.effectiveFrom} ${formatPeriod(item.period, item.precision, true)}</span>
        <a href="${escapeAttribute(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${copy.officialSource}</a>
      </div>
      ${item.noticeCode === "temporary-calculation" ? `<p class="other-tariff-note">${copy.temporaryMeasure}</p>` : ""}
    `;
    list.append(row);
  }
}

function escapeAttribute(value) {
  return String(value).replace(/[&"<>']/g, (character) => ({
    "&": "&amp;",
    '"': "&quot;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
  })[character]);
}

function createSvgElement(name, attributes = {}, content = null) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  if (content !== null) element.textContent = content;
  return element;
}

function positionChartTooltip(clientX, clientY) {
  const tooltip = document.getElementById("chart-tooltip");
  if (!tooltip || tooltip.hidden) return;
  const bounds = tooltip.getBoundingClientRect();
  const margin = 8;
  const offset = 14;
  const left = Math.min(Math.max(margin, clientX + offset), window.innerWidth - bounds.width - margin);
  const top = Math.min(Math.max(margin, clientY + offset), window.innerHeight - bounds.height - margin);
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function showChartTooltip(chartId, date, rows, clientX, clientY) {
  const tooltip = document.getElementById("chart-tooltip");
  const pointKey = `${chartId}:${date}:${rows.map((row) => `${row.tariff}:${row.value}:${row.changeText}`).join("|")}`;
  if (tooltip.hidden || tooltip.dataset.pointKey !== pointKey) {
    const heading = document.createElement("span");
    heading.className = "chart-tooltip-heading";
    heading.textContent = date;
    const list = document.createElement("div");
    list.className = "chart-tooltip-list";
    for (const rowData of rows) {
      const row = document.createElement("div");
      row.className = "chart-tooltip-row";
      row.style.setProperty("--series-color", getComputedStyle(root).getPropertyValue(paletteKeys[rowData.tariff]).trim());
      const top = document.createElement("div");
      top.className = "chart-tooltip-row-top";
      const tariff = document.createElement("span");
      tariff.className = "chart-tooltip-tariff";
      tariff.textContent = rowData.tariff;
      const amount = document.createElement("strong");
      amount.className = "chart-tooltip-value";
      amount.textContent = rowData.value;
      top.append(tariff, amount);
      const change = document.createElement("span");
      change.className = "chart-tooltip-change";
      change.dataset.direction = rowData.changeDirection || "first";
      change.textContent = rowData.changeText;
      row.append(top, change);
      list.append(row);
    }
    tooltip.replaceChildren(heading, list);
    tooltip.dataset.pointKey = pointKey;
  }
  tooltip.hidden = false;
  positionChartTooltip(clientX, clientY);
}

function hideChartTooltip() {
  const tooltip = document.getElementById("chart-tooltip");
  if (tooltip) tooltip.hidden = true;
  if (activeChartCursor) activeChartCursor.setAttribute("visibility", "hidden");
}

let activeChartCursor = null;

function chartData(field, convert = (value) => Number(value)) {
  const series = new Map(tariffOrder.map((tariff) => [tariff, []]));
  for (const item of dataset.observations) {
    series.get(item.tariff)?.push({
      period: item.period,
      precision: item.precision,
      value: convert(item[field]),
    });
  }
  for (const points of series.values()) points.sort((a, b) => periodTime(a.period, a.precision) - periodTime(b.period, b.precision));
  return series;
}

function nearestPeriod(periods, targetTime) {
  let nearest = periods[0];
  let distance = Infinity;
  for (const period of periods) {
    const currentDistance = Math.abs(period.time - targetTime);
    if (currentDistance < distance) {
      nearest = period;
      distance = currentDistance;
    }
  }
  return nearest;
}

function pointAtOrBefore(points, targetTime) {
  let low = 0;
  let high = points.length - 1;
  let result = -1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const time = periodTime(points[middle].period, points[middle].precision);
    if (time <= targetTime) {
      result = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return result;
}

function previousDistinctValue(points, index) {
  const current = points[index];
  for (let previousIndex = index - 1; previousIndex >= 0; previousIndex -= 1) {
    if (points[previousIndex].value !== current.value) return points[previousIndex];
  }
  return null;
}

function updateChartHover({ svg, svgId, series, valueFormatter, xScale, yScale, plotBottom, periods, targetTime, clientX, clientY }) {
  const nearest = nearestPeriod(periods, targetTime);
  if (!nearest) return;
  const date = formatPeriod(nearest.period, nearest.precision, nearest.precision === "day");
  const rows = tariffOrder.filter((tariff) => visibleTariffs.has(tariff)).flatMap((tariff) => {
    const points = series.get(tariff) || [];
    const index = pointAtOrBefore(points, nearest.time);
    if (index < 0) return [];
    const point = points[index];
    const previous = previousDistinctValue(points, index);
    const changePercent = previous ? percentageChange(point.value, previous.value) : null;
    const change = formatChange(changePercent);
    return [{
      tariff,
      value: valueFormatter(point.value),
      changeText: change.text,
      changeDirection: change.direction,
    }];
  });
  const markerX = xScale(nearest.time);
  const cursor = svg.querySelector(".chart-crosshair");
  cursor.replaceChildren(createSvgElement("line", {
    class: "chart-crosshair-line",
    x1: markerX,
    x2: markerX,
    y1: 24,
    y2: plotBottom,
  }));
  for (const tariff of tariffOrder) {
    if (!visibleTariffs.has(tariff)) continue;
    const points = series.get(tariff) || [];
    const index = pointAtOrBefore(points, nearest.time);
    if (index < 0) continue;
    cursor.append(createSvgElement("circle", {
      class: "chart-crosshair-point",
      cx: markerX,
      cy: yScale(points[index].value),
      r: 4.2,
      style: `--series-color: ${getComputedStyle(root).getPropertyValue(paletteKeys[tariff]).trim()}`,
    }));
  }
  cursor.setAttribute("visibility", "visible");
  activeChartCursor = cursor;
  showChartTooltip(svgId, date, rows, clientX, clientY);
}

function changedPoints(points) {
  const changes = points.filter((point, index) => index === 0 || point.value !== points[index - 1].value);
  const lastPoint = points.at(-1);
  if (lastPoint && changes.at(-1) !== lastPoint) changes.push(lastPoint);
  return changes;
}

function niceScale(maxValue) {
  const rawStep = maxValue / 5;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const normalized = rawStep / magnitude;
  const factor = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 2.5 ? 2.5 : normalized <= 5 ? 5 : 10;
  const step = factor * magnitude;
  const top = Math.ceil(maxValue / step) * step;
  const count = Math.round(top / step);
  return { top, ticks: Array.from({ length: count + 1 }, (_, index) => index * step) };
}

function getChartDates(series) {
  const times = [...series.values()].flat().map((point) => periodTime(point.period, point.precision));
  return { min: Math.min(...times), max: Math.max(...times) };
}

function chartRange(svgId) {
  if (!chartRanges.has(svgId)) chartRanges.set(svgId, { start: 0, end: rangeSliderMax });
  return chartRanges.get(svgId);
}

function selectedChartDates(domain, range) {
  const span = Math.max(domain.max - domain.min, 1);
  return {
    min: domain.min + (range.start / rangeSliderMax) * span,
    max: domain.min + (range.end / rangeSliderMax) * span,
  };
}

function formatRangeDate(time) {
  return new Intl.DateTimeFormat(locale(), {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(time));
}

function formatAxisDate(time, includeMonth = false) {
  if (!includeMonth) return String(new Date(time).getUTCFullYear());
  return new Intl.DateTimeFormat(locale(), {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(time));
}

function chartTimeTicks(minTime, maxTime) {
  const year = (time) => new Date(time).getUTCFullYear();
  const years = (maxTime - minTime) / (365.25 * 24 * 60 * 60 * 1000);
  const ticks = [{ time: minTime, label: formatAxisDate(minTime, years <= 8), anchor: "start" }];
  if (years > 8) {
    for (let current = year(minTime) + 3; current < year(maxTime); current += 3) {
      ticks.push({ time: Date.UTC(current, 0, 1), label: String(current), anchor: "middle" });
    }
  } else if (years > 2) {
    const interval = Math.max(1, Math.ceil(years / 6));
    for (let current = year(minTime) + interval; current < year(maxTime); current += interval) {
      ticks.push({ time: Date.UTC(current, 0, 1), label: String(current), anchor: "middle" });
    }
  } else {
    const start = new Date(minTime);
    const firstMonth = start.getUTCFullYear() * 12 + start.getUTCMonth() + 1;
    const end = new Date(maxTime);
    const endMonth = end.getUTCFullYear() * 12 + end.getUTCMonth();
    const monthCount = Math.max(1, endMonth - firstMonth + 1);
    const interval = years > 1.3 ? 3 : years > 0.75 ? 2 : Math.max(1, Math.ceil(monthCount / 6));
    let monthIndex = Math.ceil(firstMonth / interval) * interval;
    while (monthIndex < endMonth) {
      const tickTime = Date.UTC(Math.floor(monthIndex / 12), monthIndex % 12, 1);
      if (tickTime > minTime && tickTime < maxTime) {
        ticks.push({ time: tickTime, label: formatAxisDate(tickTime, true), anchor: "middle" });
      }
      monthIndex += interval;
    }
  }
  ticks.push({ time: maxTime, label: formatAxisDate(maxTime, years <= 8), anchor: "end" });
  return ticks;
}

function interpolatedValue(points, targetTime) {
  if (!points.length) return 0;
  const index = pointAtOrBefore(points, targetTime);
  if (index < 0) return points[0].value;
  const before = points[index];
  const after = points[index + 1];
  if (!after) return before.value;
  const beforeTime = periodTime(before.period, before.precision);
  const afterTime = periodTime(after.period, after.precision);
  const fraction = (targetTime - beforeTime) / Math.max(afterTime - beforeTime, 1);
  return before.value + (after.value - before.value) * fraction;
}

function pointsInRange(points, minTime, maxTime) {
  if (!points.length) return [];
  const seriesStart = periodTime(points[0].period, points[0].precision);
  const seriesEnd = periodTime(points.at(-1).period, points.at(-1).precision);
  if (maxTime < seriesStart || minTime > seriesEnd) return [];
  const rangeStart = Math.max(minTime, seriesStart);
  const rangeEnd = Math.min(maxTime, seriesEnd);
  const inside = points
    .filter((point) => {
      const time = periodTime(point.period, point.precision);
      return time > rangeStart && time < rangeEnd;
    })
    .map((point) => ({ time: periodTime(point.period, point.precision), value: point.value }));
  return [
    { time: rangeStart, value: interpolatedValue(points, rangeStart) },
    ...inside,
    { time: rangeEnd, value: interpolatedValue(points, rangeEnd) },
  ];
}

let activeRangeDrag = null;

function rangeValueFromPointer(svg, event) {
  const matrix = svg.getScreenCTM();
  if (!matrix) return null;
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  const local = point.matrixTransform(matrix.inverse());
  const left = 76;
  const right = 980;
  const fraction = Math.max(0, Math.min(1, (local.x - left) / (right - left)));
  return fraction * rangeSliderMax;
}

function updateChartRange(svgId, range, focusHandle = null) {
  chartRanges.set(svgId, range);
  renderCharts();
  if (focusHandle) {
    requestAnimationFrame(() => {
      document.querySelector(`[data-chart-range-handle="${svgId}:${focusHandle}"]`)?.focus({ preventScroll: true });
    });
  }
}

function handleRangeHandleKeydown(event) {
  const handle = event.currentTarget.dataset.rangeHandle;
  const svgId = event.currentTarget.dataset.chartId;
  const range = { ...chartRange(svgId) };
  const lower = handle === "start" ? 0 : range.start + minimumRangeSpan;
  const upper = handle === "start" ? range.end - minimumRangeSpan : rangeSliderMax;
  let value = range[handle];
  const step = event.shiftKey ? 10 : 1;
  if (event.key === "ArrowLeft" || event.key === "ArrowDown") value -= step;
  else if (event.key === "ArrowRight" || event.key === "ArrowUp") value += step;
  else if (event.key === "PageDown") value -= 50;
  else if (event.key === "PageUp") value += 50;
  else if (event.key === "Home") value = lower;
  else if (event.key === "End") value = upper;
  else return;
  event.preventDefault();
  range[handle] = Math.max(lower, Math.min(upper, value));
  updateChartRange(svgId, range, handle);
}

function makeRangeHandle(svgId, handle, x, range, selectedDates, height) {
  const isStart = handle === "start";
  const labelKey = isStart ? "rangeStartLabel" : "rangeEndLabel";
  const valueTime = isStart ? selectedDates.min : selectedDates.max;
  const lower = isStart ? 0 : range.start + minimumRangeSpan;
  const upper = isStart ? range.end - minimumRangeSpan : rangeSliderMax;
  const rect = createSvgElement("rect", {
    class: `overview-handle overview-handle-${handle}`,
    x: x - 5,
    y: 1,
    width: 10,
    height: height - 2,
    rx: 2,
    role: "slider",
    tabindex: "0",
    "aria-orientation": "horizontal",
    "aria-label": currentMessages()[labelKey],
    "aria-valuemin": lower,
    "aria-valuemax": upper,
    "aria-valuenow": range[handle],
    "aria-valuetext": formatRangeDate(valueTime),
    "data-chart-range-handle": `${svgId}:${handle}`,
    "data-chart-id": svgId,
    "data-range-handle": handle,
  });
  rect.addEventListener("keydown", handleRangeHandleKeydown);
  return rect;
}

function startRangeDrag(svgId, svg, event, range) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  const value = rangeValueFromPointer(svg, event);
  if (value === null) return;
  const scale = (x) => 76 + (x / rangeSliderMax) * (980 - 76);
  const startX = scale(range.start);
  const endX = scale(range.end);
  const handleThreshold = Math.min(15, Math.max(4, (endX - startX) / 2));
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  const matrix = svg.getScreenCTM();
  if (!matrix) return;
  const local = point.matrixTransform(matrix.inverse());
  const nearStart = Math.abs(local.x - startX) <= handleThreshold;
  const nearEnd = Math.abs(local.x - endX) <= handleThreshold;
  let mode;
  if (nearStart) mode = "start";
  else if (nearEnd) mode = "end";
  else if (range.start === 0 && range.end === rangeSliderMax) mode = "select";
  else if (value > range.start && value < range.end) mode = "pan";
  else mode = "select";
  activeRangeDrag = {
    svgId,
    pointerId: event.pointerId,
    mode,
    anchor: value,
    initial: { ...range },
  };
  svg.setPointerCapture(event.pointerId);
  event.preventDefault();
}

function updateRangeFromPointer(value) {
  if (!activeRangeDrag) return;
  const { svgId, mode, anchor, initial } = activeRangeDrag;
  const range = { ...initial };
  if (mode === "start") {
    range.start = Math.max(0, Math.min(range.end - minimumRangeSpan, Math.round(value)));
  } else if (mode === "end") {
    range.end = Math.min(rangeSliderMax, Math.max(range.start + minimumRangeSpan, Math.round(value)));
  } else if (mode === "pan") {
    const width = initial.end - initial.start;
    range.start = Math.max(0, Math.min(rangeSliderMax - width, initial.start + Math.round(value - anchor)));
    range.end = range.start + width;
  } else {
    const current = Math.round(value);
    range.start = Math.min(anchor, current);
    range.end = Math.max(anchor, current);
    if (range.end - range.start < minimumRangeSpan) {
      if (current >= anchor) range.end = Math.min(rangeSliderMax, range.start + minimumRangeSpan);
      else range.start = Math.max(0, range.end - minimumRangeSpan);
    }
  }
  if (range.start !== initial.start || range.end !== initial.end) {
    chartRanges.set(svgId, range);
    renderCharts();
  }
}

function renderRangeNavigator(svgId, series, domain, selectedDates, range) {
  const svg = document.getElementById(`${svgId}-overview`);
  const label = document.getElementById(`${svgId}-range-label`);
  if (!svg) return;
  svg.replaceChildren();

  const width = 1000;
  const height = 72;
  const left = 76;
  const right = width - 20;
  const top = 6;
  const bottom = height - 7;
  const plotWidth = right - left;
  const plotHeight = bottom - top;
  const x = (time) => left + ((time - domain.min) / Math.max(domain.max - domain.min, 1)) * plotWidth;
  const allValues = [...series.entries()].flatMap(([, points]) => points.map((point) => point.value));
  const scale = niceScale(Math.max(...allValues, 0.00001));
  const y = (value) => bottom - (value / scale.top) * plotHeight;

  for (const tariff of tariffOrder) {
    const points = series.get(tariff) || [];
    if (!points.length) continue;
    const color = getComputedStyle(root).getPropertyValue(paletteKeys[tariff]).trim();
    const path = points.map((point, index) => {
      const command = index === 0 ? "M" : "L";
      return `${command} ${x(periodTime(point.period, point.precision))} ${y(point.value)}`;
    }).join(" ");
    svg.append(createSvgElement("path", {
      class: "overview-line",
      d: path,
      style: `--series-color: ${color}`,
    }));
  }

  const selectedLeft = x(selectedDates.min);
  const selectedRight = x(selectedDates.max);
  svg.append(
    createSvgElement("rect", { class: "overview-mask", x: left, y: 0, width: Math.max(selectedLeft - left, 0), height }),
    createSvgElement("rect", { class: "overview-mask", x: selectedRight, y: 0, width: Math.max(right - selectedRight, 0), height }),
    createSvgElement("rect", { class: "overview-window", x: selectedLeft, y: 1, width: Math.max(selectedRight - selectedLeft, 1), height: height - 2 }),
    makeRangeHandle(svgId, "start", selectedLeft, range, selectedDates, height),
    makeRangeHandle(svgId, "end", selectedRight, range, selectedDates, height),
  );
  if (label) label.textContent = `${formatRangeDate(selectedDates.min)} – ${formatRangeDate(selectedDates.max)}`;
  const reset = document.querySelector(`[data-range-reset="${svgId}"]`);
  if (reset) reset.disabled = range.start === 0 && range.end === rangeSliderMax;

  svg.onpointerdown = (event) => startRangeDrag(svgId, svg, event, range);
  svg.onpointermove = (event) => {
    if (!activeRangeDrag || activeRangeDrag.svgId !== svgId || activeRangeDrag.pointerId !== event.pointerId) return;
    const value = rangeValueFromPointer(svg, event);
    if (value !== null) updateRangeFromPointer(value);
  };
  svg.onpointerup = (event) => {
    if (activeRangeDrag?.svgId !== svgId || activeRangeDrag.pointerId !== event.pointerId) return;
    activeRangeDrag = null;
    if (svg.hasPointerCapture(event.pointerId)) svg.releasePointerCapture(event.pointerId);
  };
  svg.onpointercancel = () => { activeRangeDrag = null; };
}

function renderLegend(targetId) {
  const target = document.getElementById(targetId);
  target.replaceChildren();
  for (const tariff of tariffOrder) {
    const colorName = paletteKeys[tariff];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "legend-button";
    button.dataset.tariff = tariff;
    button.setAttribute("aria-pressed", String(visibleTariffs.has(tariff)));
    button.setAttribute("aria-label", `${visibleTariffs.has(tariff) ? (language === "es" ? "Ocultar" : "Hide") : (language === "es" ? "Mostrar" : "Show")} ${tariff}`);
    button.innerHTML = `<span class="legend-swatch" style="--series-color: var(${colorName})"></span><span>${tariff}</span>`;
    button.addEventListener("click", () => {
      if (visibleTariffs.has(tariff)) {
        if (visibleTariffs.size === 1) return;
        visibleTariffs.delete(tariff);
      } else {
        visibleTariffs.add(tariff);
      }
      renderCharts();
    });
    target.append(button);
  }
}

function axisVariableLabel(value) {
  return numberFormatter(3, 3).format(value);
}

function renderChart(svgId, legendId, series, unit, descriptionKey, valueFormatter) {
  const svg = document.getElementById(svgId);
  const copy = currentMessages();
  const domain = getChartDates(series);
  const range = chartRange(svgId);
  const { min, max } = selectedChartDates(domain, range);
  const allValues = [...series.entries()]
    .filter(([tariff]) => visibleTariffs.has(tariff))
    .flatMap(([, points]) => pointsInRange(points, min, max).map((point) => point.value));
  const chartTitle = language === "es"
    ? (unit === "€/kWh" ? "Evolución del término variable" : "Evolución del término fijo")
    : (unit === "€/kWh" ? "Variable charge over time" : "Fixed charge over time");
  svg.setAttribute("aria-label", chartTitle);
  svg.setAttribute("aria-describedby", `${svgId}-description`);
  svg.replaceChildren(createSvgElement("desc", { id: `${svgId}-description` }, copy[descriptionKey]));

  const width = 1000;
  const height = 380;
  const margin = { top: 24, right: 20, bottom: 49, left: 76 };
  const plotLeft = margin.left;
  const plotRight = width - margin.right;
  const plotTop = margin.top;
  const plotBottom = height - margin.bottom;
  const plotWidth = plotRight - plotLeft;
  const plotHeight = plotBottom - plotTop;
  const scale = niceScale(Math.max(...allValues, 0.00001));
  const x = (time) => plotLeft + ((time - min) / Math.max(max - min, 1)) * plotWidth;
  const y = (value) => plotBottom - (value / scale.top) * plotHeight;
  const periods = [...new Map([...series.values()].flat().map((point) => {
    const time = periodTime(point.period, point.precision);
    return [time, { period: point.period, precision: point.precision, time }];
  })).values()].sort((a, b) => a.time - b.time);

  const gridGroup = createSvgElement("g", { "aria-hidden": "true" });
  for (const tick of scale.ticks) {
    const tickY = y(tick);
    gridGroup.append(
      createSvgElement("line", { class: "grid-line", x1: plotLeft, x2: plotRight, y1: tickY, y2: tickY }),
      createSvgElement("text", { class: "axis-label", x: plotLeft - 12, y: tickY + 4, "text-anchor": "end" },
        unit === "€/kWh" ? axisVariableLabel(tick) : numberFormatter(0, 0).format(tick)),
    );
  }
  gridGroup.append(
    createSvgElement("line", { class: "axis-line", x1: plotLeft, x2: plotLeft, y1: plotTop, y2: plotBottom }),
    createSvgElement("line", { class: "axis-line", x1: plotLeft, x2: plotRight, y1: plotBottom, y2: plotBottom }),
    createSvgElement("text", { class: "axis-title", x: plotLeft, y: 13 }, unit),
  );

  for (const tick of chartTimeTicks(min, max)) {
    const tickX = x(tick.time);
    gridGroup.append(
      createSvgElement("line", { class: "grid-line", x1: tickX, x2: tickX, y1: plotBottom, y2: plotBottom + 5 }),
      createSvgElement("text", { class: "axis-label", x: tickX, y: plotBottom + 25, "text-anchor": tick.anchor }, tick.label),
    );
  }
  svg.append(gridGroup);

  for (const tariff of tariffOrder) {
    if (!visibleTariffs.has(tariff)) continue;
    const points = series.get(tariff) || [];
    if (!points.length) continue;
    const plotPoints = pointsInRange(points, min, max);
    const colorName = paletteKeys[tariff];
    const color = getComputedStyle(root).getPropertyValue(colorName).trim();
    const pathParts = plotPoints.map((point, index) => `${index === 0 ? "M" : "L"} ${x(point.time)} ${y(point.value)}`);
    const path = createSvgElement("path", {
      class: "series-line",
      d: pathParts.join(" "),
      style: `--series-color: ${color}`,
    });
    path.setAttribute("aria-hidden", "true");
    svg.append(path);

    const pointGroup = createSvgElement("g");
    for (const point of changedPoints(points)) {
      const pointTime = periodTime(point.period, point.precision);
      if (pointTime < min || pointTime > max) continue;
      const pointDate = formatPeriod(point.period, point.precision, point.precision === "day");
      const valueText = valueFormatter(point.value);
      const ariaLabel = copy.chartPointLabel(tariff, pointDate);
      const cx = x(pointTime);
      const cy = y(point.value);
      const hitTarget = createSvgElement("circle", {
        class: "series-hit-target",
        cx,
        cy,
        r: 10,
        tabindex: "0",
        role: "img",
        "aria-label": `${ariaLabel}, ${valueText}`,
        "aria-describedby": "chart-tooltip",
        style: `--series-color: ${color}`,
      });
      const showOnFocus = () => {
        const bounds = hitTarget.getBoundingClientRect();
        updateChartHover({
          svg,
          svgId,
          series,
          valueFormatter,
          xScale: x,
          yScale: y,
          plotBottom,
          periods,
          targetTime: pointTime,
          clientX: bounds.left + bounds.width / 2,
          clientY: bounds.top + bounds.height / 2,
        });
      };
      hitTarget.addEventListener("focus", showOnFocus);
      hitTarget.addEventListener("blur", hideChartTooltip);
      pointGroup.append(hitTarget);
    }
    svg.append(pointGroup);
  }

  if (!visibleTariffs.size) {
    svg.append(createSvgElement("text", {
      class: "axis-label",
      x: (plotLeft + plotRight) / 2,
      y: plotTop + plotHeight / 2,
      "text-anchor": "middle",
    }, copy.chartNoSeries));
  }
  svg.append(createSvgElement("g", { class: "chart-crosshair", visibility: "hidden", "aria-hidden": "true" }));
  svg.onpointermove = (event) => {
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(matrix.inverse());
    if (local.x < plotLeft || local.x > plotRight || local.y < plotTop || local.y > plotBottom) {
      hideChartTooltip();
      return;
    }
    const targetTime = min + ((local.x - plotLeft) / plotWidth) * (max - min);
    updateChartHover({
      svg,
      svgId,
      series,
      valueFormatter,
      xScale: x,
      yScale: y,
      plotBottom,
      periods,
      targetTime,
      clientX: event.clientX,
      clientY: event.clientY,
    });
  };
  svg.onpointerleave = hideChartTooltip;
  renderRangeNavigator(svgId, series, domain, { min, max }, range);
  renderLegend(legendId);
}

function resetChartRange(event) {
  chartRanges.set(event.currentTarget.dataset.rangeReset, { start: 0, end: rangeSliderMax });
  renderCharts();
}

function renderCharts() {
  hideChartTooltip();
  const variable = chartData("variableCentKwh", (value) => Number(value) / 100);
  const fixed = chartData("fixedEurMonth");
  renderChart("variable-chart", "variable-legend", variable, "€/kWh", "chartVariableDescription", (value) => `${numberFormatter(5, 8).format(value)} €/kWh`);
  renderChart("fixed-chart", "fixed-legend", fixed, language === "es" ? "€/mes" : "€/month", "chartFixedDescription", formatFixed);
}

window.addEventListener("scroll", hideChartTooltip, { passive: true });
window.addEventListener("resize", hideChartTooltip);

function renderPage() {
  renderCards();
  renderCharts();
}

async function loadData() {
  const response = await fetch(new URL("./data/tur-prices.json", window.location.href));
  if (!response.ok) throw new Error(`No se pudo cargar data/tur-prices.json (${response.status})`);
  dataset = await response.json();
  if (dataset.schemaVersion !== 1 || !Array.isArray(dataset.observations)) {
    throw new Error("Formato de precios no reconocido");
  }
  renderPage();
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});
document.querySelectorAll("[data-range-reset]").forEach((button) => {
  button.addEventListener("click", resetChartRange);
});

applyLanguage();
applySystemTheme();
if (typeof window.matchMedia === "function") {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applySystemTheme);
}

loadData().catch((error) => {
  console.error(error);
  const cards = document.getElementById("price-cards");
  cards.replaceChildren();
  cards.setAttribute("aria-busy", "false");
  const message = document.createElement("p");
  message.className = "data-error";
  message.textContent = currentMessages().dataError;
  cards.append(message);
});
