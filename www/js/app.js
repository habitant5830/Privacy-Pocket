// Password Generator

const passwordTool = document.getElementById("passwordTool");
const passwordPanel = document.getElementById("passwordPanel");

const passwordLength = document.getElementById("passwordLength");
const lengthValue = document.getElementById("lengthValue");
const passwordOutput = document.getElementById("passwordOutput");

const generateButton = document.getElementById("generateButton");
const copyButton = document.getElementById("copyButton");
const passwordMessage = document.getElementById("passwordMessage");

const togglePassword = document.getElementById("togglePassword");
const strengthMeter = document.getElementById("strengthMeter");
const strengthLabel = document.getElementById("strengthLabel");
const strengthDetails = document.getElementById("strengthDetails");

const appearanceTool = document.getElementById("appearanceTool");
const appearancePanel = document.getElementById("appearancePanel");

const range = 0x100000000;
const randomValues = new Uint32Array(1);

const sha256Tool = document.getElementById("sha256Tool");
const sha256Panel = document.getElementById("sha256Panel");

const hashInput = document.getElementById("hashInput");
const hashOutput = document.getElementById("hashOutput");

const hashButton = document.getElementById("hashButton");
const copyHashButton = document.getElementById("copyHashButton");
const clearHashButton = document.getElementById("clearHashButton");

const hashMessage = document.getElementById("hashMessage");

const urlTool = document.getElementById("urlTool");
const urlPanel = document.getElementById("urlPanel");

const urlInput = document.getElementById("urlInput");
const urlOutput = document.getElementById("urlOutput");

const urlEncodeButton = document.getElementById("urlEncodeButton");
const urlDecodeButton = document.getElementById("urlDecodeButton");
const copyUrlButton = document.getElementById("copyUrlButton");
const clearUrlButton = document.getElementById("clearUrlButton");

const urlMessage = document.getElementById("urlMessage");

// Link Privacy Inspector
const linkInspectorInput = document.getElementById("linkInspectorInput");
const cleanLinkButton = document.getElementById("cleanLinkButton");
const linkInspectorMessage = document.getElementById("linkInspectorMessage");
const linkCleaningReport = document.getElementById("linkCleaningReport");
const removedParameterCount = document.getElementById("removedParameterCount");
const originalLinkOutput = document.getElementById("originalLinkOutput");
const cleanedLinkOutput = document.getElementById("cleanedLinkOutput");
const copyCleanedLinkButton = document.getElementById("copyCleanedLinkButton");
const removedParameterList = document.getElementById("removedParameterList");
const linkHistoryList = document.getElementById("linkHistoryList");
const clearLinkHistoryButton = document.getElementById(
  "clearLinkHistoryButton",
);
const linkInspectorTool = document.getElementById("linkInspectorTool");
const linkInspectorPanel = document.getElementById("linkInspectorPanel");

// QR Privacy Preview
const qrPreviewTool = document.getElementById("qrPreviewTool");
const qrPreviewPanel = document.getElementById("qrPreviewPanel");

// App Inventory
const scanAppsButton = document.getElementById("scanAppsButton");
const appInventoryMessage = document.getElementById("appInventoryMessage");
const appInventoryList = document.getElementById("appInventoryList");
const appInventoryExport = document.getElementById("appInventoryExport");
const exportAppsJsonButton = document.getElementById("exportAppsJsonButton");
const exportAppsTxtButton = document.getElementById("exportAppsTxtButton");

const includeSystemApps = document.getElementById("includeSystemApps");
const appInventoryDetails = document.getElementById("appInventoryDetails");
const appInventorySummary = document.getElementById("appInventorySummary");

let installedApps = [];

// Tracker Analysis
const trackerDetectedApps = document.getElementById("trackerDetectedApps");
const trackerAnalyzedApps = document.getElementById("trackerAnalyzedApps");
const trackerIncompleteApps = document.getElementById("trackerIncompleteApps");

const trackerCategoryBreakdown = document.getElementById(
  "trackerCategoryBreakdown",
);
const trackerDetectedCount = document.getElementById("trackerDetectedCount");
const trackerCompletedCount = document.getElementById("trackerCompletedCount");
const trackerIncompleteCount = document.getElementById(
  "trackerIncompleteCount",
);

const trackerDetectedResults = document.getElementById(
  "trackerDetectedResults",
);
const trackerCompletedResults = document.getElementById(
  "trackerCompletedResults",
);
const trackerIncompleteResults = document.getElementById(
  "trackerIncompleteResults",
);

const trackerAnalysisResults = document.getElementById(
  "trackerAnalysisResults",
);

const trackerNoDexCount = document.getElementById("trackerNoDexCount");
const trackerNoDexResults = document.getElementById("trackerNoDexResults");

let trackerAnalysisCache = null;

// App Usage Insights
const appUsageTool = document.getElementById("appUsageTool");
const appUsagePanel = document.getElementById("appUsagePanel");

const usagePermissionCard = document.getElementById("usagePermissionCard");
const grantUsageAccessButton = document.getElementById(
  "grantUsageAccessButton",
);
const usagePermissionMessage = document.getElementById(
  "usagePermissionMessage",
);

const usageDashboard = document.getElementById("usageDashboard");
const usageDayButton = document.getElementById("usageDayButton");
const usageWeekButton = document.getElementById("usageWeekButton");
const usageMonthButton = document.getElementById("usageMonthButton");
const usageSixMonthsButton = document.getElementById("usageSixMonthsButton");

const usagePreviousButton = document.getElementById("usagePreviousButton");
const usageNextButton = document.getElementById("usageNextButton");
const usageSelectedDate = document.getElementById("usageSelectedDate");

const usageEnforcementStatus = document.getElementById(
  "usageEnforcementStatus",
);

const totalUsageTime = document.getElementById("totalUsageTime");
const usagePeriodLabel = document.getElementById("usagePeriodLabel");
const usageChart = document.getElementById("usageChart");
const usageChartTotal = document.getElementById("usageChartTotal");
const usageChartLegend = document.getElementById("usageChartLegend");
const usageHistoryChart = document.getElementById("usageHistoryChart");
const usageAppsList = document.getElementById("usageAppsList");

const usageDataMessage = document.getElementById("usageDataMessage");
const refreshUsageButton = document.getElementById("refreshUsageButton");

const enableUsageEnforcementButton = document.getElementById(
  "enableUsageEnforcementButton",
);

const usageTimerApp = document.getElementById("usageTimerApp");

const usageTimerSearch = document.getElementById("usageTimerSearch");
const usageTimerAppList = document.getElementById("usageTimerAppList");
const usageTimerSelectedApp = document.getElementById("usageTimerSelectedApp");

const usageAppFilterButtons = document.querySelectorAll(".usage-app-filter");

const usageTimerUnitPicker = document.getElementById("usageTimerUnitPicker");
const usageTimerUnitButton = document.getElementById("usageTimerUnitButton");
const usageTimerUnitLabel = document.getElementById("usageTimerUnitLabel");
const usageTimerUnitOptions = document.getElementById("usageTimerUnitOptions");

let usageTimerUnit = {
  value: "minutes",
};

let installedUsageTimerApps = [];
let activeUsageAppFilter = "all";

const usageTimerLimit = document.getElementById("usageTimerLimit");
const addUsageTimerButton = document.getElementById("addUsageTimerButton");
const usageTimerMessage = document.getElementById("usageTimerMessage");
const usageTimerList = document.getElementById("usageTimerList");
const cancelUsageTimerEditButton = document.getElementById(
  "cancelUsageTimerEditButton",
);

let editingUsageTimerPackage = null;

let usageTimers = JSON.parse(
  localStorage.getItem("privacy-pocket-usage-timers") || "{}",
);

async function syncUsageLimits() {
  try {
    await AppPermission.syncUsageLimits({
      limits: usageTimers,
    });
    return true;
  } catch (error) {
    console.error("Usage limit synchronization error:", error);
    usageTimerMessage.textContent = "Unable to synchronize app usage limits.";
    return false;
  }
}

async function checkAccessibilityServiceStatus() {
  try {
    const result = await AppPermission.getAccessibilityServiceStatus();

    enableUsageEnforcementButton.hidden = result.enabled;

    usageEnforcementStatus.textContent = result.enabled
      ? "App usage enforcement is enabled."
      : "App usage enforcement is disabled. Enable it in Android Accessibility settings.";

    usageEnforcementStatus.classList.toggle("enabled", result.enabled);

    usageEnforcementStatus.classList.toggle("disabled", !result.enabled);
  } catch (error) {
    enableUsageEnforcementButton.hidden = false;

    usageEnforcementStatus.textContent =
      "Unable to check app usage enforcement status.";

    console.error("Accessibility status error:", error);
  }
}

let currentUsagePeriod = "day";
let currentUsageDate = new Date();

let currentDailyUsageApps = [];

const scanQrButton = document.getElementById("scanQrButton");
const pickQrImageButton = document.getElementById("pickQrImageButton");
const qrMessage = document.getElementById("qrMessage");
const qrResult = document.getElementById("qrResult");
const qrContent = document.getElementById("qrContent");
const qrDomainSection = document.getElementById("qrDomainSection");
const qrDomain = document.getElementById("qrDomain");
const qrTrackingSection = document.getElementById("qrTrackingSection");
const qrTrackingList = document.getElementById("qrTrackingList");
const copyQrContentButton = document.getElementById("copyQrContentButton");

const qrHistoryList = document.getElementById("qrHistoryList");
const qrHistoryEmpty = document.getElementById("qrHistoryEmpty");
const clearQrHistoryButton = document.getElementById("clearQrHistoryButton");

// Native plugins
const BarcodeScanner = capacitorBarcodeScanner.BarcodeScanner;
const FilePicker = capacitorFilePicker.FilePicker;

const AppPermission = Capacitor.registerPlugin("AppPermissionPlugin");

const aboutPanel = document.getElementById("aboutPanel");
const aboutTool = document.getElementById("aboutTool");

// Privacy Overview
const privacyOverviewTool = document.getElementById("privacyOverviewTool");
const privacyOverviewPanel = document.getElementById("privacyOverviewPanel");

// Privacy Policy Analyzer
const privacyPolicyUrl = document.getElementById("privacyPolicyUrl");
const privacyPolicyText = document.getElementById("privacyPolicyText");
const analyzePrivacyPolicyUrlButton = document.getElementById(
  "analyzePrivacyPolicyUrlButton",
);
const analyzePrivacyPolicyTextButton = document.getElementById(
  "analyzePrivacyPolicyTextButton",
);
const privacyPolicyStatus = document.getElementById("privacyPolicyStatus");
const privacyPolicyResults = document.getElementById("privacyPolicyResults");
const privacyPolicySummary = document.getElementById("privacyPolicySummary");
const privacyPolicyFindings = document.getElementById("privacyPolicyFindings");

const downloadPrivacyPolicyReportButton = document.getElementById(
  "downloadPrivacyPolicyReport",
);
const exportPrivacyPolicyJsonButton = document.getElementById(
  "exportPrivacyPolicyJson",
);
const resetPrivacyPolicyAnalysisButton = document.getElementById(
  "resetPrivacyPolicyAnalysis",
);

let latestPrivacyPolicyAnalysis = null;

// App Usage Insights
async function checkUsageAccess() {
  usagePermissionMessage.textContent = "Checking Usage Access...";

  try {
    const response = await AppPermission.getUsageAccessStatus();

    usagePermissionCard.hidden = response.granted;
    usageDashboard.hidden = !response.granted;

    if (response.granted) {
      usagePermissionMessage.textContent = "";
      await loadAppUsageStats();
    } else {
      usagePermissionMessage.textContent = "Usage Access is not enabled yet.";
    }
  } catch (error) {
    usagePermissionCard.hidden = false;
    usageDashboard.hidden = true;
    usagePermissionMessage.textContent =
      "Unable to check Usage Access. Please try again.";
    console.error("Usage Access check failed:", error);
  }
}

function formatUsageDuration(milliseconds) {
  const totalMinutes = Math.floor(milliseconds / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours} hr`;
  return `${hours} hr ${minutes} min`;
}

function formatLocalUsageDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getUsagePeriodLabel(period, date) {
  const options = { month: "long", year: "numeric" };

  if (period === "day") {
    return date.toLocaleDateString(undefined, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  if (period === "week") {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - start.getDay());

    const end = new Date(start);
    end.setDate(end.getDate() + 6);

    return `${start.toLocaleDateString()} – ${end.toLocaleDateString()}`;
  }

  if (period === "month") {
    return date.toLocaleDateString(undefined, options);
  }

  const start = new Date(date.getFullYear(), date.getMonth() - 5, 1);

  return `${start.toLocaleDateString(
    undefined,
    options,
  )} – ${date.toLocaleDateString(undefined, options)}`;
}

async function loadAppUsageStats() {
  usageDataMessage.textContent = "Loading usage statistics...";
  refreshUsageButton.disabled = true;

  try {
    const selectedDate = formatLocalUsageDate(currentUsageDate);

    const response = await AppPermission.getAppUsageStats({
      period: currentUsagePeriod,
      date: selectedDate,
    });

    const apps = (response.apps || [])
      .filter((app) => app.usageTimeMs > 0)
      .sort((a, b) => b.usageTimeMs - a.usageTimeMs);

    const total = response.totalUsageMs || 0;

    const today = formatLocalUsageDate(new Date());

    if (currentUsagePeriod === "day" && selectedDate === today) {
      currentDailyUsageApps = apps;
      renderUsageTimers();
    }

    totalUsageTime.textContent = formatUsageDuration(total);
    usageChartTotal.textContent = formatUsageDuration(total);

    usagePeriodLabel.textContent = getUsagePeriodLabel(
      currentUsagePeriod,
      currentUsageDate,
    );

    renderUsageChart(apps, total);
    renderUsageAppList(apps, total);
    const historyBuckets =
      currentUsagePeriod === "day"
        ? response.hourlyBuckets || []
        : response.buckets || [];

    renderUsageHistoryChart(historyBuckets);

    usageDataMessage.textContent = "";
  } catch (error) {
    usageDataMessage.textContent = "Unable to load app usage statistics.";
    console.error("App usage statistics failed:", error);
  } finally {
    refreshUsageButton.disabled = false;
  }
}

function renderUsageChart(apps, total) {
  const colors = [
    "#8065a8",
    "#d58b62",
    "#6d9c91",
    "#c5a64e",
    "#7896bd",
    "#bd788c",
  ];

  usageChartLegend.replaceChildren();

  if (total <= 0 || apps.length === 0) {
    usageChart.style.background = "var(--surface-hover)";
    return;
  }

  const topApps = apps.slice(0, 5);
  const remainingApps = apps.slice(5);

  const chartItems = topApps.map((app, index) => ({
    name: app.appName,
    usageTimeMs: app.usageTimeMs,
    color: colors[index],
  }));

  const otherUsage = remainingApps.reduce(
    (sum, app) => sum + app.usageTimeMs,
    0,
  );

  if (otherUsage > 0) {
    chartItems.push({
      name: "Other",
      usageTimeMs: otherUsage,
      color: colors[5],
    });
  }

  let currentAngle = 0;

  const gradients = chartItems.map((item) => {
    const percentage = (item.usageTimeMs / total) * 100;
    const start = currentAngle;
    currentAngle += percentage * 3.6;

    return `${item.color} ${start}deg ${currentAngle}deg`;
  });

  usageChart.style.background = `conic-gradient(${gradients.join(", ")})`;

  chartItems.forEach((item) => {
    const percentage = (item.usageTimeMs / total) * 100;

    const legendItem = document.createElement("div");
    legendItem.className = "usage-chart-legend-item";

    const dot = document.createElement("span");
    dot.className = "usage-chart-dot";
    dot.style.backgroundColor = item.color;

    const name = document.createElement("span");
    name.className = "usage-chart-name";
    name.textContent = item.name;

    const value = document.createElement("span");
    value.className = "usage-chart-value";
    value.textContent = `${percentage.toFixed(1)}%`;

    legendItem.append(dot, name, value);
    usageChartLegend.appendChild(legendItem);
  });
}

function renderUsageHistoryChart(buckets) {
  usageHistoryChart.replaceChildren();

  if (!buckets.length || !buckets.some((bucket) => bucket.hasData)) {
    usageHistoryChart.textContent =
      currentUsagePeriod === "day"
        ? "Hourly usage data is unavailable for this date."
        : "No historical usage data available.";
    return;
  }

  const columnWidth =
    {
      day: 42,
      week: 58,
      month: 48,
      sixMonths: 82,
    }[currentUsagePeriod] || 58;

  usageHistoryChart.style.setProperty(
    "--usage-column-width",
    `${columnWidth}px`,
  );

  const maxUsage = Math.max(
    ...buckets.map((bucket) => bucket.totalUsageMs || 0),
    1,
  );

  [...buckets].reverse().forEach((bucket) => {
    const column = document.createElement("div");
    column.className = "usage-history-column";

    const value = document.createElement("span");
    value.className = "usage-history-value";
    value.textContent =
      bucket.totalUsageMs > 0 ? formatUsageDuration(bucket.totalUsageMs) : "—";

    const barTrack = document.createElement("div");
    barTrack.className = "usage-history-bar-track";

    const bar = document.createElement("div");
    bar.className = "usage-history-bar";

    const percentage = (bucket.totalUsageMs / maxUsage) * 100;
    bar.style.height = `${percentage}%`;

    if (!bucket.hasData) {
      bar.classList.add("usage-history-bar-empty");
    }

    barTrack.appendChild(bar);

    const label = document.createElement("span");
    label.className = "usage-history-label";
    label.textContent = bucket.label;

    column.append(value, barTrack, label);
    usageHistoryChart.appendChild(column);
  });
  usageHistoryChart.scrollLeft = 0;
}

let showAllUsageApps = false;

function renderUsageAppList(apps, total) {
  usageAppsList.replaceChildren();

  if (apps.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No usage records found.";
    usageAppsList.appendChild(message);
    return;
  }

  const visibleApps = showAllUsageApps ? apps : apps.slice(0, 6);

  visibleApps.forEach((app, index) => {
    const percentage = total > 0 ? (app.usageTimeMs / total) * 100 : 0;

    const entry = document.createElement("div");
    entry.className = "usage-app-entry";

    const details = document.createElement("div");
    details.className = "usage-app-details";

    const name = document.createElement("strong");
    name.textContent = `${index + 1}. ${app.appName}`;

    const duration = document.createElement("span");
    duration.textContent = formatUsageDuration(app.usageTimeMs);

    details.append(name, duration);

    const progress = document.createElement("div");
    progress.className = "usage-app-progress";

    const bar = document.createElement("div");
    bar.className = "usage-app-progress-fill";
    bar.style.width = `${percentage}%`;

    progress.appendChild(bar);

    const percentageLabel = document.createElement("p");
    percentageLabel.className = "usage-app-percentage";
    percentageLabel.textContent = `${percentage.toFixed(1)}% of total usage`;

    entry.append(details, progress, percentageLabel);
    usageAppsList.appendChild(entry);
  });

  if (apps.length > 6) {
    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "usage-apps-toggle";
    toggleButton.textContent = showAllUsageApps ? "Show less" : "Show all apps";

    toggleButton.addEventListener("click", () => {
      showAllUsageApps = !showAllUsageApps;
      renderUsageAppList(apps, total);
    });

    usageAppsList.appendChild(toggleButton);
  }
}

function renderUsageTimers() {
  usageTimerList.replaceChildren();

  const timerEntries = Object.entries(usageTimers);

  if (timerEntries.length === 0) {
    usageTimerList.textContent = "No daily limits configured yet.";
    return;
  }

  timerEntries.forEach(([packageName, timer]) => {
    const appUsage = currentDailyUsageApps.find(
      (app) => app.packageName === packageName,
    );

    const usedMs = appUsage ? appUsage.usageTimeMs : 0;
    const limitMs = timer.limitMinutes * 60000;
    const remainingMs = Math.max(0, limitMs - usedMs);
    const percentage = Math.min(100, (usedMs / limitMs) * 100);

    let status = "normal";
    let statusText = "Within limit";

    if (percentage >= 100) {
      status = "reached";
      statusText = "Limit reached";
    } else if (percentage >= 90) {
      status = "critical";
      statusText = "Nearly reached";
    } else if (percentage >= 75) {
      status = "warning";
      statusText = "Approaching limit";
    }

    const entry = document.createElement("div");
    entry.className = `usage-timer-entry status-${status}`;

    const heading = document.createElement("h4");
    heading.textContent = timer.appName;

    const statusLabel = document.createElement("span");
    statusLabel.className = "usage-timer-status";
    statusLabel.textContent = statusText;

    const details = document.createElement("p");
    details.textContent =
      `${formatUsageDuration(usedMs)} used · ` +
      `${formatUsageDuration(remainingMs)} remaining`;

    const progress = document.createElement("progress");
    progress.max = 100;
    progress.value = percentage;
    progress.setAttribute("aria-label", `${timer.appName} daily limit usage`);

    const limit = document.createElement("p");
    limit.textContent = `Daily limit: ${timer.limitMinutes} minutes`;

    const actions = document.createElement("div");
    actions.className = "usage-timer-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "usage-timer-edit";
    editButton.textContent = "Edit";

    editButton.addEventListener("click", () => {
      const minutes = timer.limitMinutes;

      let value = minutes;
      let unit = "minutes";

      if (minutes % 1440 === 0) {
        value = minutes / 1440;
        unit = "days";
      } else if (minutes % 60 === 0) {
        value = minutes / 60;
        unit = "hours";
      }

      usageTimerApp.value = packageName;
      usageTimerLimit.value = value;
      usageTimerUnit.value = unit;
      usageTimerSelectedApp.textContent = timer.appName;

      editingUsageTimerPackage = packageName;

      renderUsageTimerApps();

      addUsageTimerButton.textContent = "Save Changes";
      cancelUsageTimerEditButton.hidden = false;

      usageTimerMessage.textContent = `Editing the daily limit for ${timer.appName}.`;

      usageTimerSearch.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "button-danger";
    removeButton.textContent = "Remove limit";

    removeButton.addEventListener("click", async () => {
      delete usageTimers[packageName];

      localStorage.setItem(
        "privacy-pocket-usage-timers",
        JSON.stringify(usageTimers),
      );

      await syncUsageLimits();

      if (editingUsageTimerPackage === packageName) {
        resetUsageTimerForm();
      }

      renderUsageTimers();
    });

    actions.append(editButton, removeButton);
    entry.append(heading, statusLabel, details, progress, limit, actions);

    usageTimerList.appendChild(entry);
  });
}

function renderUsageTimerApps() {
  const search = usageTimerSearch.value.trim().toLowerCase();

  if (usageTimerApp.value) {
    const selectedApp = installedUsageTimerApps.find(
      (app) => app.packageName === usageTimerApp.value,
    );

    if (selectedApp) {
      usageTimerSelectedApp.textContent = selectedApp.appName;
    }
  }

  const filteredApps = installedUsageTimerApps.filter((app) => {
    const matchesFilter =
      activeUsageAppFilter === "all" ||
      (activeUsageAppFilter === "user" && !app.isSystemApp) ||
      (activeUsageAppFilter === "system" && app.isSystemApp);

    const matchesSearch =
      app.appName.toLowerCase().includes(search) ||
      app.packageName.toLowerCase().includes(search);

    return matchesFilter && matchesSearch;
  });

  usageTimerAppList.replaceChildren();

  if (filteredApps.length === 0) {
    const empty = document.createElement("p");
    empty.className = "usage-app-empty";
    empty.textContent = "No matching apps found.";
    usageTimerAppList.appendChild(empty);
    return;
  }

  filteredApps.forEach((app) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "usage-app-item";
    item.setAttribute("role", "option");
    item.setAttribute(
      "aria-selected",
      app.packageName === usageTimerApp.value ? "true" : "false",
    );

    if (app.packageName === usageTimerApp.value) {
      item.classList.add("selected");
    }

    const icon = document.createElement("img");
    icon.className = "usage-app-icon";
    icon.alt = "";
    icon.loading = "lazy";

    if (app.icon) {
      icon.src = `data:image/png;base64,${app.icon}`;
    } else {
      icon.hidden = true;
    }

    const details = document.createElement("span");
    details.className = "usage-app-details";

    const name = document.createElement("span");
    name.className = "usage-app-name";
    name.textContent = app.appName;

    const packageName = document.createElement("span");
    packageName.className = "usage-app-package";
    packageName.textContent = app.packageName;

    details.append(name, packageName);

    const type = document.createElement("span");
    type.className = "usage-app-type";
    type.textContent = app.isSystemApp ? "System" : "User";

    item.append(icon, details, type);

    item.addEventListener("click", () => {
      usageTimerApp.value = app.packageName;
      usageTimerSelectedApp.textContent = app.appName;

      renderUsageTimerApps();
    });

    usageTimerAppList.appendChild(item);
  });
}

async function loadUsageTimerApps() {
  try {
    const response = await AppPermission.getInstalledApps();

    installedUsageTimerApps = (response.apps || []).sort((a, b) =>
      a.appName.localeCompare(b.appName),
    );

    usageTimerApp.replaceChildren();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Choose an app";
    usageTimerApp.appendChild(placeholder);

    installedUsageTimerApps.forEach((app) => {
      const option = document.createElement("option");
      option.value = app.packageName;
      option.textContent = app.appName;
      usageTimerApp.appendChild(option);
    });

    usageTimerSearch.value = "";
    activeUsageAppFilter = "all";

    usageAppFilterButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.appFilter === "all");
    });

    renderUsageTimerApps();
  } catch (error) {
    usageTimerAppList.textContent = "Unable to load installed apps.";
    usageTimerMessage.textContent = "Unable to load installed apps.";
    console.error("Usage Timer app loading error:", error);
  }
}

usageTimerSearch.addEventListener("input", renderUsageTimerApps);

usageAppFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeUsageAppFilter = button.dataset.appFilter;

    usageAppFilterButtons.forEach((filterButton) => {
      filterButton.classList.toggle("active", filterButton === button);
    });

    renderUsageTimerApps();
  });
});

function resetUsageTimerForm() {
  editingUsageTimerPackage = null;
  usageTimerApp.value = "";
  usageTimerLimit.value = 60;
  usageTimerUnit.value = "minutes";
  usageTimerUnitLabel.textContent = "Minutes";

  usageTimerUnitOptions
    .querySelectorAll("[role='option']")
    .forEach((option) => {
      option.setAttribute(
        "aria-selected",
        String(option.dataset.value === "minutes"),
      );
    });
  usageTimerSelectedApp.textContent = "No app selected";

  renderUsageTimerApps();

  addUsageTimerButton.textContent = "Set Daily Limit";
  cancelUsageTimerEditButton.hidden = true;
}

addUsageTimerButton.addEventListener("click", async () => {
  const packageName = usageTimerApp.value;
  const inputValue = Number(usageTimerLimit.value);
  const unit = usageTimerUnit.value;

  const multipliers = {
    minutes: 1,
    hours: 60,
    days: 1440,
  };

  const limitMinutes = inputValue * (multipliers[unit] || 1);

  if (!packageName) {
    usageTimerMessage.textContent = "Please select an app.";
    return;
  }

  if (
    !Number.isInteger(inputValue) ||
    inputValue < 1 ||
    !Number.isInteger(limitMinutes) ||
    limitMinutes > 1440
  ) {
    usageTimerMessage.textContent =
      "Enter a valid limit between 1 minute and 24 hours.";
    return;
  }

  const selectedApp = installedUsageTimerApps.find(
    (app) => app.packageName === packageName,
  );

  const appName = selectedApp
    ? selectedApp.appName
    : usageTimers[packageName]?.appName || packageName;

  usageTimers[packageName] = {
    appName,
    limitMinutes,
  };

  localStorage.setItem(
    "privacy-pocket-usage-timers",
    JSON.stringify(usageTimers),
  );

  const limitsSynced = await syncUsageLimits();

  const wasEditing = editingUsageTimerPackage !== null;

  resetUsageTimerForm();

  usageTimerMessage.textContent = !limitsSynced
    ? "Limit saved locally, but Android synchronization failed."
    : wasEditing
    ? "Daily limit updated."
    : "Daily limit saved.";

  renderUsageTimers();

  if (
    currentUsagePeriod === "day" &&
    formatLocalUsageDate(currentUsageDate) === formatLocalUsageDate(new Date())
  ) {
    await loadAppUsageStats();
  }
});

cancelUsageTimerEditButton.addEventListener("click", () => {
  resetUsageTimerForm();
  usageTimerMessage.textContent = "Editing cancelled.";
});

grantUsageAccessButton.addEventListener("click", async () => {
  try {
    await AppPermission.openUsageAccessSettings();
  } catch (error) {
    usagePermissionMessage.textContent =
      "Unable to open Android Usage Access settings.";
    console.error(error);
  }
});

function updateUsagePeriodButtons() {
  [
    [usageDayButton, "day"],
    [usageWeekButton, "week"],
    [usageMonthButton, "month"],
    [usageSixMonthsButton, "sixMonths"],
  ].forEach(([button, period]) => {
    button.setAttribute("aria-pressed", String(currentUsagePeriod === period));
  });
}

function updateUsageDateControls() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  usageSelectedDate.max = formatLocalUsageDate(today);
  usageSelectedDate.value = formatLocalUsageDate(currentUsageDate);

  let periodEnd = new Date(currentUsageDate);
  periodEnd.setHours(0, 0, 0, 0);

  if (currentUsagePeriod === "week") {
    periodEnd.setDate(periodEnd.getDate() + (6 - periodEnd.getDay()));
  } else if (currentUsagePeriod === "month") {
    periodEnd.setMonth(periodEnd.getMonth() + 1, 0);
  } else if (currentUsagePeriod === "sixMonths") {
    periodEnd.setDate(1);
    periodEnd.setMonth(periodEnd.getMonth() + 6, 0);
  }

  usageNextButton.disabled = periodEnd >= today;
}

function setUsageDate(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  date = new Date(date);
  date.setHours(0, 0, 0, 0);

  if (date > today) {
    date = today;
  }

  currentUsageDate = date;

  updateUsageDateControls();
}

function changeUsageDate(direction) {
  const date = new Date(currentUsageDate);

  if (currentUsagePeriod === "day") {
    date.setDate(date.getDate() + direction);
  } else if (currentUsagePeriod === "week") {
    date.setDate(date.getDate() + direction * 7);
  } else if (currentUsagePeriod === "month") {
    date.setDate(1);
    date.setMonth(date.getMonth() + direction);
  } else {
    date.setDate(1);
    date.setMonth(date.getMonth() + direction * 6);
  }

  setUsageDate(date);
  loadAppUsageStats();
}

[
  [usageDayButton, "day"],
  [usageWeekButton, "week"],
  [usageMonthButton, "month"],
  [usageSixMonthsButton, "sixMonths"],
].forEach(([button, period]) => {
  button.addEventListener("click", () => {
    currentUsagePeriod = period;

    // Start each newly selected period at the latest date.
    currentUsageDate = new Date();
    currentUsageDate.setHours(0, 0, 0, 0);

    updateUsagePeriodButtons();
    updateUsageDateControls();
    loadAppUsageStats();
  });
});

usagePreviousButton.addEventListener("click", () => {
  changeUsageDate(-1);
});

usageNextButton.addEventListener("click", () => {
  changeUsageDate(1);
});

usageSelectedDate.addEventListener("change", () => {
  if (!usageSelectedDate.value) {
    return;
  }

  const date = new Date(`${usageSelectedDate.value}T00:00:00`);

  if (!Number.isNaN(date.getTime())) {
    setUsageDate(date);
    loadAppUsageStats();
  }
});

refreshUsageButton.addEventListener("click", () => {
  loadAppUsageStats();
});

updateUsagePeriodButtons();
updateUsageDateControls();

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && !appUsagePanel.hidden) {
    checkUsageAccess();
  }
});

// Load installed apps requesting sensitive permissions
async function loadPermissionOverview() {
  const permissionMap = {
    CAMERA: ["android.permission.CAMERA"],
    RECORD_AUDIO: ["android.permission.RECORD_AUDIO"],
    LOCATION: [
      "android.permission.ACCESS_FINE_LOCATION",
      "android.permission.ACCESS_COARSE_LOCATION",
    ],
    READ_CONTACTS: ["android.permission.READ_CONTACTS"],
    READ_CALENDAR: ["android.permission.READ_CALENDAR"],
    MEDIA: [
      "android.permission.READ_EXTERNAL_STORAGE",
      "android.permission.READ_MEDIA_IMAGES",
      "android.permission.READ_MEDIA_VIDEO",
      "android.permission.READ_MEDIA_VISUAL_USER_SELECTED",
    ],
    SMS_CALL_LOG: [
      "android.permission.READ_SMS",
      "android.permission.READ_CALL_LOG",
    ],
    READ_PHONE_STATE: ["android.permission.READ_PHONE_STATE"],
    BLUETOOTH_CONNECT: ["android.permission.BLUETOOTH_CONNECT"],
  };

  try {
    const response = await AppPermission.getPermissionOverview();
    const apps = response.apps || [];

    document.querySelectorAll(".permission-app-list").forEach((container) => {
      const permissions = permissionMap[container.dataset.permission] || [];

      const matchingApps = apps
        .map((app) => {
          const matches = (app.permissions || []).filter((item) =>
            permissions.includes(item.permission),
          );

          if (matches.length === 0) return null;

          const grantedCount = matches.filter((item) => item.granted).length;

          let status = "Not allowed";

          if (grantedCount === matches.length) {
            status = "Allowed";
          } else if (grantedCount > 0) {
            status = "Partially allowed";
          }

          return { name: app.appName, status };
        })
        .filter(Boolean);

      container.replaceChildren();

      if (matchingApps.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No installed apps request this permission.";
        message.className = "permission-app-empty";
        container.appendChild(message);
        return;
      }

      matchingApps.forEach((app) => {
        const item = document.createElement("div");
        item.className = "permission-app-entry";

        const name = document.createElement("span");
        name.textContent = app.name;

        const status = document.createElement("span");
        status.textContent = app.status;
        status.className = "permission-app-status";

        item.append(name, status);
        container.appendChild(item);
      });
    });
  } catch (error) {
    console.error("Unable to load permission overview:", error);

    document.querySelectorAll(".permission-app-list").forEach((container) => {
      container.textContent = "Unable to retrieve installed app permissions.";
    });
  }
}

// App Inventory
function renderAppInventory() {
  const includeSystem = includeSystemApps.checked;

  const visibleApps = installedApps.filter(
    (app) => includeSystem || !app.isSystemApp,
  );

  appInventoryList.replaceChildren();

  visibleApps.forEach((app) => {
    const entry = document.createElement("div");
    entry.className = "app-inventory-entry";

    if (app.icon) {
      const icon = document.createElement("img");
      icon.className = "app-inventory-icon";
      icon.src = `data:image/png;base64,${app.icon}`;
      icon.alt = "";
      entry.appendChild(icon);
    }

    const details = document.createElement("div");
    details.className = "app-inventory-app-info";

    const name = document.createElement("strong");
    name.textContent = app.appName;

    const packageName = document.createElement("p");
    packageName.textContent = app.packageName;

    const version = document.createElement("p");
    version.textContent = `Version: ${app.versionName}`;

    const source = document.createElement("p");
    source.textContent = `Source: ${app.installSource}`;

    details.append(name, packageName, version, source);
    entry.appendChild(details);
    appInventoryList.appendChild(entry);
  });

  const userCount = installedApps.filter((app) => !app.isSystemApp).length;

  const systemCount = installedApps.length - userCount;

  appInventorySummary.textContent = includeSystem
    ? `All apps (${visibleApps.length})`
    : `User-installed apps (${userCount})`;

  appInventoryMessage.textContent = includeSystem
    ? `${userCount} user apps and ${systemCount} system apps.`
    : `${userCount} user apps found. ${systemCount} system apps hidden.`;
}

async function loadInstalledApps() {
  scanAppsButton.disabled = true;
  appInventoryMessage.textContent = "Scanning installed applications...";
  appInventoryList.replaceChildren();
  appInventoryDetails.hidden = true;
  appInventoryExport.hidden = true;

  try {
    const response = await AppPermission.getInstalledApps();
    installedApps = response.apps || [];

    installedApps.sort((a, b) => a.appName.localeCompare(b.appName));

    if (installedApps.length === 0) {
      appInventoryMessage.textContent = "No installed applications found.";
      return;
    }

    includeSystemApps.checked = false;
    renderAppInventory();

    appInventoryDetails.hidden = false;
    appInventoryExport.hidden = false;
  } catch (error) {
    appInventoryMessage.textContent =
      "Unable to retrieve installed applications.";
    console.error("App Inventory error:", error);
  } finally {
    scanAppsButton.disabled = false;
  }
}

let trackerScanInProgress = false;

const TRACKER_CACHE_KEY = "privacyPocketTrackerAnalysis";

const trackerAppSelectionList = document.getElementById(
  "trackerAppSelectionList",
);
const trackerScanProgress = document.getElementById("trackerScanProgress");
const trackerScanProgressText = document.getElementById(
  "trackerScanProgressText",
);
const trackerScanProgressBar = document.getElementById(
  "trackerScanProgressBar",
);
const cancelTrackerScanButton = document.getElementById(
  "cancelTrackerScanButton",
);

const trackerAppSearch = document.getElementById("trackerAppSearch");
const trackerSelectionCount = document.getElementById("trackerSelectionCount");

const trackerSelectAllButton = document.getElementById(
  "trackerSelectAllButton",
);
const trackerDeselectAllButton = document.getElementById(
  "trackerDeselectAllButton",
);
const trackerSelectUserButton = document.getElementById(
  "trackerSelectUserButton",
);
const trackerSelectSystemButton = document.getElementById(
  "trackerSelectSystemButton",
);

let trackerInstalledApps = [];
let trackerSelectedPackages = new Set();
let trackerAppsLoaded = false;

function updateTrackerSelectionCount() {
  trackerSelectionCount.textContent = `${trackerSelectedPackages.size} of ${trackerInstalledApps.length} applications selected`;
}

function renderTrackerAppSelection() {
  const search = trackerAppSearch.value.trim().toLowerCase();

  const filteredApps = trackerInstalledApps.filter(
    (app) =>
      app.appName.toLowerCase().includes(search) ||
      app.packageName.toLowerCase().includes(search),
  );

  trackerAppSelectionList.replaceChildren();

  if (filteredApps.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No matching applications found.";
    trackerAppSelectionList.appendChild(empty);
    updateTrackerSelectionCount();
    return;
  }

  filteredApps.forEach((app) => {
    const label = document.createElement("label");
    label.className = "tracker-app-selection-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = trackerSelectedPackages.has(app.packageName);

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        trackerSelectedPackages.add(app.packageName);
      } else {
        trackerSelectedPackages.delete(app.packageName);
      }

      updateTrackerSelectionCount();
    });

    const details = document.createElement("span");
    details.className = "tracker-app-selection-details";

    const name = document.createElement("strong");
    name.textContent = app.appName;

    const packageName = document.createElement("small");
    packageName.textContent = app.packageName;

    details.append(name, packageName);

    const type = document.createElement("span");
    type.className = "tracker-app-selection-type";
    type.textContent = app.isSystemApp ? "System" : "User";

    label.append(checkbox, details, type);
    trackerAppSelectionList.appendChild(label);
  });

  updateTrackerSelectionCount();
}

async function loadTrackerApps() {
  if (trackerAppsLoaded) {
    return;
  }

  trackerSelectionCount.textContent = "Loading installed applications...";

  try {
    const response = await AppPermission.getTrackerApps();

    trackerInstalledApps = (response.apps || []).sort((a, b) =>
      a.appName.localeCompare(b.appName),
    );

    trackerSelectedPackages = new Set(
      trackerInstalledApps
        .filter((app) => !app.isSystemApp)
        .map((app) => app.packageName),
    );

    trackerAppsLoaded = true;
    renderTrackerAppSelection();
  } catch (error) {
    trackerSelectionCount.textContent =
      "Unable to load installed applications.";

    console.error("Tracker app list error:", error);
  }
}

trackerSelectAllButton.addEventListener("click", () => {
  trackerSelectedPackages = new Set(
    trackerInstalledApps.map((app) => app.packageName),
  );
  renderTrackerAppSelection();
});

AppPermission.addListener("trackerScanProgress", (progress) => {
  const completed = progress.completed || 0;
  const total = progress.total || 0;

  trackerScanProgressBar.value = total > 0 ? (completed / total) * 100 : 0;

  trackerScanProgressText.textContent = `${completed} / ${total} applications — ${
    progress.appName || "Scanning"
  }`;
});

cancelTrackerScanButton.addEventListener("click", async () => {
  if (!trackerScanInProgress) return;

  cancelTrackerScanButton.disabled = true;
  trackerScanProgressText.textContent =
    "Cancellation requested. Finishing the current application...";

  try {
    await AppPermission.cancelAppTrackerScan();
  } catch (error) {
    console.error("Tracker scan cancellation error:", error);
  }
});

trackerDeselectAllButton.addEventListener("click", () => {
  trackerSelectedPackages.clear();
  renderTrackerAppSelection();
});

trackerSelectUserButton.addEventListener("click", () => {
  trackerSelectedPackages = new Set(
    trackerInstalledApps
      .filter((app) => !app.isSystemApp)
      .map((app) => app.packageName),
  );
  renderTrackerAppSelection();
});

trackerSelectSystemButton.addEventListener("click", () => {
  trackerSelectedPackages = new Set(
    trackerInstalledApps
      .filter((app) => app.isSystemApp)
      .map((app) => app.packageName),
  );
  renderTrackerAppSelection();
});

trackerAppSearch.addEventListener("input", renderTrackerAppSelection);

function renderTrackerAnalysis(result) {
  trackerAnalysisCache = result;

  const apps = [...(result.apps || [])].sort((a, b) =>
    (a.appName || "").localeCompare(b.appName || ""),
  );

  const detectedApps = apps.filter((app) => app.status === "detected");

  const incompleteApps = apps.filter((app) => app.status === "incomplete");

  const completedApps = apps.filter(
    (app) => app.status === "no_known_signatures",
  );

  const noDexApps = apps.filter((app) => app.status === "no_dex_files");

  trackerDetectedApps.textContent = detectedApps.length;

  trackerAnalyzedApps.textContent = detectedApps.length + completedApps.length;

  trackerIncompleteApps.textContent = incompleteApps.length;

  trackerDetectedCount.textContent = detectedApps.length;
  trackerCompletedCount.textContent = completedApps.length;
  trackerNoDexCount.textContent = noDexApps.length;
  trackerIncompleteCount.textContent = incompleteApps.length;

  trackerAnalysisSummary.hidden = false;

  trackerCategoryBreakdown.replaceChildren();
  trackerDetectedResults.replaceChildren();
  trackerCompletedResults.replaceChildren();
  trackerNoDexResults.replaceChildren();
  trackerIncompleteResults.replaceChildren();

  function createAppResult(app) {
    const details = document.createElement("details");
    details.className = "tracker-app-result";

    const summary = document.createElement("summary");
    summary.textContent = app.appName || app.packageName || "Unknown app";
    details.appendChild(summary);

    const packageName = document.createElement("p");
    packageName.textContent = app.packageName || "Package name unavailable";
    details.appendChild(packageName);

    const trackers = app.trackers || [];

    if (trackers.length > 0) {
      const heading = document.createElement("strong");
      heading.textContent = "Detected tracker signatures";
      details.appendChild(heading);

      const list = document.createElement("ul");

      trackers.forEach((tracker) => {
        const item = document.createElement("li");

        const name = document.createElement("strong");
        name.textContent = tracker.name || "Unknown tracker";
        item.appendChild(name);

        if (tracker.categories?.length) {
          item.appendChild(
            document.createTextNode(` — ${tracker.categories.join(", ")}`),
          );
        }

        if (tracker.website) {
          const website = document.createElement("a");
          website.href = tracker.website;
          website.target = "_blank";
          website.rel = "noopener noreferrer";
          website.textContent = "Website";
          item.appendChild(document.createTextNode(" · "));
          item.appendChild(website);
        }

        item.appendChild(
          document.createTextNode(
            ` (${tracker.matchedClasses || 0} matching classes)`,
          ),
        );

        list.appendChild(item);
      });

      details.appendChild(list);
    } else if (app.status === "incomplete") {
      const note = document.createElement("p");
      note.textContent = "This application's scan was incomplete.";
      details.appendChild(note);

      const errors = app.scanErrors || [];

      if (errors.length > 0) {
        const heading = document.createElement("strong");
        heading.textContent = "Scan errors";
        details.appendChild(heading);

        const list = document.createElement("ul");

        errors.forEach((error) => {
          const item = document.createElement("li");
          item.className = "tracker-error-item";

          const apk = document.createElement("strong");
          apk.textContent = error.apk || "Unknown APK";
          item.appendChild(apk);

          const type = document.createElement("p");
          type.className = "tracker-error-type";
          type.textContent = error.error || "Unknown error";
          item.appendChild(type);

          if (error.dex) {
            const dex = document.createElement("p");
            dex.className = "tracker-error-dex";
            dex.textContent = `DEX: ${error.dex}`;
            item.appendChild(dex);
          }

          if (error.message) {
            const message = document.createElement("p");
            message.className = "tracker-error-message";
            message.textContent = error.message;
            item.appendChild(message);
          }

          list.appendChild(item);
        });

        details.appendChild(list);
      }
    } else if (app.status === "no_dex_files") {
      const note = document.createElement("p");
      note.textContent =
        "No DEX files were found in this application's APK files. " +
        "Its application code could not be inspected by this scanner.";

      details.appendChild(note);
    }

    const scanInfo = document.createElement("p");
    scanInfo.className = "tracker-app-scan-info";
    scanInfo.textContent =
      `APK files examined: ${app.apkFilesAttempted || 0} · ` +
      `DEX files found: ${app.dexFilesFound || 0} · ` +
      `DEX files scanned: ${app.scannedDexFiles || 0} · ` +
      `Classes inspected: ${app.scannedClasses || 0}`;
    details.appendChild(scanInfo);

    return details;
  }

  detectedApps.forEach((app) => {
    trackerDetectedResults.appendChild(createAppResult(app));
  });

  completedApps.forEach((app) => {
    trackerCompletedResults.appendChild(createAppResult(app));
  });

  noDexApps.forEach((app) => {
    trackerNoDexResults.appendChild(createAppResult(app));
  });

  incompleteApps.forEach((app) => {
    trackerIncompleteResults.appendChild(createAppResult(app));
  });

  const categoryTrackers = new Map();

  detectedApps.forEach((app) => {
    (app.trackers || []).forEach((tracker) => {
      const trackerKey = tracker.id != null ? String(tracker.id) : tracker.name;

      (tracker.categories || []).forEach((category) => {
        if (!categoryTrackers.has(category)) {
          categoryTrackers.set(category, new Set());
        }

        categoryTrackers.get(category).add(trackerKey);
      });
    });
  });

  const categories = [...categoryTrackers.entries()].sort(
    (a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]),
  );

  if (categories.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No tracker categories were detected.";
    trackerCategoryBreakdown.appendChild(empty);
  } else {
    const maximum = Math.max(...categories.map((item) => item[1].size));

    categories.forEach(([category, trackerSet]) => {
      const row = document.createElement("div");
      row.className = "tracker-category-item";

      const heading = document.createElement("div");
      heading.className = "tracker-category-heading";

      const name = document.createElement("strong");
      name.textContent = category;

      const count = document.createElement("span");
      count.textContent = `${trackerSet.size} ${
        trackerSet.size === 1 ? "tracker" : "trackers"
      }`;

      heading.append(name, count);

      const track = document.createElement("div");
      track.className = "tracker-category-bar";

      const fill = document.createElement("div");
      fill.className = "tracker-category-bar-fill";
      fill.style.width = `${(trackerSet.size / maximum) * 100}%`;

      track.appendChild(fill);
      row.append(heading, track);
      trackerCategoryBreakdown.appendChild(row);
    });
  }

  const scannedAt = result.scannedAt
    ? new Date(result.scannedAt).toLocaleString()
    : "Unknown";

  trackerAnalysisMessage.textContent =
    `Analysis completed: ${scannedAt}. ` +
    `${result.totalApps ?? apps.length} applications examined.`;

  try {
    localStorage.setItem(TRACKER_CACHE_KEY, JSON.stringify(result));
  } catch (error) {
    console.warn("Unable to cache tracker analysis:", error);
  }
}

async function scanInstalledAppTrackers() {
  if (trackerScanInProgress) return;

  if (!trackerAppsLoaded) {
    await loadTrackerApps();
  }

  if (trackerSelectedPackages.size === 0) {
    trackerAnalysisMessage.textContent =
      "Select at least one application to begin scanning.";
    return;
  }

  trackerScanInProgress = true;
  rescanTrackersButton.disabled = true;
  cancelTrackerScanButton.disabled = false;

  trackerScanProgress.hidden = false;
  trackerScanProgressBar.value = 0;

  const selectedPackages = [...trackerSelectedPackages];

  trackerScanProgressText.textContent = `0 / ${selectedPackages.length} applications`;
  trackerAnalysisMessage.textContent = "Scanning selected applications...";

  try {
    const result = await AppPermission.scanAppTrackers({
      packages: selectedPackages,
    });

    if (result.cancelled) {
      trackerAnalysisMessage.textContent =
        "Scan cancelled. Previous results have been preserved.";
      return;
    }

    renderTrackerAnalysis(result);

    trackerAnalysisMessage.textContent = "Tracker analysis completed.";
  } catch (error) {
    trackerAnalysisMessage.textContent =
      "Unable to analyze the selected applications. Previous results are preserved.";

    console.error("Tracker Analysis error:", error);
  } finally {
    trackerScanInProgress = false;
    rescanTrackersButton.disabled = false;
    cancelTrackerScanButton.disabled = false;
    trackerScanProgress.hidden = true;
  }
}

async function loadTrackerAnalysis() {
  await loadTrackerApps();

  if (trackerAnalysisCache) {
    return;
  }

  try {
    const cached = localStorage.getItem(TRACKER_CACHE_KEY);

    if (cached) {
      const result = JSON.parse(cached);

      if (Array.isArray(result.apps)) {
        renderTrackerAnalysis(result);
        return;
      }
    }
  } catch (error) {
    console.warn("Unable to read tracker analysis cache:", error);
  }

  trackerAnalysisMessage.textContent =
    "Select applications and press Scan Selected Apps to begin.";
}

rescanTrackersButton.addEventListener("click", scanInstalledAppTrackers);

async function updateTrackerDatabase() {
  updateTrackerDatabaseButton.disabled = true;
  rescanTrackersButton.disabled = true;

  trackerAnalysisMessage.textContent =
    "Downloading the latest tracker database...";

  try {
    const result = await AppPermission.updateTrackerDatabase();

    trackerAnalysisCache = null;
    localStorage.removeItem(TRACKER_CACHE_KEY);

    trackerAnalysisMessage.textContent = `Database updated successfully (${result.trackerCount} trackers). Starting a new analysis...`;

    await scanInstalledAppTrackers();
  } catch (error) {
    trackerAnalysisMessage.textContent =
      "Unable to update the tracker database. The existing database remains available.";

    console.error("Tracker database update error:", error);
  } finally {
    updateTrackerDatabaseButton.disabled = false;
    rescanTrackersButton.disabled = false;
  }
}

updateTrackerDatabaseButton.addEventListener("click", updateTrackerDatabase);

includeSystemApps.addEventListener("change", renderAppInventory);
scanAppsButton.addEventListener("click", loadInstalledApps);

async function saveAppInventory(content, fileName, mimeType) {
  try {
    const prepared = await AppPermission.prepareInventoryFile({
      content,
    });

    await AppPermission.saveInventoryFile({
      tempFileName: prepared.tempFileName,
      fileName,
      mimeType,
    });
  } catch (error) {
    appInventoryMessage.textContent = "Unable to save the inventory file.";
    console.error("Export error:", error);
  }
}

exportAppsJsonButton.addEventListener("click", () => {
  const appsToExport = installedApps.filter(
    (app) => includeSystemApps.checked || !app.isSystemApp,
  );
  const content = JSON.stringify(appsToExport, null, 2);

  saveAppInventory(
    content,
    "privacy-pocket-app-inventory.json",
    "application/json",
  );
});

exportAppsTxtButton.addEventListener("click", () => {
  const appsToExport = installedApps.filter(
    (app) => includeSystemApps.checked || !app.isSystemApp,
  );

  const content = appsToExport
    .map((app) =>
      [
        app.appName,
        `Package: ${app.packageName}`,
        `Version: ${app.versionName}`,
        `Source: ${app.installSource}`,
        "",
      ].join("\n"),
    )
    .join("\n");

  saveAppInventory(content, "privacy-pocket-app-inventory.txt", "text/plain");
});

function extractPrivacyPolicyText(content, contentType = "text/plain") {
  if (!content || typeof content !== "string") {
    return "";
  }

  if (contentType.toLowerCase().includes("html")) {
    const parser = new DOMParser();
    const documentContent = parser.parseFromString(content, "text/html");

    documentContent
      .querySelectorAll(
        "script, style, noscript, nav, header, footer, iframe, svg, form",
      )
      .forEach((element) => element.remove());

    const blockElements = [
      "address",
      "article",
      "aside",
      "blockquote",
      "br",
      "dd",
      "div",
      "dl",
      "dt",
      "fieldset",
      "figcaption",
      "figure",
      "footer",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "hr",
      "li",
      "main",
      "ol",
      "p",
      "pre",
      "section",
      "table",
      "tbody",
      "td",
      "th",
      "tr",
      "ul",
    ];

    blockElements.forEach((tag) => {
      documentContent.querySelectorAll(tag).forEach((element) => {
        element.insertAdjacentText("beforebegin", "\n");
        element.insertAdjacentText("afterend", "\n");
      });
    });

    return (documentContent.body?.textContent || "")
      .replace(/[ \t]+/g, " ")
      .replace(/ *\n */g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  return content
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const privacyPolicyRules = [
  {
    id: "collection",
    title: "Data collection",
    description: "Information the policy says may be collected.",
    patterns: [
      /\bcollect(?:s|ed|ing)?\b/i,
      /\bgather(?:s|ed|ing)?\b/i,
      /\bpersonal information\b/i,
      /\bpersonal data\b/i,
      /\bdevice information\b/i,
    ],
    weight: 2,
  },
  {
    id: "sensitive",
    title: "Sensitive information",
    description:
      "References to location, contacts, health, or other sensitive data.",
    patterns: [
      /\bprecise location\b/i,
      /\bgeolocation\b/i,
      /\bcontacts?\b/i,
      /\bhealth (?:data|information|records)\b/i,
      /\bbiometric(?:s| data)?\b/i,
      /\bfinancial information\b/i,
      /\bpayment information\b/i,
      /\bmessages and call logs\b/i,
    ],
    weight: 3,
  },
  {
    id: "sharing",
    title: "Data sharing",
    description:
      "Disclosure of information to other organizations or service providers.",
    patterns: [
      /\bshare(?:s|d|ing)?\b/i,
      /\bthird[- ]part(?:y|ies)\b/i,
      /\bservice providers?\b/i,
      /\bpartners?\b/i,
      /\bdisclos(?:e|es|ed|ure)\b/i,
    ],
    weight: 2,
  },
  {
    id: "advertising",
    title: "Advertising and tracking",
    description:
      "References to advertising, analytics, identifiers, or tracking technologies.",
    patterns: [
      /\badvertis(?:e|ing|ers)\b/i,
      /\btargeted ads?\b/i,
      /\bpersonalized ads?\b/i,
      /\btracking technolog(?:y|ies)\b/i,
      /\banalytics\b/i,
      /\badvertising id(?:entifier)?\b/i,
      /\bcookies\b/i,
    ],
    weight: 3,
  },
  {
    id: "retention",
    title: "Data retention",
    description: "How long collected information may be stored.",
    patterns: [
      /\bretain(?:s|ed|ing)?\b/i,
      /\bretention period\b/i,
      /\bhow long\b/i,
      /\bstored for\b/i,
      /\bdelete when no longer necessary\b/i,
    ],
    weight: 0,
  },
  {
    id: "deletion",
    title: "Data deletion",
    description: "Whether users can request deletion of their information.",
    patterns: [
      /\bdelet(?:e|es|ed|ion|ing)\b/i,
      /\beras(?:e|ure)\b/i,
      /\bremove personal data\b/i,
      /\baccount closure\b/i,
    ],
    weight: 0,
  },
  {
    id: "security",
    title: "Security measures",
    description:
      "References to encryption and safeguards for stored or transmitted data.",
    patterns: [
      /\bencrypt(?:ion|ed|s)?\b/i,
      /\bsecurity measures\b/i,
      /\bsafeguards?\b/i,
      /\bsecure transmission\b/i,
      /\baccess controls?\b/i,
    ],
    weight: 0,
  },
  {
    id: "rights",
    title: "User privacy rights",
    description:
      "References to access, correction, objection, or other privacy rights.",
    patterns: [
      /\bright to access\b/i,
      /\bright to correct\b/i,
      /\bright to object\b/i,
      /\bopt[- ]out\b/i,
      /\bdata portability\b/i,
      /\bwithdraw consent\b/i,
    ],
    weight: 0,
  },
  {
    id: "transfers",
    title: "International data transfers",
    description:
      "References to storing or transferring information across countries.",
    patterns: [
      /\binternational transfers?\b/i,
      /\boutside (?:your|the) country\b/i,
      /\bcross[- ]border\b/i,
      /\bother countries\b/i,
      /\btransferred to (?:another|other) countr(?:y|ies)\b/i,
    ],
    weight: 1,
  },
];

function analyzePrivacyPolicy(content) {
  const text = extractPrivacyPolicyText(content);

  if (text.length < 100) {
    throw new Error(
      "The policy text is too short to analyze. Please provide a longer document.",
    );
  }

  const findings = privacyPolicyRules.map((rule) => {
    const matches = [];

    for (const pattern of rule.patterns) {
      const match = pattern.exec(text);

      if (match) {
        const contextBefore = 180;
        const contextAfter = 120;

        const matchStart = match.index;
        const matchEnd = match.index + match[0].length;

        let start = Math.max(0, matchStart - contextBefore);
        let end = Math.min(text.length, matchEnd + contextAfter);

        const precedingText = text.slice(start, matchStart);
        const sentenceBreaks = [...precedingText.matchAll(/[.!?]\s+|\n+/g)];

        if (sentenceBreaks.length > 0) {
          const lastBreak = sentenceBreaks[sentenceBreaks.length - 1];
          start += lastBreak.index + lastBreak[0].length;
        } else if (start > 0) {
          const paragraphBreak = text.lastIndexOf("\n", matchStart);

          if (paragraphBreak >= start) {
            start = paragraphBreak + 1;
          } else {
            const wordBoundary = text.indexOf(" ", start);

            if (wordBoundary !== -1 && wordBoundary < matchStart) {
              start = wordBoundary + 1;
            }
          }
        }

        const followingText = text.slice(matchEnd, end);
        const nextSentence = followingText.search(/[.!?](?:\s|$)|\n/);

        if (nextSentence !== -1) {
          end = matchEnd + nextSentence + 1;
        } else if (end < text.length) {
          const wordBoundary = text.lastIndexOf(" ", end);

          if (wordBoundary > matchEnd) {
            end = wordBoundary;
          }
        }

        const excerpt = text.slice(start, end).replace(/\s+/g, " ").trim();

        matches.push(excerpt);
      }
    }

    return {
      id: rule.id,
      title: rule.title,
      description: rule.description,
      found: matches.length > 0,
      evidence: [...new Set(matches)].slice(0, 3),
    };
  });

  const byId = Object.fromEntries(
    findings.map((finding) => [finding.id, finding]),
  );

  const dataPracticeIds = ["collection", "sensitive", "sharing", "advertising"];

  const transparencyIds = [
    "retention",
    "deletion",
    "security",
    "rights",
    "transfers",
  ];

  const dataPracticeCount = dataPracticeIds.filter(
    (id) => byId[id].found,
  ).length;

  const transparencyCount = transparencyIds.filter(
    (id) => byId[id].found,
  ).length;

  let transparency = "Limited";

  if (transparencyCount >= 4) {
    transparency = "More disclosures detected";
  } else if (transparencyCount >= 2) {
    transparency = "Some disclosures detected";
  }

  const missingDisclosures = transparencyIds
    .filter((id) => !byId[id].found)
    .map((id) => byId[id].title);

  return {
    textLength: text.length,
    findings,
    dataPracticeCount,
    dataPracticeTotal: dataPracticeIds.length,
    transparency,
    transparencyCount,
    transparencyTotal: transparencyIds.length,
    missingDisclosures,
  };
}

function renderPrivacyPolicyResults(analysis) {
  privacyPolicySummary.replaceChildren();
  privacyPolicyFindings.replaceChildren();

  const overview = document.createElement("div");
  overview.className = "privacy-policy-overview";

  const metrics = [
    {
      title: "Data-practice indicators",
      value: `${analysis.dataPracticeCount}/${analysis.dataPracticeTotal}`,
      description: "Categories with matching policy text",
    },
    {
      title: "Transparency disclosures",
      value: `${analysis.transparencyCount}/${analysis.transparencyTotal}`,
      description: analysis.transparency,
    },
  ];

  metrics.forEach((metric) => {
    const card = document.createElement("div");
    card.className = "privacy-policy-metric";

    const title = document.createElement("h4");
    title.textContent = metric.title;

    const value = document.createElement("strong");
    value.textContent = metric.value;

    const description = document.createElement("p");
    description.textContent = metric.description;

    card.append(title, value, description);
    overview.appendChild(card);
  });

  privacyPolicySummary.appendChild(overview);

  const limitation = document.createElement("p");
  limitation.className = "privacy-policy-limitation";
  limitation.textContent =
    "These results are based on keyword matching. They do not measure how much data an app collects or verify its actual behavior. Context and negations may be misinterpreted.";

  privacyPolicySummary.appendChild(limitation);

  const findingsHeading = document.createElement("h4");
  findingsHeading.className = "privacy-policy-section-heading";
  findingsHeading.textContent = "Detailed findings";
  privacyPolicyFindings.appendChild(findingsHeading);

  analysis.findings.forEach((finding) => {
    const card = document.createElement("article");
    card.className = "privacy-policy-finding";

    const header = document.createElement("div");
    header.className = "privacy-policy-finding-header";

    const heading = document.createElement("h4");
    heading.textContent = finding.title;

    const status = document.createElement("span");
    status.className = finding.found
      ? "privacy-policy-status detected"
      : "privacy-policy-status unknown";
    status.textContent = finding.found ? "Mention detected" : "Not detected";

    header.append(heading, status);

    const description = document.createElement("p");
    description.textContent = finding.description;

    card.append(header, description);

    if (finding.evidence.length > 0) {
      const evidenceHeading = document.createElement("h5");
      evidenceHeading.textContent = "Matching policy excerpts";
      card.appendChild(evidenceHeading);

      finding.evidence.forEach((excerpt) => {
        const quote = document.createElement("blockquote");
        quote.textContent = `“${excerpt}”`;
        card.appendChild(quote);
      });
    }

    privacyPolicyFindings.appendChild(card);
  });

  const missingSection = document.createElement("section");
  missingSection.className = "privacy-policy-missing";

  const missingHeading = document.createElement("h4");
  missingHeading.textContent = "Disclosure gaps";

  const missingDescription = document.createElement("p");
  missingDescription.textContent =
    "The following topics had no matching keywords. This does not prove that the information is absent from the full policy.";

  missingSection.append(missingHeading, missingDescription);

  if (analysis.missingDisclosures.length > 0) {
    const missingList = document.createElement("ul");

    analysis.missingDisclosures.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      missingList.appendChild(listItem);
    });

    missingSection.appendChild(missingList);
  } else {
    const completeMessage = document.createElement("p");
    completeMessage.textContent =
      "All tracked disclosure topics had at least one keyword match.";
    missingSection.appendChild(completeMessage);
  }

  privacyPolicyFindings.appendChild(missingSection);

  privacyPolicyResults.hidden = false;
}

async function downloadPrivacyPolicyFile(content, filename, mimeType) {
  try {
    privacyPolicyStatus.textContent = "Preparing report for saving...";

    const prepared = await AppPermission.prepareInventoryFile({
      content,
    });

    await AppPermission.saveInventoryFile({
      tempFileName: prepared.tempFileName,
      fileName: filename,
      mimeType,
    });

    privacyPolicyStatus.textContent = "Report saved successfully.";
  } catch (error) {
    console.error("Privacy policy export error:", error);

    privacyPolicyStatus.textContent =
      error.message || "Unable to save the report.";
  }
}

function buildPrivacyPolicyTextReport(analysis) {
  const lines = [
    "PRIVACY POCKET — PRIVACY POLICY ANALYSIS",
    "",
    `Source: ${analysis.sourceType}`,
    analysis.sourceUrl ? `URL: ${analysis.sourceUrl}` : "",
    `Analysis date: ${analysis.analyzedAt}`,
    `Policy text length: ${analysis.textLength} characters`,
    "",
    "OVERVIEW",
    `Data practice indicators: ${analysis.dataPracticeCount}/4`,
    `Transparency disclosures: ${analysis.transparencyCount}/5`,
    `Transparency assessment: ${analysis.transparency}`,
    "",
    "FINDINGS",
  ];

  analysis.findings.forEach((finding) => {
    lines.push(
      "",
      finding.title,
      finding.description,
      `Status: ${
        finding.evidence?.length
          ? "Matching text detected"
          : "No matching text detected"
      }`,
    );

    (finding.evidence || []).forEach((excerpt) => {
      lines.push(`  - "${excerpt}"`);
    });
  });

  lines.push("", "DISCLOSURES NOT DETECTED");

  analysis.missingDisclosures.forEach((item) => {
    lines.push(`- ${item}`);
  });

  lines.push(
    "",
    "IMPORTANT LIMITATIONS",
    "This report uses local keyword matching. It may miss relevant statements or misinterpret context and negations.",
    "A mention in a policy does not prove that an app performs that practice.",
    "A missing disclosure does not prove that the app does not perform that practice.",
    "This analysis does not verify actual app behavior.",
  );

  return lines.filter((line) => line !== "").join("\n");
}

downloadPrivacyPolicyReportButton.addEventListener("click", () => {
  if (!latestPrivacyPolicyAnalysis) return;

  const date = new Date().toISOString().slice(0, 10);
  const report = buildPrivacyPolicyTextReport(latestPrivacyPolicyAnalysis);

  downloadPrivacyPolicyFile(
    report,
    `privacy-policy-report-${date}.txt`,
    "text/plain;charset=utf-8",
  );
});

exportPrivacyPolicyJsonButton.addEventListener("click", () => {
  if (!latestPrivacyPolicyAnalysis) return;

  const date = new Date().toISOString().slice(0, 10);

  downloadPrivacyPolicyFile(
    JSON.stringify(latestPrivacyPolicyAnalysis, null, 2),
    `privacy-policy-analysis-${date}.json`,
    "application/json;charset=utf-8",
  );
});

resetPrivacyPolicyAnalysisButton.addEventListener("click", () => {
  latestPrivacyPolicyAnalysis = null;
  privacyPolicyUrl.value = "";
  privacyPolicyText.value = "";
  privacyPolicyStatus.textContent = "";
  privacyPolicyResults.hidden = true;
});

analyzePrivacyPolicyTextButton.addEventListener("click", () => {
  const policyText = privacyPolicyText.value.trim();

  privacyPolicyStatus.textContent = "";
  privacyPolicyResults.hidden = true;

  try {
    if (!policyText) {
      throw new Error("Please paste a privacy policy first.");
    }

    const analysis = analyzePrivacyPolicy(policyText);

    latestPrivacyPolicyAnalysis = {
      ...analysis,
      sourceType: "Pasted text",
      sourceUrl: "",
      analyzedAt: new Date().toISOString(),
    };

    renderPrivacyPolicyResults(latestPrivacyPolicyAnalysis);

    privacyPolicyStatus.textContent =
      "Policy analysis completed locally. No policy text was uploaded.";
  } catch (error) {
    privacyPolicyStatus.textContent =
      error.message || "Unable to analyze this policy.";
  }
});

analyzePrivacyPolicyUrlButton.addEventListener("click", async () => {
  const url = privacyPolicyUrl.value.trim();

  privacyPolicyStatus.textContent = "";
  privacyPolicyResults.hidden = true;

  if (!url) {
    privacyPolicyStatus.textContent = "Please enter a privacy policy URL.";
    return;
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(url);
  } catch {
    privacyPolicyStatus.textContent = "Please enter a valid URL.";
    return;
  }

  if (parsedUrl.protocol !== "https:") {
    privacyPolicyStatus.textContent = "Only HTTPS policy URLs are supported.";
    return;
  }

  analyzePrivacyPolicyUrlButton.disabled = true;
  privacyPolicyStatus.textContent = "Downloading privacy policy...";

  try {
    const response = await AppPermission.fetchPrivacyPolicy({
      url: parsedUrl.href,
    });

    const policyText = extractPrivacyPolicyText(
      response.content,
      response.contentType,
    );

    const analysis = analyzePrivacyPolicy(policyText);

    latestPrivacyPolicyAnalysis = {
      ...analysis,
      sourceType: "Downloaded URL",
      sourceUrl: response.finalUrl || url,
      analyzedAt: new Date().toISOString(),
    };

    renderPrivacyPolicyResults(latestPrivacyPolicyAnalysis);

    privacyPolicyStatus.textContent =
      "Policy downloaded and analyzed locally. The policy text was not uploaded to an analysis service.";
  } catch (error) {
    console.error("Privacy policy analysis error:", error);

    privacyPolicyStatus.textContent =
      error.message || "Unable to retrieve or analyze this policy.";
  } finally {
    analyzePrivacyPolicyUrlButton.disabled = false;
  }
});

// Update displayed password length
passwordLength.addEventListener("input", () => {
  lengthValue.textContent = passwordLength.value;
});

// Generate an unbiased secure random integer
function secureRandomInt(max) {
  const limit = range - (range % max);
  let value;

  do {
    crypto.getRandomValues(randomValues);
    value = randomValues[0];
  } while (value >= limit);

  return value % max;
}

// Securely shuffle an array
function secureShuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}

// Generate password
function generatePassword() {
  const categories = [];

  if (document.getElementById("uppercase").checked) {
    categories.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  }

  if (document.getElementById("lowercase").checked) {
    categories.push("abcdefghijklmnopqrstuvwxyz");
  }

  if (document.getElementById("numbers").checked) {
    categories.push("0123456789");
  }

  if (document.getElementById("symbols").checked) {
    categories.push("!@#$%^&*()-_=+[]{}");
  }

  const length = Number(passwordLength.value);

  if (categories.length === 0) {
    passwordMessage.textContent = "Select at least one character category.";
    passwordOutput.value = "";
    return;
  }

  if (length < categories.length) {
    passwordMessage.textContent =
      "Password length is too short for the selected categories.";
    return;
  }

  // Include at least one character from every selected category
  const passwordCharacters = categories.map((category) => {
    return category[secureRandomInt(category.length)];
  });

  const allCharacters = categories.join("");

  // Fill the remaining password positions
  while (passwordCharacters.length < length) {
    passwordCharacters.push(
      allCharacters[secureRandomInt(allCharacters.length)],
    );
  }

  // Randomize character positions
  secureShuffle(passwordCharacters);

  passwordOutput.value = passwordCharacters.join("");
  passwordMessage.textContent = "Password generated successfully.";
}

// Generate button
generateButton.addEventListener("click", generatePassword);

// Copy button
copyButton.addEventListener("click", async () => {
  const password = passwordOutput.value;

  if (!password) {
    passwordMessage.textContent = "Generate a password first.";
    return;
  }

  try {
    await navigator.clipboard.writeText(password);
    passwordMessage.textContent = "Password copied to clipboard.";
  } catch {
    passwordOutput.focus();
    passwordOutput.select();

    passwordMessage.textContent =
      "Automatic copying unavailable. Select and copy the password manually.";
  }
});

// Show or hide the generated password
togglePassword.addEventListener("click", () => {
  const isHidden = passwordOutput.type === "password";

  passwordOutput.type = isHidden ? "text" : "password";
  togglePassword.textContent = isHidden ? "Hide" : "Show";
  togglePassword.setAttribute("aria-pressed", String(isHidden));
});

// Estimate password strength from the selected settings
function updatePasswordStrength() {
  const length = Number(passwordLength.value);

  let poolSize = 0;

  if (document.getElementById("uppercase").checked) {
    poolSize += 26;
  }

  if (document.getElementById("lowercase").checked) {
    poolSize += 26;
  }

  if (document.getElementById("numbers").checked) {
    poolSize += 10;
  }

  if (document.getElementById("symbols").checked) {
    poolSize += 18;
  }

  if (poolSize === 0) {
    strengthMeter.value = 0;
    strengthLabel.textContent = "Unavailable";
    strengthDetails.textContent = "Select a character category.";
    return;
  }

  // This is a rough estimate, not a formal security measurement.
  const estimatedBits = length * Math.log2(poolSize);

  let score;
  let label;

  if (estimatedBits < 40) {
    score = 1;
    label = "Weak";
  } else if (estimatedBits < 60) {
    score = 2;
    label = "Fair";
  } else if (estimatedBits < 80) {
    score = 3;
    label = "Good";
  } else {
    score = 4;
    label = "Strong";
  }

  strengthMeter.value = score;
  strengthLabel.textContent = label;

  strengthDetails.textContent = `Approximately ${Math.floor(
    estimatedBits,
  )} bits based on your settings.`;
}

// Update estimate when settings change
passwordLength.addEventListener("input", updatePasswordStrength);

["uppercase", "lowercase", "numbers", "symbols"].forEach((id) => {
  document
    .getElementById(id)
    .addEventListener("change", updatePasswordStrength);
});

// Show initial estimate
updatePasswordStrength();

// Calculate SHA-256
async function calculateSHA256() {
  const text = hashInput.value;

  if (!text) {
    hashMessage.textContent = "Please enter some text.";
    hashOutput.value = "";
    return;
  }

  if (!crypto.subtle) {
    hashMessage.textContent =
      "Web Crypto API is unavailable in this environment.";
    return;
  }

  try {
    const encodedText = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest("SHA-256", encodedText);
    const hashArray = Array.from(new Uint8Array(hashBuffer));

    const hashHex = hashArray
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    hashOutput.value = hashHex;
    hashMessage.textContent = "SHA-256 calculated successfully.";
  } catch (error) {
    hashMessage.textContent = "Unable to calculate the hash.";
    console.error(error);
  }
}

// Calculate button
hashButton.addEventListener("click", calculateSHA256);

// Copy hash
copyHashButton.addEventListener("click", async () => {
  if (!hashOutput.value) {
    hashMessage.textContent = "Calculate a hash first.";
    return;
  }

  try {
    await navigator.clipboard.writeText(hashOutput.value);

    hashMessage.textContent = "Hash copied to clipboard.";
  } catch {
    hashOutput.focus();
    hashOutput.select();

    hashMessage.textContent =
      "Automatic copying unavailable. Copy the selected hash manually.";
  }
});

// Clear fields
clearHashButton.addEventListener("click", () => {
  hashInput.value = "";
  hashOutput.value = "";
  hashMessage.textContent = "";
});

// Base64
// Base64 Encoder / Decoder

const base64Tool = document.getElementById("base64Tool");
const base64Panel = document.getElementById("base64Panel");

const base64Input = document.getElementById("base64Input");
const base64Output = document.getElementById("base64Output");

const encodeButton = document.getElementById("encodeButton");
const decodeButton = document.getElementById("decodeButton");
const copyBase64Button = document.getElementById("copyBase64Button");
const clearBase64Button = document.getElementById("clearBase64Button");

const base64Message = document.getElementById("base64Message");

// Open Base64 tool

// Encode text to Base64 (supports Unicode)
function encodeBase64() {
  const text = base64Input.value;

  try {
    const bytes = new TextEncoder().encode(text);

    let binary = "";

    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });

    base64Output.value = btoa(binary);

    base64Message.textContent = "Text encoded successfully.";
  } catch (error) {
    base64Message.textContent = "Unable to encode the text.";
    console.error(error);
  }
}

// Decode Base64 to text (supports Unicode)
function decodeBase64() {
  const encodedText = base64Input.value.trim();

  if (!encodedText) {
    base64Message.textContent = "Please enter some Base64 text.";
    base64Output.value = "";
    return;
  }

  try {
    const binary = atob(encodedText);

    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0),
    );

    const decodedText = new TextDecoder("utf-8", {
      fatal: true,
    }).decode(bytes);

    base64Output.value = decodedText;

    base64Message.textContent = "Base64 decoded successfully.";
  } catch {
    base64Output.value = "";
    base64Message.textContent = "Invalid Base64 or invalid UTF-8 text.";
  }
}

encodeButton.addEventListener("click", encodeBase64);
decodeButton.addEventListener("click", decodeBase64);

// Copy result
copyBase64Button.addEventListener("click", async () => {
  if (!base64Output.value) {
    base64Message.textContent = "There is no result to copy.";
    return;
  }

  try {
    await navigator.clipboard.writeText(base64Output.value);
    base64Message.textContent = "Result copied to clipboard.";
  } catch {
    base64Output.focus();
    base64Output.select();

    base64Message.textContent =
      "Automatic copying unavailable. Copy the selected result manually.";
  }
});

// Clear fields
clearBase64Button.addEventListener("click", () => {
  base64Input.value = "";
  base64Output.value = "";
  base64Message.textContent = "";
});

// URL Encoder / Decoder

// Encode URL component
function encodeUrl() {
  const text = urlInput.value;

  if (!text) {
    urlMessage.textContent = "Please enter some text.";
    urlOutput.value = "";
    return;
  }

  try {
    urlOutput.value = encodeURIComponent(text);
    urlMessage.textContent = "URL component encoded successfully.";
  } catch (error) {
    urlMessage.textContent = "Unable to encode the input.";
    console.error(error);
  }
}

// Decode URL component
function decodeUrl() {
  const text = urlInput.value;

  if (!text) {
    urlMessage.textContent = "Please enter some encoded text.";
    urlOutput.value = "";
    return;
  }

  try {
    urlOutput.value = decodeURIComponent(text);
    urlMessage.textContent = "URL component decoded successfully.";
  } catch {
    urlOutput.value = "";
    urlMessage.textContent = "Invalid URL encoding. Please check your input.";
  }
}

urlEncodeButton.addEventListener("click", encodeUrl);
urlDecodeButton.addEventListener("click", decodeUrl);

// Copy result
copyUrlButton.addEventListener("click", async () => {
  if (!urlOutput.value) {
    urlMessage.textContent = "There is no result to copy.";
    return;
  }

  try {
    await navigator.clipboard.writeText(urlOutput.value);
    urlMessage.textContent = "Result copied to clipboard.";
  } catch {
    urlOutput.focus();
    urlOutput.select();

    urlMessage.textContent =
      "Automatic copying unavailable. Copy the selected result manually.";
  }
});

// Clear fields
clearUrlButton.addEventListener("click", () => {
  urlInput.value = "";
  urlOutput.value = "";
  urlMessage.textContent = "";
});

// Link Privacy Inspector

const LINK_HISTORY_KEY = "privacy-pocket-link-history";

const trackingParameters = new Set([
  "fbclid",
  "gclid",
  "dclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "twclid",
  "ttclid",
  "igshid",
  "mc_cid",
  "mc_eid",
  "_hsenc",
  "_hsmi",
  "mkt_tok",
  "vero_id",
  "vero_conv",
  "oly_anon_id",
  "oly_enc_id",
  "s_cid",
  "rb_clickid",
  "wickedid",
  "yclid",
  "srsltid",
  "ref_src",
  "ref_url",
]);

let linkHistory = [];

try {
  const savedHistory = localStorage.getItem(LINK_HISTORY_KEY);
  const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];

  if (Array.isArray(parsedHistory)) {
    linkHistory = parsedHistory;
  }
} catch {
  linkHistory = [];
}

function isTrackingParameter(name) {
  const lowerName = name.toLowerCase();

  return lowerName.startsWith("utm_") || trackingParameters.has(lowerName);
}

function cleanLink() {
  const original = linkInspectorInput.value.trim();

  if (!original) {
    linkInspectorMessage.textContent = "Please enter a link.";
    linkCleaningReport.hidden = true;
    return;
  }

  let url;

  try {
    url = new URL(original);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("Unsupported protocol");
    }
  } catch {
    linkInspectorMessage.textContent =
      "Please enter a valid HTTP or HTTPS link.";
    linkCleaningReport.hidden = true;
    return;
  }

  const removed = [];

  for (const [name, value] of url.searchParams.entries()) {
    if (isTrackingParameter(name)) {
      removed.push({ name, value });
    }
  }

  for (const item of removed) {
    url.searchParams.delete(item.name);
  }

  const cleaned = url.toString();

  originalLinkOutput.value = original;
  cleanedLinkOutput.value = cleaned;
  removedParameterCount.textContent = String(removed.length);

  removedParameterList.replaceChildren();

  if (removed.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No known tracking parameters found.";
    removedParameterList.appendChild(item);
  } else {
    for (const parameter of removed) {
      const item = document.createElement("li");
      item.textContent = `${parameter.name} = ${parameter.value}`;
      removedParameterList.appendChild(item);
    }
  }

  linkCleaningReport.hidden = false;

  linkInspectorMessage.textContent = removed.length
    ? "Tracking parameters removed successfully."
    : "No known tracking parameters found.";

  linkHistory.unshift({
    id: `${Date.now()}-${Math.random()}`,
    date: new Date().toISOString(),
    original,
    cleaned,
    removed,
  });

  linkHistory = linkHistory.slice(0, 50);

  saveLinkHistory();
  renderLinkHistory();
}

function saveLinkHistory() {
  try {
    localStorage.setItem(LINK_HISTORY_KEY, JSON.stringify(linkHistory));
  } catch {
    linkInspectorMessage.textContent =
      "Result created, but local history could not be saved.";
  }
}

cleanLinkButton.addEventListener("click", cleanLink);

function renderLinkHistory() {
  linkHistoryList.replaceChildren();

  if (linkHistory.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No cleaning history yet.";
    linkHistoryList.appendChild(message);
    clearLinkHistoryButton.disabled = true;
    return;
  }

  clearLinkHistoryButton.disabled = false;

  linkHistory.forEach((entry) => {
    const container = document.createElement("details");
    container.className = "link-history-entry";

    const summary = document.createElement("summary");
    const date = new Date(entry.date);

    summary.textContent = `${date.toLocaleString()} — ${
      entry.removed.length
    } parameter(s) removed`;

    const original = document.createElement("p");
    original.textContent = `Original: ${entry.original}`;

    const cleaned = document.createElement("p");
    cleaned.textContent = `Cleaned: ${entry.cleaned}`;

    const removedHeading = document.createElement("p");
    removedHeading.textContent = "Removed parameters:";

    const removedList = document.createElement("ul");

    if (entry.removed.length === 0) {
      const item = document.createElement("li");
      item.textContent = "None";
      removedList.appendChild(item);
    } else {
      entry.removed.forEach((parameter) => {
        const item = document.createElement("li");
        item.textContent = `${parameter.name} = ${parameter.value}`;
        removedList.appendChild(item);
      });
    }

    const actions = document.createElement("div");
    actions.className = "link-history-actions";

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy Cleaned Link";

    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(entry.cleaned);
        linkInspectorMessage.textContent = "Cleaned link copied.";
      } catch {
        linkInspectorMessage.textContent =
          "Automatic copying unavailable. Copy the link from the history entry manually.";
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      linkHistory = linkHistory.filter((item) => item.id !== entry.id);

      saveLinkHistory();
      renderLinkHistory();
    });

    actions.append(copyButton, deleteButton);

    container.append(
      summary,
      original,
      cleaned,
      removedHeading,
      removedList,
      actions,
    );

    linkHistoryList.appendChild(container);
  });
}

copyCleanedLinkButton.addEventListener("click", async () => {
  if (!cleanedLinkOutput.value) {
    linkInspectorMessage.textContent = "There is no cleaned link to copy.";
    return;
  }

  try {
    await navigator.clipboard.writeText(cleanedLinkOutput.value);
    linkInspectorMessage.textContent = "Cleaned link copied to clipboard.";
  } catch {
    cleanedLinkOutput.focus();
    cleanedLinkOutput.select();

    linkInspectorMessage.textContent =
      "Automatic copying unavailable. Copy the selected link manually.";
  }
});

clearLinkHistoryButton.addEventListener("click", () => {
  linkHistory = [];
  saveLinkHistory();
  renderLinkHistory();
});

renderLinkHistory();

// Check for Privacy Pocket updates
const appVersionElement = document.getElementById("app-version");

async function loadInstalledAppVersion() {
  const result = await AppPermission.getAppVersion();
  const version = result.version;

  appVersionElement.textContent = `Version: ${version}`;

  return version;
}

loadInstalledAppVersion().catch((error) => {
  appVersionElement.textContent = "Version: Unavailable";
  console.error("Unable to retrieve app version:", error);
});
const RELEASES_API =
  "https://api.github.com/repos/habitant5830/Privacy-Pocket/releases/latest";

const updateButton = document.getElementById("check-updates-btn");
const updateStatus = document.getElementById("update-status");
const releaseNotes = document.getElementById("release-notes");
const releaseStatusLabel = document.getElementById("release-status-label");
const releaseVersion = document.getElementById("release-version");
const releaseDate = document.getElementById("release-date");
const releaseNotesBody = document.getElementById("release-notes-body");
const releaseGithubLink = document.getElementById("release-github-link");

function compareVersions(current, latest) {
  const a = current.replace(/^v/i, "").split(".").map(Number);
  const b = latest.replace(/^v/i, "").split(".").map(Number);

  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const difference = (b[i] || 0) - (a[i] || 0);
    if (difference !== 0) return difference;
  }

  return 0;
}

function renderReleaseNotes(markdown) {
  releaseNotesBody.replaceChildren();

  const lines = (markdown || "No release notes provided.")
    .replace(/\r\n/g, "\n")
    .split("\n");

  let currentList = null;

  function addInlineText(parent, value) {
    const pattern = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;
    let lastIndex = 0;
    let match;

    while ((match = pattern.exec(value)) !== null) {
      parent.appendChild(
        document.createTextNode(value.slice(lastIndex, match.index)),
      );

      const link = document.createElement("a");
      link.textContent = match[1];
      link.href = match[2];
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      parent.appendChild(link);

      lastIndex = pattern.lastIndex;
    }

    parent.appendChild(document.createTextNode(value.slice(lastIndex)));
  }

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed) {
      currentList = null;
      return;
    }

    const heading = trimmed.match(/^(#{1,3})\s+(.+)$/);

    if (heading) {
      currentList = null;
      const element = document.createElement(`h${heading[1].length + 1}`);
      addInlineText(element, heading[2]);
      releaseNotesBody.appendChild(element);
      return;
    }

    const listItem = trimmed.match(/^[-*+]\s+(.+)$/);

    if (listItem) {
      if (!currentList) {
        currentList = document.createElement("ul");
        releaseNotesBody.appendChild(currentList);
      }

      const item = document.createElement("li");
      addInlineText(item, listItem[1]);
      currentList.appendChild(item);
      return;
    }

    currentList = null;

    const paragraph = document.createElement("p");
    addInlineText(paragraph, trimmed);
    releaseNotesBody.appendChild(paragraph);
  });
}

updateButton.addEventListener("click", async () => {
  updateButton.disabled = true;
  releaseNotes.hidden = true;
  updateStatus.dataset.state = "loading";
  updateStatus.textContent = "Checking GitHub for the latest release...";

  try {
    const currentVersion = await loadInstalledAppVersion();

    const response = await fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? "No published releases were found on GitHub."
          : `GitHub returned an error (${response.status}). Please try again later.`,
      );
    }

    const release = await response.json();

    if (
      release.draft ||
      release.prerelease ||
      !release.tag_name ||
      !release.html_url
    ) {
      throw new Error("No valid stable release information is available.");
    }

    const latestVersion = release.tag_name;
    const comparison = compareVersions(currentVersion, latestVersion);

    releaseVersion.textContent = latestVersion;
    releaseDate.textContent = release.published_at
      ? `Released ${new Date(release.published_at).toLocaleDateString()}`
      : "Publication date unavailable";

    releaseStatusLabel.textContent =
      comparison > 0 ? "NEW UPDATE AVAILABLE" : "LATEST RELEASE";

    releaseGithubLink.href = release.html_url;

    renderReleaseNotes(release.body);

    releaseNotes.hidden = false;

    if (comparison > 0) {
      updateStatus.dataset.state = "available";
      updateStatus.textContent = `A new version is available! Your version: ${currentVersion}. Latest version: ${latestVersion}.`;
    } else if (comparison === 0) {
      updateStatus.dataset.state = "current";
      updateStatus.textContent = `You're up to date. You're using ${currentVersion}, the latest version.`;
    } else {
      updateStatus.dataset.state = "current";
      updateStatus.textContent = `Your installed version (${currentVersion}) is newer than the latest published release (${latestVersion}).`;
    }
  } catch (error) {
    updateStatus.dataset.state = "error";
    updateStatus.textContent =
      error.message || "Unable to check for updates. Please try again.";
  } finally {
    updateButton.disabled = false;
  }
});

// Appearance theme selector
const availableThemes = [
  "midnight-indigo",
  "ocean-breeze",
  "sage-garden",
  "terracotta",
  "rose-quartz",
  "arctic-sky",
  "amethyst-bloom",
  "champagne",
];

const themeOptions = document.querySelectorAll("[data-theme-choice]");

function applyTheme(theme) {
  if (!availableThemes.includes(theme)) return;

  document.documentElement.dataset.theme = theme;
  localStorage.setItem("privacy-pocket-theme", theme);

  themeOptions.forEach((option) => {
    const selected = option.dataset.themeChoice === theme;
    option.setAttribute("aria-pressed", String(selected));
  });
}

// Restore saved theme, or use Midnight Indigo by default
const savedTheme = localStorage.getItem("privacy-pocket-theme");
applyTheme(
  availableThemes.includes(savedTheme) ? savedTheme : "midnight-indigo",
);

// Handle theme selection
themeOptions.forEach((option) => {
  option.addEventListener("click", () => {
    applyTheme(option.dataset.themeChoice);
  });
});

// App navigation

const toolPanels = [
  passwordPanel,
  sha256Panel,
  base64Panel,
  urlPanel,
  linkInspectorPanel,
  qrPreviewPanel,
  appUsagePanel,
  privacyOverviewPanel,
  aboutPanel,
  appearancePanel,
];

function openTool(selectedPanel) {
  // Close every tool panel first
  toolPanels.forEach((panel) => {
    panel.hidden = true;
  });

  // Open the selected tool
  selectedPanel.hidden = false;

  // Hide the home screen
  document.body.classList.add("tool-open");

  selectedPanel.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function goHome() {
  // Close all tool panels
  toolPanels.forEach((panel) => {
    panel.hidden = true;
  });

  // Restore the home screen
  document.body.classList.remove("tool-open");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Connect tool cards
passwordTool.addEventListener("click", () => {
  openTool(passwordPanel);
});

sha256Tool.addEventListener("click", () => {
  openTool(sha256Panel);
});

base64Tool.addEventListener("click", () => {
  openTool(base64Panel);
});

urlTool.addEventListener("click", () => {
  openTool(urlPanel);
});

// Open About screen
aboutTool.addEventListener("click", () => {
  openTool(aboutPanel);
});

appearanceTool.addEventListener("click", () => {
  openTool(appearancePanel);
});

linkInspectorTool.addEventListener("click", () => {
  openTool(linkInspectorPanel);
});

qrPreviewTool.addEventListener("click", () => {
  openTool(qrPreviewPanel);
});

appUsageTool.addEventListener("click", async () => {
  openTool(appUsagePanel);
  await syncUsageLimits();
  await checkAccessibilityServiceStatus();
  await loadUsageTimerApps();
  await checkUsageAccess();
});

privacyOverviewTool.addEventListener("click", () => {
  openTool(privacyOverviewPanel);
});

document.addEventListener("click", async (event) => {
  const menuButton = event.target.closest("[data-privacy-screen]");

  if (menuButton && privacyOverviewPanel.contains(menuButton)) {
    const screenId = menuButton.dataset.privacyScreen;
    const selectedScreen = document.getElementById(screenId);

    if (!selectedScreen) return;

    document.getElementById("privacyOverviewMenu").hidden = true;
    document.getElementById("privacyOverviewTitle").hidden = true;
    document.getElementById("privacyOverviewDescription").hidden = true;

    privacyOverviewPanel
      .querySelectorAll(".privacy-subscreen")
      .forEach((screen) => {
        screen.hidden = screen !== selectedScreen;
      });

    const backButton = document.getElementById("privacyOverviewBackButton");
    backButton.textContent = "← Privacy Overview";

    selectedScreen.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    if (screenId === "permissionOverviewScreen") {
      await loadPermissionOverview();
    } else if (screenId === "trackerAnalysisScreen") {
      await loadTrackerAnalysis();
    }

    return;
  }

  const backButton = event.target.closest("#privacyOverviewBackButton");

  if (backButton) {
    const activeScreen = privacyOverviewPanel.querySelector(
      ".privacy-subscreen:not([hidden])",
    );

    if (activeScreen) {
      activeScreen.hidden = true;
      document.getElementById("privacyOverviewMenu").hidden = false;
      document.getElementById("privacyOverviewTitle").hidden = false;
      document.getElementById("privacyOverviewDescription").hidden = false;

      backButton.textContent = "← Back to tools";

      privacyOverviewPanel.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      goHome();
    }

    return;
  }

  if (event.target.closest(".back-button")) {
    goHome();
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    checkAccessibilityServiceStatus();
  }
});

// QR Privacy Preview

const qrScannerOverlay = document.getElementById("qrScannerOverlay");
const stopQrScanButton = document.getElementById("stopQrScanButton");

let qrScanListener = null;

const trackingPatterns = [
  /^utm_/i,
  /^fbclid$/i,
  /^gclid$/i,
  /^dclid$/i,
  /^msclkid$/i,
  /^mc_cid$/i,
  /^mc_eid$/i,
  /^igshid$/i,
  /^twclid$/i,
  /^ttclid$/i,
  /^yclid$/i,
  /^vero_id$/i,
  /^oly_anon_id$/i,
  /^oly_enc_id$/i,
];

function displayQrResult(content) {
  qrContent.value = content;
  addQrHistory(content);

  qrResult.hidden = false;

  qrDomainSection.hidden = true;
  qrTrackingSection.hidden = true;
  qrTrackingList.innerHTML = "";

  try {
    const url = new URL(content);

    if (url.hostname) {
      qrDomain.textContent = url.hostname;
      qrDomainSection.hidden = false;
    }

    const trackingParams = [];

    url.searchParams.forEach((value, key) => {
      if (trackingPatterns.some((pattern) => pattern.test(key))) {
        trackingParams.push(key);
      }
    });

    if (trackingParams.length > 0) {
      trackingParams.forEach((param) => {
        const item = document.createElement("li");
        item.textContent = param;
        qrTrackingList.appendChild(item);
      });

      qrTrackingSection.hidden = false;
    }
  } catch {
    // The QR content is not a valid URL.
  }

  qrMessage.textContent = "QR code decoded successfully. No link was opened.";
}

function resetQrResult() {
  qrResult.hidden = true;
  qrContent.value = "";
  qrMessage.textContent = "";
}

async function stopQrScanner() {
  if (qrScanListener) {
    await qrScanListener.remove();
    qrScanListener = null;
  }

  await BarcodeScanner.stopScan();

  document.body.classList.remove("barcode-scanner-active");
  qrScannerOverlay.hidden = true;
}

window.handleAndroidBack = function () {
  if (document.body.classList.contains("barcode-scanner-active")) {
    stopQrScanner().catch((error) => {
      console.error("Unable to close QR scanner:", error);
    });
    return true;
  }

  if (document.body.classList.contains("tool-open")) {
    const activePrivacyScreen = privacyOverviewPanel.querySelector(
      ".privacy-subscreen:not([hidden])",
    );

    if (activePrivacyScreen) {
      activePrivacyScreen.hidden = true;

      document.getElementById("privacyOverviewMenu").hidden = false;
      document.getElementById("privacyOverviewTitle").hidden = false;
      document.getElementById("privacyOverviewDescription").hidden = false;

      document.getElementById("privacyOverviewBackButton").textContent =
        "← Back to tools";

      privacyOverviewPanel.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      return true;
    }

    goHome();
    return true;
  }

  return false;
};

scanQrButton.addEventListener("click", async () => {
  resetQrResult();

  try {
    const permission = await BarcodeScanner.requestPermissions();

    if (permission.camera !== "granted") {
      qrMessage.textContent = "Camera permission is required to scan QR codes.";
      return;
    }

    qrScannerOverlay.hidden = false;
    document.body.classList.add("barcode-scanner-active");

    qrScanListener = await BarcodeScanner.addListener(
      "barcodesScanned",
      async (event) => {
        const barcode = event.barcodes[0];

        if (!barcode) return;

        const content = barcode.displayValue || barcode.rawValue;

        await stopQrScanner();

        if (content) {
          displayQrResult(content);
        } else {
          qrMessage.textContent = "Could not read the QR code content.";
        }
      },
    );

    await BarcodeScanner.startScan({
      formats: ["QR_CODE"],
    });
  } catch (error) {
    try {
      await stopQrScanner();
    } catch {
      document.body.classList.remove("barcode-scanner-active");
      qrScannerOverlay.hidden = true;
    }

    qrMessage.textContent = "Unable to start the camera scanner.";
    console.error("QR scanner error:", error);
  }
});

stopQrScanButton.addEventListener("click", async () => {
  try {
    await stopQrScanner();
  } catch (error) {
    console.error("Unable to stop QR scanner:", error);
  }
});

pickQrImageButton.addEventListener("click", async () => {
  resetQrResult();

  try {
    const result = await FilePicker.pickImages({
      limit: 1,
    });

    const file = result.files[0];

    if (!file) return;

    if (!file.path) {
      qrMessage.textContent = "Unable to access the selected image.";
      return;
    }

    const scanResult = await BarcodeScanner.readBarcodesFromImage({
      path: file.path,
      formats: ["QR_CODE"],
    });

    const barcode = scanResult.barcodes[0];

    if (!barcode) {
      qrMessage.textContent = "No QR code found in that image.";
      return;
    }

    const content = barcode.displayValue || barcode.rawValue;

    if (content) {
      displayQrResult(content);
    } else {
      qrMessage.textContent = "Could not read the QR code content.";
    }
  } catch (error) {
    console.error("QR image scanning error:", error);
    qrMessage.textContent = "Unable to read the selected image.";
  }
});

enableUsageEnforcementButton.addEventListener("click", async () => {
  try {
    await AppPermission.openAccessibilitySettings();
  } catch (error) {
    usageTimerMessage.textContent =
      "Unable to open Android Accessibility settings.";
    console.error("Accessibility settings error:", error);
  }
});

copyQrContentButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(qrContent.value);
    qrMessage.textContent = "QR content copied.";
  } catch {
    qrMessage.textContent = "Unable to copy QR content.";
  }
});

usageTimerUnitButton.addEventListener("click", () => {
  const isOpen = !usageTimerUnitOptions.hidden;

  usageTimerUnitOptions.hidden = isOpen;
  usageTimerUnitButton.setAttribute("aria-expanded", String(!isOpen));
});

usageTimerUnitOptions.addEventListener("click", (event) => {
  const option = event.target.closest("[data-value]");

  if (!option) return;

  usageTimerUnit.value = option.dataset.value;
  usageTimerUnitLabel.textContent = option.textContent;

  usageTimerUnitOptions.querySelectorAll("[role='option']").forEach((item) => {
    item.setAttribute("aria-selected", String(item === option));
  });

  usageTimerUnitOptions.hidden = true;
  usageTimerUnitButton.setAttribute("aria-expanded", "false");
});

document.addEventListener("click", (event) => {
  if (!usageTimerUnitPicker.contains(event.target)) {
    usageTimerUnitOptions.hidden = true;
    usageTimerUnitButton.setAttribute("aria-expanded", "false");
  }
});

// QR Scan History

const QR_HISTORY_KEY = "privacy-pocket-qr-history";

let qrHistory = [];

try {
  const savedHistory = localStorage.getItem(QR_HISTORY_KEY);
  const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];

  if (Array.isArray(parsedHistory)) {
    qrHistory = parsedHistory;
  }
} catch {
  qrHistory = [];
}

function saveQrHistory() {
  try {
    localStorage.setItem(QR_HISTORY_KEY, JSON.stringify(qrHistory));
  } catch {
    qrMessage.textContent = "QR decoded, but history could not be saved.";
  }
}

function addQrHistory(content) {
  qrHistory.unshift({
    id: `${Date.now()}-${Math.random()}`,
    date: new Date().toISOString(),
    content,
  });

  qrHistory = qrHistory.slice(0, 50);

  saveQrHistory();
  renderQrHistory();
}

function renderQrHistory() {
  qrHistoryList.replaceChildren();

  qrHistoryEmpty.hidden = qrHistory.length > 0;
  clearQrHistoryButton.disabled = qrHistory.length === 0;

  qrHistory.forEach((entry) => {
    const container = document.createElement("details");
    container.className = "link-history-entry";

    const summary = document.createElement("summary");
    summary.textContent = new Date(entry.date).toLocaleString();

    const content = document.createElement("p");
    content.textContent = entry.content;

    const actions = document.createElement("div");
    actions.className = "link-history-actions";

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy Content";

    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(entry.content);
        qrMessage.textContent = "QR content copied.";
      } catch {
        qrMessage.textContent = "Unable to copy QR content.";
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      qrHistory = qrHistory.filter((item) => item.id !== entry.id);
      saveQrHistory();
      renderQrHistory();
    });

    actions.append(copyButton, deleteButton);
    container.append(summary, content, actions);
    qrHistoryList.appendChild(container);
  });
}

clearQrHistoryButton.addEventListener("click", () => {
  qrHistory = [];
  saveQrHistory();
  renderQrHistory();
});

renderQrHistory();
