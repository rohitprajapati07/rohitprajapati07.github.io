const BUSINESS_NAME = "Royal Family Restaurant & Dhaba";

const STORAGE_KEYS = {
  menuItems: "mini-smart-bill.menu-items",
  bills: "mini-smart-bill.bills",
  theme: "mini-smart-bill.theme",
  billCounter: "mini-smart-bill.bill-counter",
  openOrders: "mini-smart-bill.open-orders",
  activeOrderId: "mini-smart-bill.active-order-id",
  settings: "mini-smart-bill.settings",
  sessionRole: "mini-smart-bill.session-role"
};

const DEFAULT_SETTINGS = {
  upiId: "saurabhsoni754@oksbi",
  upiName: BUSINESS_NAME,
  adminPin: "1234",
  billingPin: "1111",
  publicBaseUrl: "",
  defaultCountryCode: "91",
  autoWhatsAppPaid: true
};

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2
});

const shortCurrencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short"
});

const dayLabelFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium"
});

const monthLabelFormatter = new Intl.DateTimeFormat("en-IN", {
  month: "long",
  year: "numeric"
});

const dom = {
  body: document.body,
  adminOnlyElements: [...document.querySelectorAll(".admin-only")],
  pagePanels: [...document.querySelectorAll(".page-panel")],
  navButtons: [...document.querySelectorAll(".nav-button")],
  loginModal: document.querySelector("#loginModal"),
  loginRole: document.querySelector("#loginRole"),
  loginPin: document.querySelector("#loginPin"),
  loginButton: document.querySelector("#loginButton"),
  loginError: document.querySelector("#loginError"),
  currentUserChip: document.querySelector("#currentUserChip"),
  switchUserButton: document.querySelector("#switchUserButton"),
  themeToggle: document.querySelector("#themeToggle"),
  openBlankTableButton: document.querySelector("#openBlankTableButton"),
  createTableNumber: document.querySelector("#createTableNumber"),
  createTableCount: document.querySelector("#createTableCount"),
  createCustomerName: document.querySelector("#createCustomerName"),
  createTableOrdersButton: document.querySelector("#createTableOrdersButton"),
  openTablesList: document.querySelector("#openTablesList"),
  workspaceCountBadge: document.querySelector("#workspaceCountBadge"),
  customerName: document.querySelector("#customerName"),
  tableNumber: document.querySelector("#tableNumber"),
  mobileNumber: document.querySelector("#mobileNumber"),
  billNumber: document.querySelector("#billNumber"),
  billDateTime: document.querySelector("#billDateTime"),
  paymentMode: document.querySelector("#paymentMode"),
  paymentStatus: document.querySelector("#paymentStatus"),
  activeUpiIdLabel: document.querySelector("#activeUpiIdLabel"),
  editingBillLabel: document.querySelector("#editingBillLabel"),
  itemSelectionPanel: document.querySelector("#itemSelectionPanel"),
  itemNumberSearch: document.querySelector("#itemNumberSearch"),
  itemSearch: document.querySelector("#itemSearch"),
  itemSelect: document.querySelector("#itemSelect"),
  itemSize: document.querySelector("#itemSize"),
  itemQuantity: document.querySelector("#itemQuantity"),
  addItemButton: document.querySelector("#addItemButton"),
  billItemsTable: document.querySelector("#billItemsTable"),
  itemCountLabel: document.querySelector("#itemCountLabel"),
  discountType: document.querySelector("#discountType"),
  discountValue: document.querySelector("#discountValue"),
  gstPercentage: document.querySelector("#gstPercentage"),
  serviceChargePercentage: document.querySelector("#serviceChargePercentage"),
  saveOrderButton: document.querySelector("#saveOrderButton"),
  finalizeBillButton: document.querySelector("#finalizeBillButton"),
  sendWhatsAppButton: document.querySelector("#sendWhatsAppButton"),
  printBillButton: document.querySelector("#printBillButton"),
  downloadPdfButton: document.querySelector("#downloadPdfButton"),
  clearTableButton: document.querySelector("#clearTableButton"),
  receiptPreview: document.querySelector("#receiptPreview"),
  statusMessage: document.querySelector("#statusMessage"),
  currentBillBadge: document.querySelector("#currentBillBadge"),
  todayBillsCount: document.querySelector("#todayBillsCount"),
  todaySalesAmount: document.querySelector("#todaySalesAmount"),
  todayPaidAmount: document.querySelector("#todayPaidAmount"),
  todayPendingCount: document.querySelector("#todayPendingCount"),
  openTablesCount: document.querySelector("#openTablesCount"),
  menuCountBadge: document.querySelector("#menuCountBadge"),
  menuForm: document.querySelector("#menuForm"),
  editingMenuId: document.querySelector("#editingMenuId"),
  menuItemNumber: document.querySelector("#menuItemNumber"),
  menuItemName: document.querySelector("#menuItemName"),
  menuCategory: document.querySelector("#menuCategory"),
  menuCategoryOptions: document.querySelector("#menuCategoryOptions"),
  menuPricingMode: document.querySelector("#menuPricingMode"),
  menuSinglePrice: document.querySelector("#menuSinglePrice"),
  menuHalfPrice: document.querySelector("#menuHalfPrice"),
  menuFullPrice: document.querySelector("#menuFullPrice"),
  singlePriceField: document.querySelector("#singlePriceField"),
  halfPriceField: document.querySelector("#halfPriceField"),
  fullPriceField: document.querySelector("#fullPriceField"),
  cancelEditButton: document.querySelector("#cancelEditButton"),
  menuManagerSearch: document.querySelector("#menuManagerSearch"),
  menuItemsTable: document.querySelector("#menuItemsTable"),
  salesDayInput: document.querySelector("#salesDayInput"),
  salesMonthInput: document.querySelector("#salesMonthInput"),
  exportDayExcelButton: document.querySelector("#exportDayExcelButton"),
  selectedDayLabel: document.querySelector("#selectedDayLabel"),
  selectedMonthLabel: document.querySelector("#selectedMonthLabel"),
  dayBillsCount: document.querySelector("#dayBillsCount"),
  daySalesTotal: document.querySelector("#daySalesTotal"),
  dayPaidTotal: document.querySelector("#dayPaidTotal"),
  dayUnpaidCount: document.querySelector("#dayUnpaidCount"),
  monthBillsCount: document.querySelector("#monthBillsCount"),
  monthSalesTotal: document.querySelector("#monthSalesTotal"),
  monthPaidTotal: document.querySelector("#monthPaidTotal"),
  monthUnpaidCount: document.querySelector("#monthUnpaidCount"),
  historySearch: document.querySelector("#historySearch"),
  historyStatusFilter: document.querySelector("#historyStatusFilter"),
  historyTable: document.querySelector("#historyTable"),
  historyCountBadge: document.querySelector("#historyCountBadge"),
  dailySalesTable: document.querySelector("#dailySalesTable"),
  monthlySalesTable: document.querySelector("#monthlySalesTable"),
  settingsUpiId: document.querySelector("#settingsUpiId"),
  settingsUpiName: document.querySelector("#settingsUpiName"),
  settingsPublicBaseUrl: document.querySelector("#settingsPublicBaseUrl"),
  settingsDefaultCountryCode: document.querySelector("#settingsDefaultCountryCode"),
  settingsAutoWhatsAppPaid: document.querySelector("#settingsAutoWhatsAppPaid"),
  saveUpiSettingsButton: document.querySelector("#saveUpiSettingsButton"),
  adminPin: document.querySelector("#adminPin"),
  billingPin: document.querySelector("#billingPin"),
  saveAccessButton: document.querySelector("#saveAccessButton"),
  backupButton: document.querySelector("#backupButton"),
  restoreFileInput: document.querySelector("#restoreFileInput"),
  restoreButton: document.querySelector("#restoreButton")
};

const orderControls = [
  dom.customerName,
  dom.tableNumber,
  dom.mobileNumber,
  dom.paymentMode,
  dom.paymentStatus,
  dom.itemNumberSearch,
  dom.itemSearch,
  dom.itemSelect,
  dom.itemSize,
  dom.itemQuantity,
  dom.addItemButton,
  dom.discountType,
  dom.discountValue,
  dom.gstPercentage,
  dom.serviceChargePercentage,
  dom.saveOrderButton,
  dom.finalizeBillButton,
  dom.sendWhatsAppButton,
  dom.printBillButton,
  dom.downloadPdfButton,
  dom.clearTableButton
].filter(Boolean);

const defaultMenuItems = Array.isArray(window.DEFAULT_MENU_ITEMS) ? window.DEFAULT_MENU_ITEMS : [];

const state = {
  menuItems: [],
  bills: [],
  openOrders: [],
  activeOrderId: "",
  currentPage: "billing",
  currentUserRole: "",
  statusText: "Ready for the next order.",
  settings: { ...DEFAULT_SETTINGS }
};

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

function createId(prefix) {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return `${prefix}-${window.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function roundMoney(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function formatCurrency(value) {
  return currencyFormatter.format(Number(value || 0));
}

function formatShortCurrency(value) {
  return shortCurrencyFormatter.format(Number(value || 0));
}

function formatDateTime(value) {
  return dateTimeFormatter.format(new Date(value));
}

function padItemNumber(value) {
  const number = Number(value || 0);
  if (!Number.isInteger(number) || number <= 0) {
    return "---";
  }
  return String(number).padStart(3, "0");
}

function formatTableLabel(tableNumber) {
  const raw = String(tableNumber || "").trim();
  if (!raw) {
    return "Unassigned Table";
  }
  if (/^table\s/i.test(raw)) {
    return raw;
  }
  return `Table ${raw}`;
}

function hasOrderProgress(order = {}) {
  const itemCount = Array.isArray(order.items) ? order.items.length : 0;
  return Boolean(
    itemCount ||
    String(order.customerName || "").trim() ||
    String(order.mobileNumber || "").trim() ||
    Number(order.discountValue) > 0 ||
    Number(order.serviceChargePercentage) > 0 ||
    String(order.paymentStatus || "").trim() === "Credit"
  );
}

function isOutstandingStatus(status) {
  return String(status || "") !== "Paid";
}

function isStaticTableOrder(order) {
  return Boolean(order && order.isStaticTable);
}

function isAvailableTableOrder(order) {
  return Boolean(order && order.isStaticTable && !order.sourceBillId && !hasOrderProgress(order));
}

function isBusyOrder(order) {
  return Boolean(order && (order.sourceBillId || hasOrderProgress(order)));
}

function getBusyOrderCount() {
  return state.openOrders.filter(isBusyOrder).length;
}

function getTableDisplayState(order) {
  if (order.sourceBillId) {
    return "editing";
  }
  if (isAvailableTableOrder(order)) {
    return "available";
  }
  if (order.paymentStatus === "Credit") {
    return "credit";
  }
  return "open";
}

function getDateParts(dateLike) {
  const date = new Date(dateLike);
  return {
    year: date.getFullYear(),
    month: String(date.getMonth() + 1).padStart(2, "0"),
    day: String(date.getDate()).padStart(2, "0")
  };
}

function getDayKey(dateLike) {
  const { year, month, day } = getDateParts(dateLike);
  return `${year}-${month}-${day}`;
}

function getMonthKey(dateLike) {
  const { year, month } = getDateParts(dateLike);
  return `${year}-${month}`;
}

function parseDayKey(dayKey) {
  return new Date(`${dayKey}T00:00:00`);
}

function parseMonthKey(monthKey) {
  return new Date(`${monthKey}-01T00:00:00`);
}

function formatDayLabel(dayKey) {
  return dayLabelFormatter.format(parseDayKey(dayKey));
}

function formatMonthLabel(monthKey) {
  return monthLabelFormatter.format(parseMonthKey(monthKey));
}

function createTableBadgeMarkup(tableNumber, { compact = false } = {}) {
  const classes = compact ? "table-badge compact" : "table-badge";
  return `
    <span class="${classes}">
      <span class="table-badge-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 8h14"></path>
          <path d="M7 8v6"></path>
          <path d="M17 8v6"></path>
          <path d="M4 14h16"></path>
          <path d="M8 4h8"></path>
          <path d="M6 20v-6"></path>
          <path d="M18 20v-6"></path>
        </svg>
      </span>
      <span>${escapeHtml(formatTableLabel(tableNumber))}</span>
    </span>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizePin(value, fallback) {
  const digits = String(value || "").replace(/\D/g, "").slice(0, 8);
  return digits || fallback;
}

function normalizeSettings(rawSettings = {}) {
  return {
    upiId: String(rawSettings.upiId || DEFAULT_SETTINGS.upiId).trim() || DEFAULT_SETTINGS.upiId,
    upiName: String(rawSettings.upiName || DEFAULT_SETTINGS.upiName).trim() || DEFAULT_SETTINGS.upiName,
    adminPin: normalizePin(rawSettings.adminPin, DEFAULT_SETTINGS.adminPin),
    billingPin: normalizePin(rawSettings.billingPin, DEFAULT_SETTINGS.billingPin),
    publicBaseUrl: String(rawSettings.publicBaseUrl || "").trim(),
    defaultCountryCode: String(rawSettings.defaultCountryCode || DEFAULT_SETTINGS.defaultCountryCode).replace(/\D/g, "").slice(0, 4) || DEFAULT_SETTINGS.defaultCountryCode,
    autoWhatsAppPaid: rawSettings.autoWhatsAppPaid == null ? DEFAULT_SETTINGS.autoWhatsAppPaid : Boolean(rawSettings.autoWhatsAppPaid)
  };
}

function getStoredArray(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key}`, error);
    return fallback;
  }
}

function getStoredObject(key, fallback = {}) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key}`, error);
    return fallback;
  }
}

function setStoredArray(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function setStoredObject(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCurrentUpiId() {
  return state.settings.upiId || DEFAULT_SETTINGS.upiId;
}

function getCurrentUpiName() {
  return state.settings.upiName || DEFAULT_SETTINGS.upiName;
}

function getPublicBaseUrl() {
  const savedValue = String(state.settings.publicBaseUrl || "").trim();
  if (savedValue) {
    try {
      return new URL("shared-bill.html", savedValue).href;
    } catch (error) {
      console.error("Unable to build public shared bill URL from settings", error);
      return "";
    }
  }

  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    return new URL("shared-bill.html", window.location.href).href;
  }

  return "";
}

function getDefaultCountryCode() {
  return String(state.settings.defaultCountryCode || DEFAULT_SETTINGS.defaultCountryCode).replace(/\D/g, "").slice(0, 4) || DEFAULT_SETTINGS.defaultCountryCode;
}

function shouldAutoSharePaidBills() {
  return Boolean(state.settings.autoWhatsAppPaid);
}

function getNextBillNumber() {
  const current = Number(localStorage.getItem(STORAGE_KEYS.billCounter) || "0") + 1;
  localStorage.setItem(STORAGE_KEYS.billCounter, String(current));
  const now = new Date();
  const datePart = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("");
  return `RFD-${datePart}-${String(current).padStart(3, "0")}`;
}

function normalizePricing(pricing, fallbackPrice = 0) {
  if (pricing && Array.isArray(pricing.sizes) && pricing.sizes.length) {
    return {
      defaultSize: String(pricing.defaultSize || pricing.sizes[0].label || "regular").toLowerCase(),
      sizes: pricing.sizes.map((size, index) => ({
        label: String(size.label || (index === 0 ? "Regular" : `Size ${index + 1}`)),
        price: roundMoney(Number(size.price) || 0)
      }))
    };
  }

  return {
    defaultSize: "regular",
    sizes: [
      {
        label: "Regular",
        price: roundMoney(Number(fallbackPrice) || 0)
      }
    ]
  };
}

function normalizeLineItem(rawItem = {}) {
  const quantity = Math.max(1, Number(rawItem.quantity) || 1);
  const rate = roundMoney(Number(rawItem.rate) || 0);
  return {
    lineId: rawItem.lineId || createId("line"),
    menuItemId: rawItem.menuItemId || "",
    itemNumber: Number(rawItem.itemNumber) || 0,
    name: String(rawItem.name || "Unnamed Item"),
    category: String(rawItem.category || "Uncategorized"),
    sizeLabel: String(rawItem.sizeLabel || "Regular"),
    rate,
    quantity,
    amount: rawItem.amount == null ? roundMoney(rate * quantity) : roundMoney(Number(rawItem.amount) || 0)
  };
}

function normalizeMenuItems(items) {
  const takenNumbers = new Set();
  items.forEach((item) => {
    const itemNumber = Number(item.itemNumber);
    if (Number.isInteger(itemNumber) && itemNumber > 0) {
      takenNumbers.add(itemNumber);
    }
  });

  let nextNumber = 1;
  return items.map((item, index) => {
    let itemNumber = Number(item.itemNumber);
    if (!Number.isInteger(itemNumber) || itemNumber <= 0) {
      while (takenNumbers.has(nextNumber)) {
        nextNumber += 1;
      }
      itemNumber = nextNumber;
      takenNumbers.add(itemNumber);
    }

    return {
      id: item.id || createId("menu"),
      itemNumber,
      name: String(item.name || `Menu Item ${index + 1}`).trim(),
      category: String(item.category || "House Favorites").trim(),
      pricing: normalizePricing(item.pricing, item.price)
    };
  });
}

function normalizeBill(rawBill = {}) {
  const createdAt = rawBill.createdAt || rawBill.finalizedAt || new Date().toISOString();
  const paymentMode = rawBill.paymentMode || "Cash";
  return {
    id: rawBill.id || createId("bill"),
    billNumber: rawBill.billNumber || getNextBillNumber(),
    customerName: String(rawBill.customerName || ""),
    tableNumber: String(rawBill.tableNumber || ""),
    mobileNumber: String(rawBill.mobileNumber || ""),
    createdAt,
    updatedAt: rawBill.updatedAt || createdAt,
    openedAt: rawBill.openedAt || createdAt,
    paymentMode,
    paymentStatus: rawBill.paymentStatus || (paymentMode === "Credit" ? "Credit" : "Paid"),
    discountType: rawBill.discountType || "flat",
    discountValue: roundMoney(Number(rawBill.discountValue) || 0),
    gstPercentage: rawBill.gstPercentage == null ? 5 : roundMoney(Number(rawBill.gstPercentage) || 0),
    serviceChargePercentage: roundMoney(Number(rawBill.serviceChargePercentage) || 0),
    upiId: String(rawBill.upiId || getCurrentUpiId()),
    upiName: String(rawBill.upiName || getCurrentUpiName()),
    whatsappSharedAt: rawBill.whatsappSharedAt || "",
    items: (Array.isArray(rawBill.items) ? rawBill.items : []).map(normalizeLineItem)
  };
}

function createOpenOrder(seed = {}) {
  const openedAt = seed.openedAt || new Date().toISOString();
  const paymentMode = seed.paymentMode || "Cash";
  return {
    id: seed.id || createId("order"),
    billNumber: seed.billNumber || getNextBillNumber(),
    customerName: String(seed.customerName || ""),
    tableNumber: String(seed.tableNumber || ""),
    mobileNumber: String(seed.mobileNumber || ""),
    openedAt,
    updatedAt: seed.updatedAt || openedAt,
    paymentMode,
    paymentStatus: seed.paymentStatus || (paymentMode === "Credit" ? "Credit" : "Paid"),
    discountType: seed.discountType || "flat",
    discountValue: roundMoney(Number(seed.discountValue) || 0),
    gstPercentage: seed.gstPercentage == null ? 5 : roundMoney(Number(seed.gstPercentage) || 0),
    serviceChargePercentage: roundMoney(Number(seed.serviceChargePercentage) || 0),
    upiId: String(seed.upiId || getCurrentUpiId()),
    upiName: String(seed.upiName || getCurrentUpiName()),
    isStaticTable: seed.isStaticTable == null
      ? Boolean(String(seed.tableNumber || "").trim())
      : Boolean(seed.isStaticTable),
    sourceBillId: seed.sourceBillId || "",
    sourceCreatedAt: seed.sourceCreatedAt || "",
    items: (Array.isArray(seed.items) ? seed.items : []).map(normalizeLineItem)
  };
}

function sortBillsNewestFirst(first, second) {
  return new Date(second.createdAt) - new Date(first.createdAt);
}

function sortMenuItemsByNumber(first, second) {
  const byNumber = Number(first.itemNumber || 0) - Number(second.itemNumber || 0);
  if (byNumber !== 0) {
    return byNumber;
  }
  const byCategory = first.category.localeCompare(second.category);
  return byCategory !== 0 ? byCategory : first.name.localeCompare(second.name);
}

function sortOpenOrders(first, second) {
  const firstNumber = Number(first.tableNumber);
  const secondNumber = Number(second.tableNumber);
  const firstIsNumeric = Number.isFinite(firstNumber) && String(first.tableNumber).trim() !== "";
  const secondIsNumeric = Number.isFinite(secondNumber) && String(second.tableNumber).trim() !== "";

  if (firstIsNumeric && secondIsNumeric && firstNumber !== secondNumber) {
    return firstNumber - secondNumber;
  }

  if (first.tableNumber && second.tableNumber) {
    const byLabel = String(first.tableNumber).localeCompare(String(second.tableNumber), undefined, {
      numeric: true,
      sensitivity: "base"
    });
    if (byLabel !== 0) {
      return byLabel;
    }
  }

  return new Date(first.openedAt) - new Date(second.openedAt);
}

function applyTheme(theme) {
  dom.body.dataset.theme = theme;
  dom.themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function isAdmin() {
  return state.currentUserRole === "admin";
}

function isSameDay(firstDate, secondDate) {
  const first = new Date(firstDate);
  const second = new Date(secondDate);
  return first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate();
}

function setStatus(message, isError = false) {
  state.statusText = message;
  dom.statusMessage.textContent = message;
  dom.statusMessage.style.color = isError ? "var(--danger)" : "var(--muted)";
}

function persistOpenOrders() {
  state.openOrders = [...state.openOrders].sort(sortOpenOrders);
  setStoredArray(STORAGE_KEYS.openOrders, state.openOrders);
  localStorage.setItem(STORAGE_KEYS.activeOrderId, state.activeOrderId || "");
}

function persistBills() {
  state.bills = [...state.bills].sort(sortBillsNewestFirst);
  setStoredArray(STORAGE_KEYS.bills, state.bills);
}

function persistMenuItems() {
  state.menuItems = [...state.menuItems].sort(sortMenuItemsByNumber);
  setStoredArray(STORAGE_KEYS.menuItems, state.menuItems);
}

function persistSettings() {
  setStoredObject(STORAGE_KEYS.settings, state.settings);
}

function persistSessionRole() {
  if (state.currentUserRole) {
    localStorage.setItem(STORAGE_KEYS.sessionRole, state.currentUserRole);
  } else {
    localStorage.removeItem(STORAGE_KEYS.sessionRole);
  }
}

function initializeState() {
  state.settings = normalizeSettings(getStoredObject(STORAGE_KEYS.settings, DEFAULT_SETTINGS));
  persistSettings();

  const storedMenuItems = getStoredArray(STORAGE_KEYS.menuItems, []);
  state.menuItems = normalizeMenuItems(storedMenuItems.length ? storedMenuItems : clone(defaultMenuItems))
    .sort(sortMenuItemsByNumber);
  persistMenuItems();

  state.bills = getStoredArray(STORAGE_KEYS.bills, [])
    .map(normalizeBill)
    .sort(sortBillsNewestFirst);
  persistBills();

  state.openOrders = getStoredArray(STORAGE_KEYS.openOrders, [])
    .map(createOpenOrder)
    .sort(sortOpenOrders);
  const savedActiveOrderId = localStorage.getItem(STORAGE_KEYS.activeOrderId) || "";
  state.activeOrderId = state.openOrders.some((order) => order.id === savedActiveOrderId)
    ? savedActiveOrderId
    : (state.openOrders[0]?.id || "");
  persistOpenOrders();

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  const savedRole = localStorage.getItem(STORAGE_KEYS.sessionRole) || "";
  state.currentUserRole = savedRole === "admin" || savedRole === "billing" ? savedRole : "";
}

function getActiveOrder() {
  if (!state.activeOrderId) {
    return null;
  }

  let order = state.openOrders.find((entry) => entry.id === state.activeOrderId) || null;
  if (!order && state.openOrders.length) {
    state.activeOrderId = state.openOrders[0].id;
    persistOpenOrders();
    order = state.openOrders[0];
  }
  return order;
}

function getSelectedMenuItem() {
  return state.menuItems.find((item) => item.id === dom.itemSelect.value) || null;
}

function getStartingPrice(item) {
  return Math.min(...item.pricing.sizes.map((size) => Number(size.price)));
}

function getNextMenuItemNumber() {
  const highest = state.menuItems.reduce((max, item) => Math.max(max, Number(item.itemNumber) || 0), 0);
  return highest + 1;
}

function findStaticTableOrder(tableNumber, { onlyAvailable = false, excludeOrderId = "" } = {}) {
  const normalizedTable = String(tableNumber || "").trim().toLowerCase();
  if (!normalizedTable) {
    return null;
  }

  return state.openOrders.find((order) => {
    const sameTable = String(order.tableNumber || "").trim().toLowerCase() === normalizedTable;
    if (!sameTable || order.id === excludeOrderId || !order.isStaticTable) {
      return false;
    }

    return onlyAvailable ? isAvailableTableOrder(order) : true;
  }) || null;
}

function resetOrderWorkspace(order, overrides = {}) {
  if (!order) {
    return null;
  }

  const timestamp = overrides.timestamp || new Date().toISOString();
  const freshOrder = createOpenOrder({
    id: order.id,
    customerName: overrides.customerName || "",
    tableNumber: overrides.tableNumber == null ? order.tableNumber : overrides.tableNumber,
    mobileNumber: overrides.mobileNumber || "",
    paymentMode: overrides.paymentMode || "Cash",
    paymentStatus: overrides.paymentStatus || "Paid",
    openedAt: timestamp,
    updatedAt: timestamp,
    upiId: overrides.upiId || getCurrentUpiId(),
    upiName: overrides.upiName || getCurrentUpiName(),
    isStaticTable: overrides.isStaticTable == null ? order.isStaticTable : overrides.isStaticTable
  });

  Object.assign(order, freshOrder);
  return order;
}

function loadBillIntoOrder(order, bill, { isEditing = false } = {}) {
  if (!order || !bill) {
    return null;
  }

  const loadedOrder = createOpenOrder({
    id: order.id,
    customerName: bill.customerName,
    tableNumber: bill.tableNumber,
    mobileNumber: bill.mobileNumber,
    paymentMode: bill.paymentMode,
    paymentStatus: bill.paymentStatus,
    discountType: bill.discountType,
    discountValue: bill.discountValue,
    gstPercentage: bill.gstPercentage,
    serviceChargePercentage: bill.serviceChargePercentage,
    items: clone(bill.items),
    billNumber: isEditing ? bill.billNumber : undefined,
    openedAt: isEditing ? (bill.openedAt || bill.createdAt) : new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    sourceBillId: isEditing ? bill.id : "",
    sourceCreatedAt: isEditing ? bill.createdAt : "",
    upiId: isEditing ? (bill.upiId || getCurrentUpiId()) : getCurrentUpiId(),
    upiName: isEditing ? (bill.upiName || getCurrentUpiName()) : getCurrentUpiName(),
    isStaticTable: order.isStaticTable
  });

  Object.assign(order, loadedOrder);
  return order;
}

function removeWorkingOrder(orderId) {
  state.openOrders = state.openOrders.filter((entry) => entry.id !== orderId);
  if (state.activeOrderId === orderId) {
    state.activeOrderId = state.openOrders[0]?.id || "";
  }
}

function closeOrRecycleOrder(order) {
  if (!order) {
    return;
  }

  if (order.isStaticTable) {
    resetOrderWorkspace(order);
    state.activeOrderId = order.id;
    return;
  }

  removeWorkingOrder(order.id);
}

function calculateBillTotals(billLike) {
  const subtotal = roundMoney((billLike.items || []).reduce((sum, item) => sum + Number(item.amount || 0), 0));
  const discountAmount = billLike.discountType === "percentage"
    ? roundMoney(subtotal * ((Number(billLike.discountValue) || 0) / 100))
    : roundMoney(Number(billLike.discountValue) || 0);
  const boundedDiscount = Math.min(discountAmount, subtotal);
  const taxableAmount = roundMoney(subtotal - boundedDiscount);
  const gstAmount = roundMoney(taxableAmount * ((Number(billLike.gstPercentage) || 0) / 100));
  const serviceChargeAmount = roundMoney(taxableAmount * ((Number(billLike.serviceChargePercentage) || 0) / 100));
  const grandTotal = roundMoney(taxableAmount + gstAmount + serviceChargeAmount);

  return {
    subtotal,
    discountAmount: boundedDiscount,
    taxableAmount,
    gstAmount,
    serviceChargeAmount,
    grandTotal
  };
}

function calculateSalesMetrics(bills) {
  return bills.reduce((summary, bill) => {
    const totals = calculateBillTotals(bill);
    summary.billCount += 1;
    summary.salesTotal = roundMoney(summary.salesTotal + totals.grandTotal);
    if (!isOutstandingStatus(bill.paymentStatus)) {
      summary.paidTotal = roundMoney(summary.paidTotal + totals.grandTotal);
    } else {
      summary.unpaidCount += 1;
      summary.unpaidTotal = roundMoney(summary.unpaidTotal + totals.grandTotal);
    }
    return summary;
  }, {
    billCount: 0,
    salesTotal: 0,
    paidTotal: 0,
    unpaidCount: 0,
    unpaidTotal: 0
  });
}

function groupBillsByKey(keyBuilder) {
  const grouped = new Map();

  state.bills.forEach((bill) => {
    const key = keyBuilder(bill.createdAt);
    const entry = grouped.get(key) || {
      key,
      bills: []
    };
    entry.bills.push(bill);
    grouped.set(key, entry);
  });

  return [...grouped.values()]
    .map((entry) => ({
      ...entry,
      metrics: calculateSalesMetrics(entry.bills)
    }))
    .sort((first, second) => second.key.localeCompare(first.key));
}

function toggleOrderControls(hasActiveOrder, hasItems) {
  const activeOrder = getActiveOrder();
  orderControls.forEach((control) => {
    control.disabled = !hasActiveOrder;
  });
  dom.sendWhatsAppButton.disabled = !hasActiveOrder || !hasItems;
  dom.printBillButton.disabled = !hasActiveOrder || !hasItems;
  dom.downloadPdfButton.disabled = !hasActiveOrder || !hasItems;
  dom.clearTableButton.disabled = !hasActiveOrder || Boolean(activeOrder && activeOrder.isStaticTable && isAvailableTableOrder(activeOrder));
}

function clearBillingInputs() {
  dom.customerName.value = "";
  dom.tableNumber.value = "";
  dom.mobileNumber.value = "";
  dom.billNumber.value = "";
  dom.billDateTime.value = "";
  dom.paymentMode.value = "Cash";
  dom.paymentStatus.value = "Paid";
  dom.discountType.value = "flat";
  dom.discountValue.value = "0";
  dom.gstPercentage.value = "5";
  dom.serviceChargePercentage.value = "0";
  dom.activeUpiIdLabel.textContent = getCurrentUpiId();
  dom.editingBillLabel.textContent = "No open table selected.";
}

function populateActiveOrderInputs() {
  const activeOrder = getActiveOrder();
  if (!activeOrder) {
    clearBillingInputs();
    toggleOrderControls(false, false);
    return;
  }

  dom.customerName.value = activeOrder.customerName;
  dom.tableNumber.value = activeOrder.tableNumber;
  dom.mobileNumber.value = activeOrder.mobileNumber;
  dom.billNumber.value = activeOrder.billNumber;
  dom.billDateTime.value = formatDateTime(activeOrder.openedAt);
  dom.paymentMode.value = activeOrder.paymentMode;
  dom.paymentStatus.value = activeOrder.paymentStatus;
  dom.discountType.value = activeOrder.discountType;
  dom.discountValue.value = String(activeOrder.discountValue);
  dom.gstPercentage.value = String(activeOrder.gstPercentage);
  dom.serviceChargePercentage.value = String(activeOrder.serviceChargePercentage);
  dom.activeUpiIdLabel.textContent = activeOrder.upiId || getCurrentUpiId();
  dom.editingBillLabel.textContent = activeOrder.sourceBillId
    ? `Editing ${activeOrder.billNumber}`
    : isAvailableTableOrder(activeOrder)
      ? "Ready for the next guest"
      : "New live bill";
  toggleOrderControls(true, activeOrder.items.length > 0);
}

function syncCreditSelection() {
  if (dom.paymentMode.value === "Credit" && dom.paymentStatus.value === "Paid") {
    dom.paymentStatus.value = "Credit";
  }

  if (dom.paymentStatus.value === "Credit" && dom.paymentMode.value !== "Credit") {
    dom.paymentMode.value = "Credit";
  }
}

function syncActiveOrderFromInputs() {
  const activeOrder = getActiveOrder();
  if (!activeOrder) {
    return null;
  }

  syncCreditSelection();
  activeOrder.customerName = dom.customerName.value.trim();
  activeOrder.tableNumber = dom.tableNumber.value.trim();
  activeOrder.mobileNumber = dom.mobileNumber.value.trim();
  activeOrder.paymentMode = dom.paymentMode.value;
  activeOrder.paymentStatus = dom.paymentStatus.value;
  activeOrder.discountType = dom.discountType.value;
  activeOrder.discountValue = roundMoney(Math.max(0, Number(dom.discountValue.value) || 0));
  activeOrder.gstPercentage = roundMoney(Math.max(0, Number(dom.gstPercentage.value) || 0));
  activeOrder.serviceChargePercentage = roundMoney(Math.max(0, Number(dom.serviceChargePercentage.value) || 0));
  activeOrder.upiId = activeOrder.upiId || getCurrentUpiId();
  activeOrder.upiName = activeOrder.upiName || getCurrentUpiName();
  activeOrder.isStaticTable = activeOrder.isStaticTable || Boolean(activeOrder.tableNumber);
  activeOrder.updatedAt = new Date().toISOString();
  persistOpenOrders();
  return activeOrder;
}

function setCurrentPage(page) {
  const safePage = isAdmin() ? page : "billing";
  state.currentPage = safePage;

  dom.navButtons.forEach((button) => {
    const isActive = button.dataset.page === safePage;
    button.classList.toggle("is-active", isActive);
  });

  dom.pagePanels.forEach((panel) => {
    const isActive = panel.dataset.page === safePage;
    panel.classList.toggle("is-active", isActive);
  });
}

function renderAccessState() {
  const adminMode = isAdmin();
  dom.adminOnlyElements.forEach((element) => {
    element.hidden = !adminMode;
  });

  if (!adminMode && state.currentPage !== "billing") {
    state.currentPage = "billing";
  }

  dom.currentUserChip.textContent = adminMode
    ? "Super User"
    : state.currentUserRole === "billing"
      ? "Billing User"
      : "Signed Out";
  dom.loginModal.classList.toggle("hidden", Boolean(state.currentUserRole));
  dom.switchUserButton.hidden = !state.currentUserRole;
  dom.switchUserButton.textContent = "Log Off";
  setCurrentPage(state.currentPage);
}

function renderDashboardStats() {
  const today = new Date();
  const todaysBills = state.bills.filter((bill) => isSameDay(bill.createdAt, today));
  const todaySales = todaysBills.reduce((sum, bill) => sum + calculateBillTotals(bill).grandTotal, 0);
  const todayPaid = todaysBills
    .filter((bill) => bill.paymentStatus === "Paid")
    .reduce((sum, bill) => sum + calculateBillTotals(bill).grandTotal, 0);
  const todayPending = todaysBills.filter((bill) => isOutstandingStatus(bill.paymentStatus)).length;

  dom.todayBillsCount.textContent = String(todaysBills.length);
  dom.todaySalesAmount.textContent = formatCurrency(todaySales);
  dom.todayPaidAmount.textContent = formatCurrency(todayPaid);
  dom.todayPendingCount.textContent = String(todayPending);
  dom.openTablesCount.textContent = String(getBusyOrderCount());
}

function renderCurrentOrderBadge() {
  const activeOrder = getActiveOrder();
  if (!activeOrder) {
    dom.currentBillBadge.textContent = "Open a table to start billing.";
    dom.finalizeBillButton.textContent = "Generate Final Bill";
    dom.clearTableButton.textContent = "Close Table";
    return;
  }

  const tableLabel = formatTableLabel(activeOrder.tableNumber);
  const modeLabel = activeOrder.sourceBillId
    ? "Editing saved bill"
    : isAvailableTableOrder(activeOrder)
      ? "Table ready"
      : activeOrder.paymentStatus === "Credit"
        ? "Credit billing"
        : "Live table billing";
  dom.currentBillBadge.textContent = `${modeLabel} | ${tableLabel} | ${activeOrder.billNumber} | ${activeOrder.items.length} ${activeOrder.items.length === 1 ? "item" : "items"}`;
  dom.finalizeBillButton.textContent = activeOrder.sourceBillId ? "Update Bill" : "Generate Final Bill";
  dom.clearTableButton.textContent = activeOrder.sourceBillId ? "Cancel Edit" : "Close Table";
}

function renderCategoryOptions() {
  const categories = [...new Set(state.menuItems.map((item) => item.category).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second));
  dom.menuCategoryOptions.innerHTML = categories.map((category) => `<option value="${escapeHtml(category)}"></option>`).join("");
}

function renderMenuPricingMode() {
  const dualMode = dom.menuPricingMode.value === "dual";
  dom.singlePriceField.classList.toggle("hidden", dualMode);
  dom.halfPriceField.classList.toggle("hidden", !dualMode);
  dom.fullPriceField.classList.toggle("hidden", !dualMode);
}

function filterMenuItems(query) {
  const normalizedQuery = query.trim().toLowerCase();
  return state.menuItems.filter((item) => {
    if (!normalizedQuery) {
      return true;
    }

    return item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      String(item.itemNumber).includes(normalizedQuery) ||
      padItemNumber(item.itemNumber).includes(normalizedQuery);
  });
}

function syncItemNumberWithSelection() {
  const selectedItem = getSelectedMenuItem();
  dom.itemNumberSearch.value = selectedItem ? selectedItem.itemNumber : "";
}

function renderItemOptions(selectedId = "") {
  const filteredItems = filterMenuItems(dom.itemSearch.value);

  if (!filteredItems.length) {
    dom.itemSelect.innerHTML = `<option value="">No matching item found</option>`;
    dom.itemSelect.disabled = true;
    dom.itemSize.innerHTML = `<option value="">No size available</option>`;
    dom.itemSize.disabled = true;
    return;
  }

  const fallbackId = selectedId && filteredItems.some((item) => item.id === selectedId)
    ? selectedId
    : filteredItems.some((item) => item.id === dom.itemSelect.value)
      ? dom.itemSelect.value
      : filteredItems[0].id;

  dom.itemSelect.disabled = false;
  dom.itemSelect.innerHTML = filteredItems.map((item) => {
    const label = `#${padItemNumber(item.itemNumber)} | ${item.name} | ${item.category} | from ${formatShortCurrency(getStartingPrice(item))}`;
    return `<option value="${escapeHtml(item.id)}" ${item.id === fallbackId ? "selected" : ""}>${escapeHtml(label)}</option>`;
  }).join("");

  renderSizeOptions();
}

function renderSizeOptions() {
  const item = getSelectedMenuItem();
  if (!item) {
    dom.itemSize.disabled = true;
    dom.itemSize.innerHTML = `<option value="">No size available</option>`;
    return;
  }

  const selectedValue = dom.itemSize.value;
  const currentSize = item.pricing.sizes.some((size) => size.label === selectedValue)
    ? selectedValue
    : item.pricing.sizes.find((size) => size.label.toLowerCase() === item.pricing.defaultSize)?.label || item.pricing.sizes[0].label;

  dom.itemSize.disabled = item.pricing.sizes.length === 1;
  dom.itemSize.innerHTML = item.pricing.sizes.map((size) => {
    const label = `${size.label} | ${formatShortCurrency(size.price)}`;
    return `<option value="${escapeHtml(size.label)}" ${size.label === currentSize ? "selected" : ""}>${escapeHtml(label)}</option>`;
  }).join("");

  syncItemNumberWithSelection();
}

function selectMenuItemByNumber({ silent = false, focusQuantity = false } = {}) {
  const rawValue = dom.itemNumberSearch.value.trim();
  if (!rawValue) {
    renderItemOptions();
    return;
  }

  const itemNumber = Number(rawValue);
  if (!Number.isInteger(itemNumber) || itemNumber <= 0) {
    if (!silent) {
      setStatus("Item number must be a positive number.", true);
    }
    return;
  }

  const match = state.menuItems.find((item) => item.itemNumber === itemNumber);
  if (!match) {
    if (!silent) {
      setStatus(`No menu item found with item number ${rawValue}.`, true);
    }
    return;
  }

  dom.itemSearch.value = match.name;
  renderItemOptions(match.id);
  dom.itemSelect.value = match.id;
  renderSizeOptions();

  if (focusQuantity) {
    dom.itemQuantity.focus();
    dom.itemQuantity.select();
  }

  if (!silent) {
    setStatus(`${match.name} selected using item number ${padItemNumber(match.itemNumber)}.`);
  }
}

function previewMenuItemByNumber() {
  selectMenuItemByNumber({ silent: true });
}

function renderBillItemsTable() {
  const activeOrder = getActiveOrder();
  const items = activeOrder ? activeOrder.items : [];
  dom.itemCountLabel.textContent = `${items.length} ${items.length === 1 ? "item" : "items"}`;

  if (!items.length) {
    dom.billItemsTable.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="empty-state">No items added yet. Use item numbers or search the menu, then add dishes to this table.</div>
        </td>
      </tr>
    `;
    return;
  }

  dom.billItemsTable.innerHTML = items.map((item) => `
    <tr>
      <td><span class="item-code">#${padItemNumber(item.itemNumber)}</span></td>
      <td>
        <strong>${escapeHtml(item.name)}</strong>
        <div class="helper-note">${escapeHtml(item.sizeLabel)}</div>
      </td>
      <td>${formatCurrency(item.rate)}</td>
      <td>${item.quantity}</td>
      <td>${formatCurrency(item.amount)}</td>
      <td>
        <button class="table-button danger" type="button" data-action="remove-line" data-line-id="${escapeHtml(item.lineId)}">Delete</button>
      </td>
    </tr>
  `).join("");
}

function renderOpenTablesList() {
  const staticTableCount = state.openOrders.filter((order) => order.isStaticTable).length;
  const busyCount = getBusyOrderCount();
  dom.workspaceCountBadge.textContent = staticTableCount
    ? `${staticTableCount} ${staticTableCount === 1 ? "table" : "tables"} created | ${busyCount} active`
    : `${state.openOrders.length} ${state.openOrders.length === 1 ? "workspace" : "workspaces"} | ${busyCount} active`;

  if (!state.openOrders.length) {
    dom.openTablesList.innerHTML = `<div class="empty-state">No open tables yet. Use Open Blank Table or Open Table Orders to begin.</div>`;
    return;
  }

  const cards = [...state.openOrders].sort(sortOpenOrders).map((order) => {
    const totals = calculateBillTotals(order);
    const isActive = order.id === state.activeOrderId;
    const displayState = getTableDisplayState(order);
    const isAvailable = isAvailableTableOrder(order);
    const stateLabel = displayState === "editing"
      ? "Editing Bill"
      : displayState === "available"
        ? "Available"
        : displayState === "credit"
          ? "Credit Open"
          : "Open";
    const primaryLabel = isActive
      ? (isAvailable ? "Selected Table" : "Currently Open")
      : (isAvailable ? "Open Table" : "Work On Table");
    const closeLabel = order.sourceBillId
      ? "Cancel Edit"
      : isAvailable && order.isStaticTable
        ? "Table Closed"
        : "Close Table";
    const guestLabel = order.customerName || (isAvailable ? "Ready for next guest" : "Walk-in");
    return `
      <article class="open-order-card${isActive ? " active" : ""}">
        <div class="open-order-header">
          <div>
            <div class="open-order-title">${createTableBadgeMarkup(order.tableNumber)}</div>
            <div class="helper-note">${escapeHtml(order.billNumber)}</div>
          </div>
          <div class="card-chip-stack">
            <span class="status-chip workspace-state-chip ${displayState}">${stateLabel}</span>
            <span class="status-chip workspace-chip">${order.items.length} ${order.items.length === 1 ? "item" : "items"}</span>
          </div>
        </div>

        <div class="open-order-meta">
          <span><strong>Guest:</strong> ${escapeHtml(guestLabel)}</span>
          <span><strong>Total:</strong> ${formatCurrency(totals.grandTotal)}</span>
        </div>

        <div class="open-order-meta">
          <span><strong>Payment:</strong> ${escapeHtml(order.paymentMode)} / ${escapeHtml(order.paymentStatus)}</span>
          <span><strong>Updated:</strong> ${escapeHtml(formatDateTime(order.updatedAt))}</span>
        </div>

        <div class="open-order-actions">
          <button class="table-action" type="button" data-action="switch-order" data-order-id="${escapeHtml(order.id)}">
            ${primaryLabel}
          </button>
          <button class="table-action" type="button" data-action="finalize-order" data-order-id="${escapeHtml(order.id)}" ${order.items.length ? "" : "disabled"}>
            ${order.sourceBillId ? "Update Bill" : "Generate Bill"}
          </button>
          <button class="table-action" type="button" data-action="close-order" data-order-id="${escapeHtml(order.id)}" ${(isAvailable && order.isStaticTable) ? "disabled" : ""}>
            ${closeLabel}
          </button>
        </div>
      </article>
    `;
  }).join("");

  dom.openTablesList.innerHTML = cards;
}

function renderMenuTable() {
  dom.menuCountBadge.textContent = `${state.menuItems.length} ${state.menuItems.length === 1 ? "item" : "items"} in menu`;
  const query = dom.menuManagerSearch.value.trim().toLowerCase();
  const filteredItems = state.menuItems.filter((item) => {
    if (!query) {
      return true;
    }
    return item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      String(item.itemNumber).includes(query) ||
      padItemNumber(item.itemNumber).includes(query);
  });

  if (!filteredItems.length) {
    dom.menuItemsTable.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="empty-state">No menu item matches the current search.</div>
        </td>
      </tr>
    `;
    return;
  }

  dom.menuItemsTable.innerHTML = filteredItems.map((item) => {
    const priceLabel = item.pricing.sizes.length === 1
      ? `${item.pricing.sizes[0].label}: ${formatCurrency(item.pricing.sizes[0].price)}`
      : item.pricing.sizes.map((size) => `${size.label}: ${formatCurrency(size.price)}`).join(" / ");

    return `
      <tr>
        <td><span class="item-code">#${padItemNumber(item.itemNumber)}</span></td>
        <td>
          <strong>${escapeHtml(item.name)}</strong>
          <div class="helper-note">ID: ${escapeHtml(item.id)}</div>
        </td>
        <td>${escapeHtml(item.category)}</td>
        <td>${escapeHtml(priceLabel)}</td>
        <td>
          <button class="table-button" type="button" data-action="edit-menu" data-menu-id="${escapeHtml(item.id)}">Edit</button>
        </td>
        <td>
          <button class="table-button danger" type="button" data-action="delete-menu" data-menu-id="${escapeHtml(item.id)}">Delete</button>
        </td>
      </tr>
    `;
  }).join("");
}

function ensureSalesReviewDefaults() {
  if (!dom.salesDayInput.value) {
    dom.salesDayInput.value = getDayKey(new Date());
  }
  if (!dom.salesMonthInput.value) {
    dom.salesMonthInput.value = getMonthKey(new Date());
  }
}

function renderSalesSummaryTable(target, groups, { isMonth = false } = {}) {
  if (!target) {
    return;
  }

  if (!groups.length) {
    target.innerHTML = `
      <tr>
        <td colspan="5">
          <div class="empty-state">No saved bills yet.</div>
        </td>
      </tr>
    `;
    return;
  }

  target.innerHTML = groups.map((group) => `
    <tr>
      <td>${escapeHtml(isMonth ? formatMonthLabel(group.key) : formatDayLabel(group.key))}</td>
      <td>${group.metrics.billCount}</td>
      <td>${formatCurrency(group.metrics.paidTotal)}</td>
      <td>${group.metrics.unpaidCount}</td>
      <td>${formatCurrency(group.metrics.salesTotal)}</td>
    </tr>
  `).join("");
}

function renderHistoryAnalytics() {
  ensureSalesReviewDefaults();

  const selectedDay = dom.salesDayInput.value || getDayKey(new Date());
  const selectedMonth = dom.salesMonthInput.value || getMonthKey(new Date());
  const dayBills = state.bills.filter((bill) => getDayKey(bill.createdAt) === selectedDay);
  const monthBills = state.bills.filter((bill) => getMonthKey(bill.createdAt) === selectedMonth);
  const dayMetrics = calculateSalesMetrics(dayBills);
  const monthMetrics = calculateSalesMetrics(monthBills);
  const dailyGroups = groupBillsByKey(getDayKey);
  const monthlyGroups = groupBillsByKey(getMonthKey);

  dom.selectedDayLabel.textContent = formatDayLabel(selectedDay);
  dom.selectedMonthLabel.textContent = formatMonthLabel(selectedMonth);
  dom.dayBillsCount.textContent = String(dayMetrics.billCount);
  dom.daySalesTotal.textContent = formatCurrency(dayMetrics.salesTotal);
  dom.dayPaidTotal.textContent = formatCurrency(dayMetrics.paidTotal);
  dom.dayUnpaidCount.textContent = String(dayMetrics.unpaidCount);
  dom.monthBillsCount.textContent = String(monthMetrics.billCount);
  dom.monthSalesTotal.textContent = formatCurrency(monthMetrics.salesTotal);
  dom.monthPaidTotal.textContent = formatCurrency(monthMetrics.paidTotal);
  dom.monthUnpaidCount.textContent = String(monthMetrics.unpaidCount);

  renderSalesSummaryTable(dom.dailySalesTable, dailyGroups.slice(0, 31));
  renderSalesSummaryTable(dom.monthlySalesTable, monthlyGroups.slice(0, 12), { isMonth: true });
}

function renderHistoryTable() {
  const query = dom.historySearch.value.trim().toLowerCase();
  const filter = dom.historyStatusFilter.value;
  const filteredBills = state.bills.filter((bill) => {
    const matchesQuery = !query || [
      bill.billNumber,
      bill.tableNumber,
      bill.customerName,
      bill.mobileNumber
    ].join(" ").toLowerCase().includes(query);
    const matchesStatus = filter === "all"
      ? true
      : filter === "outstanding"
        ? isOutstandingStatus(bill.paymentStatus)
        : bill.paymentStatus === filter;
    return matchesQuery && matchesStatus;
  });

  dom.historyCountBadge.textContent = `${filteredBills.length} ${filteredBills.length === 1 ? "saved bill" : "saved bills"}`;

  if (!filteredBills.length) {
    dom.historyTable.innerHTML = `
      <tr>
        <td colspan="8">
          <div class="empty-state">No bill matches the current filters.</div>
        </td>
      </tr>
    `;
    return;
  }

  dom.historyTable.innerHTML = filteredBills.map((bill) => {
    const totals = calculateBillTotals(bill);
    const markPaidButton = isOutstandingStatus(bill.paymentStatus)
      ? `<button class="table-button alt" type="button" data-action="mark-paid" data-bill-id="${escapeHtml(bill.id)}">Mark Paid</button>`
      : "";

    return `
      <tr>
        <td>${escapeHtml(bill.billNumber)}</td>
        <td>${createTableBadgeMarkup(bill.tableNumber, { compact: true })}</td>
        <td>${escapeHtml(bill.customerName || "Walk-in")}</td>
        <td>${escapeHtml(formatDateTime(bill.createdAt))}</td>
        <td>${escapeHtml(bill.paymentMode)}</td>
        <td>${escapeHtml(bill.paymentStatus)}</td>
        <td>${formatCurrency(totals.grandTotal)}</td>
        <td>
          <div class="row-actions">
            <button class="table-button" type="button" data-action="edit-bill" data-bill-id="${escapeHtml(bill.id)}">Edit</button>
            <button class="table-button alt" type="button" data-action="send-whatsapp" data-bill-id="${escapeHtml(bill.id)}">WhatsApp</button>
            <button class="table-button alt" type="button" data-action="reprint-bill" data-bill-id="${escapeHtml(bill.id)}">Reprint</button>
            <button class="table-button alt" type="button" data-action="copy-bill" data-bill-id="${escapeHtml(bill.id)}">Open Copy</button>
            ${markPaidButton}
            <button class="table-button danger" type="button" data-action="delete-bill" data-bill-id="${escapeHtml(bill.id)}">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function buildUpiPaymentUrl(billLike, totals = calculateBillTotals(billLike)) {
  const params = new URLSearchParams({
    pa: billLike.upiId || getCurrentUpiId(),
    pn: billLike.upiName || getCurrentUpiName(),
    am: totals.grandTotal.toFixed(2),
    cu: "INR",
    tn: `${BUSINESS_NAME} ${billLike.billNumber || ""}`.trim()
  });
  return `upi://pay?${params.toString()}`;
}

function encodeSharedBillPayload(value) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(value))));
}

function createBillSharePayload(billLike) {
  return {
    version: 1,
    businessName: BUSINESS_NAME,
    billNumber: billLike.billNumber,
    customerName: billLike.customerName || "",
    tableNumber: billLike.tableNumber || "",
    mobileNumber: billLike.mobileNumber || "",
    createdAt: billLike.createdAt || new Date().toISOString(),
    openedAt: billLike.openedAt || billLike.createdAt || new Date().toISOString(),
    paymentMode: billLike.paymentMode || "Cash",
    paymentStatus: billLike.paymentStatus || "Paid",
    discountType: billLike.discountType || "flat",
    discountValue: roundMoney(Number(billLike.discountValue) || 0),
    gstPercentage: roundMoney(Number(billLike.gstPercentage) || 0),
    serviceChargePercentage: roundMoney(Number(billLike.serviceChargePercentage) || 0),
    upiId: billLike.upiId || getCurrentUpiId(),
    upiName: billLike.upiName || getCurrentUpiName(),
    items: (Array.isArray(billLike.items) ? billLike.items : []).map((item) => ({
      itemNumber: Number(item.itemNumber) || 0,
      name: String(item.name || "Unnamed Item"),
      sizeLabel: String(item.sizeLabel || "Regular"),
      rate: roundMoney(Number(item.rate) || 0),
      quantity: Math.max(1, Number(item.quantity) || 1),
      amount: roundMoney(Number(item.amount) || 0)
    }))
  };
}

function createSharedBillUrl(billLike) {
  const shareBaseUrl = getPublicBaseUrl();
  if (!shareBaseUrl) {
    return "";
  }

  try {
    const url = new URL(shareBaseUrl);
    url.searchParams.set("bill", encodeSharedBillPayload(createBillSharePayload(billLike)));
    return url.toString();
  } catch (error) {
    console.error("Unable to build shared bill URL", error);
    return "";
  }
}

function normalizeWhatsAppNumber(rawValue) {
  const digitsOnly = String(rawValue || "").replace(/\D/g, "");
  if (!digitsOnly) {
    return "";
  }

  const withoutLeadingZeroes = digitsOnly.replace(/^0+/, "");
  if (withoutLeadingZeroes.startsWith("91") && withoutLeadingZeroes.length === 12) {
    return withoutLeadingZeroes;
  }

  if (withoutLeadingZeroes.length === 10) {
    return `${getDefaultCountryCode()}${withoutLeadingZeroes}`;
  }

  return withoutLeadingZeroes;
}

function buildWhatsAppMessage(billLike) {
  const totals = calculateBillTotals(billLike);
  const shareUrl = createSharedBillUrl(billLike);
  const messageLines = [
    `${BUSINESS_NAME}`,
    `Bill No: ${billLike.billNumber}`,
    `Table: ${formatTableLabel(billLike.tableNumber)}`,
    `Amount: ${formatCurrency(totals.grandTotal)}`,
    `Payment Status: ${billLike.paymentStatus}`,
    `UPI ID: ${billLike.upiId || getCurrentUpiId()}`
  ];

  if (shareUrl) {
    messageLines.push(`Bill & QR: ${shareUrl}`);
  }

  return messageLines.join("\n");
}

function openWhatsAppForBill(billLike, { silent = false } = {}) {
  if (!billLike) {
    if (!silent) {
      setStatus("No bill is available to send on WhatsApp right now.", true);
    }
    return false;
  }

  const phoneNumber = normalizeWhatsAppNumber(billLike.mobileNumber);
  if (!phoneNumber) {
    if (!silent) {
      setStatus("Enter the customer's mobile number with country code support before sending WhatsApp.", true);
    }
    return false;
  }

  const message = buildWhatsAppMessage(billLike);
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  const popup = window.open(url, "_blank");
  if (!popup) {
    if (!silent) {
      setStatus("Allow pop-ups in the browser to open WhatsApp sharing.", true);
    }
    return false;
  }

  if ("whatsappSharedAt" in billLike) {
    billLike.whatsappSharedAt = new Date().toISOString();
  }

  if (!silent) {
    const shareUrl = createSharedBillUrl(billLike);
    setStatus(shareUrl
      ? "WhatsApp opened with the bill amount and online QR link."
      : "WhatsApp opened with the bill amount. Add your public website URL in Settings to include the QR bill link.");
  }
  return true;
}

function renderReceipt() {
  const activeOrder = getActiveOrder();

  if (!activeOrder) {
    dom.receiptPreview.innerHTML = `
      <div class="empty-state">
        Open a table to see the live receipt preview and UPI QR for the current amount.
      </div>
    `;
    return;
  }

  const totals = calculateBillTotals(activeOrder);
  const upiLink = buildUpiPaymentUrl(activeOrder, totals);
  const itemsMarkup = activeOrder.items.length
    ? activeOrder.items.map((item) => `
        <div class="receipt-item">
          <div>
            <div class="receipt-item-title">#${padItemNumber(item.itemNumber)} ${escapeHtml(item.name)}</div>
            <div class="receipt-item-sub">${escapeHtml(item.sizeLabel)} | Qty ${item.quantity} | ${formatCurrency(item.rate)} each</div>
          </div>
          <strong>${formatCurrency(item.amount)}</strong>
        </div>
      `).join("")
    : `<div class="empty-state">Add items to this table to build the bill and payment QR.</div>`;

  dom.receiptPreview.innerHTML = `
    <div class="receipt-header">
      <div class="receipt-brand">
        <img src="assets/logo.png" alt="${escapeHtml(BUSINESS_NAME)} logo">
        <div>
          <h3>${escapeHtml(BUSINESS_NAME)}</h3>
          <div class="helper-note">${escapeHtml(activeOrder.billNumber)}</div>
        </div>
      </div>
      ${createTableBadgeMarkup(activeOrder.tableNumber)}
    </div>

    <div class="receipt-meta">
      <span><strong>Customer:</strong> ${escapeHtml(activeOrder.customerName || "Walk-in customer")}</span>
      <span><strong>Opened:</strong> ${escapeHtml(formatDateTime(activeOrder.openedAt))}</span>
    </div>

    <div class="receipt-meta">
      <span><strong>Mobile:</strong> ${escapeHtml(activeOrder.mobileNumber || "Not provided")}</span>
      <span><strong>Items:</strong> ${activeOrder.items.length}</span>
    </div>

    <div class="receipt-items">${itemsMarkup}</div>

    <div class="receipt-totals">
      <div class="receipt-total-row"><span>Subtotal</span><strong>${formatCurrency(totals.subtotal)}</strong></div>
      <div class="receipt-total-row"><span>Discount</span><strong>- ${formatCurrency(totals.discountAmount)}</strong></div>
      <div class="receipt-total-row"><span>GST (${activeOrder.gstPercentage}%)</span><strong>${formatCurrency(totals.gstAmount)}</strong></div>
      <div class="receipt-total-row"><span>Service Charge (${activeOrder.serviceChargePercentage}%)</span><strong>${formatCurrency(totals.serviceChargeAmount)}</strong></div>
      <div class="receipt-total-row grand"><span>Grand Total</span><strong>${formatCurrency(totals.grandTotal)}</strong></div>
    </div>

    <div class="receipt-payment-row">
      <span><strong>Mode:</strong> ${escapeHtml(activeOrder.paymentMode)}</span>
      <span><strong>Status:</strong> ${escapeHtml(activeOrder.paymentStatus)}</span>
    </div>

    <div class="receipt-qr-card">
      <h3>Instant UPI Payment QR</h3>
      <p class="helper-note">Scan the QR to pay the exact bill amount instantly.</p>

      <div class="receipt-qr-wrap">
        <div class="receipt-qr-frame" id="receiptQr">
          <div class="helper-note">QR appears after items are added.</div>
        </div>

        <div class="receipt-qr-copy">
          <span><strong>UPI ID:</strong> ${escapeHtml(activeOrder.upiId || getCurrentUpiId())}</span>
          <span><strong>Payee:</strong> ${escapeHtml(activeOrder.upiName || getCurrentUpiName())}</span>
          <span><strong>Payable:</strong> ${formatCurrency(totals.grandTotal)}</span>
          <a class="receipt-link" href="${escapeHtml(upiLink)}">Pay Through UPI</a>
        </div>
      </div>
    </div>

    <div class="receipt-footer">
      Thank you for dining with ${escapeHtml(BUSINESS_NAME)}.
    </div>
  `;

  const qrHost = dom.receiptPreview.querySelector("#receiptQr");
  if (!qrHost) {
    return;
  }

  qrHost.innerHTML = "";
  if (!activeOrder.items.length || totals.grandTotal <= 0) {
    qrHost.innerHTML = `<div class="helper-note">QR appears after items are added.</div>`;
    return;
  }

  if (window.QRCode) {
    new window.QRCode(qrHost, {
      text: upiLink,
      width: 164,
      height: 164,
      colorDark: "#221108",
      colorLight: "#ffffff"
    });
  } else {
    qrHost.innerHTML = `<div class="helper-note">QR library unavailable.</div>`;
  }
}

function renderSettings() {
  dom.settingsUpiId.value = getCurrentUpiId();
  dom.settingsUpiName.value = getCurrentUpiName();
  dom.settingsPublicBaseUrl.value = state.settings.publicBaseUrl || "";
  dom.settingsDefaultCountryCode.value = getDefaultCountryCode();
  dom.settingsAutoWhatsAppPaid.checked = shouldAutoSharePaidBills();
  dom.adminPin.value = state.settings.adminPin;
  dom.billingPin.value = state.settings.billingPin;
}

function renderAll() {
  const activeOrder = getActiveOrder();
  renderAccessState();
  renderDashboardStats();
  renderCurrentOrderBadge();
  populateActiveOrderInputs();
  renderCategoryOptions();
  renderMenuPricingMode();
  renderItemOptions();
  renderBillItemsTable();
  renderOpenTablesList();
  renderReceipt();
  renderMenuTable();
  renderHistoryAnalytics();
  renderHistoryTable();
  renderSettings();
  toggleOrderControls(Boolean(activeOrder), Boolean(activeOrder && activeOrder.items.length));
  if (!activeOrder) {
    dom.itemSelect.disabled = true;
    dom.itemSize.disabled = true;
  }
  dom.statusMessage.textContent = state.statusText;
}

function scrollToItemSelection() {
  dom.itemSelectionPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function createBlankOpenOrder() {
  const order = createOpenOrder({ isStaticTable: false });
  state.openOrders.push(order);
  state.activeOrderId = order.id;
  persistOpenOrders();
  setCurrentPage("billing");
  setStatus("Blank table workspace opened.");
  renderAll();
  scrollToItemSelection();
}

function buildTableLabels(baseLabel, count) {
  const trimmedBase = baseLabel.trim();
  if (count === 1) {
    return [trimmedBase];
  }

  if (!trimmedBase) {
    throw new Error("Enter the starting table number when opening multiple tables.");
  }

  if (/^\d+$/.test(trimmedBase)) {
    const start = Number(trimmedBase);
    return Array.from({ length: count }, (_, index) => String(start + index));
  }

  return Array.from({ length: count }, (_, index) => `${trimmedBase}-${index + 1}`);
}

function createTableOrders() {
  const tableBase = dom.createTableNumber.value.trim();
  const tableCount = Math.max(1, Number(dom.createTableCount.value) || 1);
  const customerName = dom.createCustomerName.value.trim();

  let labels;
  try {
    labels = buildTableLabels(tableBase, tableCount);
  } catch (error) {
    setStatus(error.message, true);
    return;
  }

  const createdOrders = [];
  const skippedTables = [];

  labels.forEach((label) => {
    const normalizedLabel = String(label || "").trim();
    const existingTable = normalizedLabel
      ? findStaticTableOrder(normalizedLabel)
      : null;

    if (existingTable) {
      if (isBusyOrder(existingTable)) {
        skippedTables.push(normalizedLabel);
        return;
      }

      resetOrderWorkspace(existingTable, {
        customerName,
        tableNumber: normalizedLabel
      });
      createdOrders.push(existingTable);
      return;
    }

    const order = createOpenOrder({
      tableNumber: normalizedLabel,
      customerName,
      isStaticTable: Boolean(normalizedLabel)
    });
    state.openOrders.push(order);
    createdOrders.push(order);
  });

  if (!createdOrders.length) {
    if (skippedTables.length) {
      setStatus(`These tables are already active: ${skippedTables.join(", ")}.`, true);
      return;
    }
  }

  state.activeOrderId = createdOrders[createdOrders.length - 1].id;
  persistOpenOrders();
  dom.createTableNumber.value = "";
  dom.createTableCount.value = "1";
  dom.createCustomerName.value = "";

  const createdLabels = createdOrders.map((order) => formatTableLabel(order.tableNumber)).join(", ");
  const skippedMessage = skippedTables.length ? ` Skipped already open tables: ${skippedTables.join(", ")}.` : "";
  setCurrentPage("billing");
  setStatus(`Ready on ${createdOrders.length} ${createdOrders.length === 1 ? "table" : "tables"}: ${createdLabels}.${skippedMessage}`);
  renderAll();
  scrollToItemSelection();
}

function switchActiveOrder(orderId, { scrollToItems = false } = {}) {
  if (!state.openOrders.some((order) => order.id === orderId)) {
    return;
  }

  syncActiveOrderFromInputs();
  state.activeOrderId = orderId;
  persistOpenOrders();
  setCurrentPage("billing");
  setStatus(`Now working on ${formatTableLabel(getActiveOrder().tableNumber)}.`);
  renderAll();

  if (scrollToItems) {
    scrollToItemSelection();
  }
}

function closeOrder(orderId = state.activeOrderId) {
  const orderIndex = state.openOrders.findIndex((entry) => entry.id === orderId);
  if (orderIndex < 0) {
    return;
  }

  const order = state.openOrders[orderIndex];
  const hasProgress = hasOrderProgress(order);

  if (order.isStaticTable && isAvailableTableOrder(order)) {
    setStatus(`${formatTableLabel(order.tableNumber)} is already closed and ready for the next guest.`);
    renderAll();
    return;
  }

  if (hasProgress) {
    const message = order.sourceBillId
      ? `Cancel editing ${order.billNumber} and close this working table?`
      : order.isStaticTable
        ? `Close ${formatTableLabel(order.tableNumber)} and clear its current items for the next guest?`
        : `Close ${formatTableLabel(order.tableNumber)} and remove its current working order?`;
    if (!window.confirm(message)) {
      return;
    }
  }

  closeOrRecycleOrder(order);
  persistOpenOrders();
  setStatus(order.sourceBillId ? "Bill edit cancelled." : order.isStaticTable ? "Table closed and kept ready for reuse." : "Table closed.");
  renderAll();
}

function addItemToActiveOrder() {
  const activeOrder = syncActiveOrderFromInputs();
  const menuItem = getSelectedMenuItem();
  const quantity = Number(dom.itemQuantity.value);

  if (!activeOrder) {
    setStatus("Open a table order before adding items.", true);
    return;
  }

  if (!menuItem) {
    setStatus("Select a menu item before adding.", true);
    return;
  }

  if (!Number.isFinite(quantity) || quantity <= 0) {
    setStatus("Quantity must be at least 1.", true);
    return;
  }

  const sizeLabel = dom.itemSize.value || menuItem.pricing.sizes[0].label;
  const size = menuItem.pricing.sizes.find((entry) => entry.label === sizeLabel) || menuItem.pricing.sizes[0];
  const rate = roundMoney(size.price);

  activeOrder.items.push(normalizeLineItem({
    menuItemId: menuItem.id,
    itemNumber: menuItem.itemNumber,
    name: menuItem.name,
    category: menuItem.category,
    sizeLabel: size.label,
    rate,
    quantity
  }));
  activeOrder.updatedAt = new Date().toISOString();
  persistOpenOrders();
  dom.itemQuantity.value = "1";
  setStatus(`${menuItem.name} added to ${formatTableLabel(activeOrder.tableNumber)}.`);
  renderAll();
  dom.itemNumberSearch.focus();
  if (typeof dom.itemNumberSearch.select === "function") {
    dom.itemNumberSearch.select();
  }
}

function removeActiveOrderLine(lineId) {
  const activeOrder = getActiveOrder();
  if (!activeOrder) {
    return;
  }

  activeOrder.items = activeOrder.items.filter((item) => item.lineId !== lineId);
  activeOrder.updatedAt = new Date().toISOString();
  persistOpenOrders();
  setStatus(`Item removed from ${formatTableLabel(activeOrder.tableNumber)}.`);
  renderAll();
}

function saveActiveOrder() {
  const activeOrder = syncActiveOrderFromInputs();
  if (!activeOrder) {
    setStatus("Open a table order first.", true);
    return;
  }

  setStatus(`${formatTableLabel(activeOrder.tableNumber)} saved. You can switch to another table any time.`);
  renderAll();
}

function sendActiveOrderOnWhatsApp() {
  const activeOrder = syncActiveOrderFromInputs();
  if (!activeOrder) {
    setStatus("Open a table before sending WhatsApp.", true);
    return;
  }

  if (!activeOrder.items.length) {
    setStatus("Add at least one item before sending WhatsApp.", true);
    return;
  }

  openWhatsAppForBill(activeOrder);
}

function finalizeOrder(orderId = state.activeOrderId) {
  const orderIndex = state.openOrders.findIndex((entry) => entry.id === orderId);
  if (orderIndex < 0) {
    setStatus("Open a table first.", true);
    return;
  }

  if (orderId === state.activeOrderId) {
    syncActiveOrderFromInputs();
  }

  const order = state.openOrders[orderIndex];
  if (!order.items.length) {
    setStatus("Add at least one item before generating the final bill.", true);
    return;
  }

  if (order.sourceBillId) {
    const billIndex = state.bills.findIndex((bill) => bill.id === order.sourceBillId);
    const updatedBill = normalizeBill({
      ...clone(order),
      id: order.sourceBillId,
      billNumber: order.billNumber,
      createdAt: order.sourceCreatedAt || state.bills[billIndex]?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    if (billIndex >= 0) {
      state.bills[billIndex] = updatedBill;
    } else {
      state.bills.unshift(updatedBill);
    }

    closeOrRecycleOrder(order);
    const shouldAutoShare = shouldAutoSharePaidBills() && updatedBill.paymentStatus === "Paid";
    persistBills();
    persistOpenOrders();
    if (shouldAutoShare && openWhatsAppForBill(updatedBill, { silent: true })) {
      persistBills();
      setStatus(`Bill ${updatedBill.billNumber} updated and WhatsApp opened automatically.`);
      renderAll();
      return;
    }
    setStatus(`Bill ${updatedBill.billNumber} updated successfully.`);
    renderAll();
    return;
  }

  const billRecord = normalizeBill({
    ...clone(order),
    id: createId("bill"),
    billNumber: order.billNumber,
    createdAt: new Date().toISOString(),
    openedAt: order.openedAt
  });

  state.bills.unshift(billRecord);
  closeOrRecycleOrder(order);

  const shouldAutoShare = shouldAutoSharePaidBills() && billRecord.paymentStatus === "Paid";
  persistBills();
  persistOpenOrders();
  if (shouldAutoShare && openWhatsAppForBill(billRecord, { silent: true })) {
    persistBills();
    setStatus(`${formatTableLabel(order.tableNumber)} finalized as bill ${billRecord.billNumber}. WhatsApp opened automatically.`);
    renderAll();
    return;
  }
  setStatus(`${formatTableLabel(order.tableNumber)} finalized as bill ${billRecord.billNumber}.`);
  renderAll();
}

function clearMenuForm() {
  dom.editingMenuId.value = "";
  dom.menuItemNumber.value = String(getNextMenuItemNumber());
  dom.menuItemName.value = "";
  dom.menuCategory.value = "";
  dom.menuPricingMode.value = "single";
  dom.menuSinglePrice.value = "";
  dom.menuHalfPrice.value = "";
  dom.menuFullPrice.value = "";
  renderMenuPricingMode();
}

function saveMenuForm(event) {
  event.preventDefault();
  if (!isAdmin()) {
    setStatus("Only Super User can change menu items.", true);
    return;
  }

  const itemNumber = Number(dom.menuItemNumber.value);
  const name = dom.menuItemName.value.trim();
  const category = dom.menuCategory.value.trim();
  const pricingMode = dom.menuPricingMode.value;
  const editingId = dom.editingMenuId.value;

  if (!Number.isInteger(itemNumber) || itemNumber <= 0) {
    setStatus("Menu item number must be a positive whole number.", true);
    return;
  }

  if (!name || !category) {
    setStatus("Menu item name and category are required.", true);
    return;
  }

  const duplicateNumber = state.menuItems.find((item) => item.itemNumber === itemNumber && item.id !== editingId);
  if (duplicateNumber) {
    setStatus(`Item number ${padItemNumber(itemNumber)} is already assigned to ${duplicateNumber.name}.`, true);
    return;
  }

  let pricing;
  if (pricingMode === "dual") {
    const halfPrice = roundMoney(Number(dom.menuHalfPrice.value) || 0);
    const fullPrice = roundMoney(Number(dom.menuFullPrice.value) || 0);
    if (halfPrice <= 0 || fullPrice <= 0 || fullPrice < halfPrice) {
      setStatus("Enter valid Half and Full prices. Full price must be greater than or equal to Half price.", true);
      return;
    }

    pricing = {
      defaultSize: "half",
      sizes: [
        { label: "Half", price: halfPrice },
        { label: "Full", price: fullPrice }
      ]
    };
  } else {
    const singlePrice = roundMoney(Number(dom.menuSinglePrice.value) || 0);
    if (singlePrice <= 0) {
      setStatus("Item price must be greater than 0.", true);
      return;
    }

    pricing = {
      defaultSize: "regular",
      sizes: [
        { label: "Regular", price: singlePrice }
      ]
    };
  }

  const normalizedItem = {
    id: editingId || createId("menu"),
    itemNumber,
    name,
    category,
    pricing
  };

  if (editingId) {
    state.menuItems = state.menuItems.map((item) => item.id === editingId ? normalizedItem : item);
    setStatus(`${name} updated in the menu.`);
  } else {
    state.menuItems.push(normalizedItem);
    setStatus(`${name} added to the menu.`);
  }

  persistMenuItems();
  clearMenuForm();
  renderAll();
}

function startEditingMenuItem(menuId) {
  const item = state.menuItems.find((entry) => entry.id === menuId);
  if (!item) {
    return;
  }

  dom.editingMenuId.value = item.id;
  dom.menuItemNumber.value = String(item.itemNumber);
  dom.menuItemName.value = item.name;
  dom.menuCategory.value = item.category;

  if (item.pricing.sizes.length > 1) {
    const half = item.pricing.sizes.find((size) => size.label.toLowerCase() === "half") || item.pricing.sizes[0];
    const full = item.pricing.sizes.find((size) => size.label.toLowerCase() === "full") || item.pricing.sizes[1] || item.pricing.sizes[0];
    dom.menuPricingMode.value = "dual";
    dom.menuHalfPrice.value = String(half.price);
    dom.menuFullPrice.value = String(full.price);
    dom.menuSinglePrice.value = "";
  } else {
    dom.menuPricingMode.value = "single";
    dom.menuSinglePrice.value = String(item.pricing.sizes[0].price);
    dom.menuHalfPrice.value = "";
    dom.menuFullPrice.value = "";
  }

  renderMenuPricingMode();
  setCurrentPage("menu");
  setStatus(`Editing menu item ${item.name}.`);
}

function deleteMenuItem(menuId) {
  if (!isAdmin()) {
    setStatus("Only Super User can delete menu items.", true);
    return;
  }

  const item = state.menuItems.find((entry) => entry.id === menuId);
  if (!item) {
    return;
  }

  if (!window.confirm(`Delete menu item ${item.name} (#${padItemNumber(item.itemNumber)})?`)) {
    return;
  }

  state.menuItems = state.menuItems.filter((entry) => entry.id !== menuId);
  persistMenuItems();
  if (dom.editingMenuId.value === menuId) {
    clearMenuForm();
  }
  setStatus(`${item.name} deleted from the menu.`);
  renderAll();
}

function createOpenOrderCopyFromBill(billId) {
  const bill = state.bills.find((entry) => entry.id === billId);
  if (!bill) {
    return;
  }

  const reusableTable = findStaticTableOrder(bill.tableNumber, { onlyAvailable: true });
  const copiedOrder = reusableTable || createOpenOrder({
    customerName: bill.customerName,
    tableNumber: bill.tableNumber,
    mobileNumber: bill.mobileNumber,
    paymentMode: bill.paymentMode,
    paymentStatus: bill.paymentStatus,
    discountType: bill.discountType,
    discountValue: bill.discountValue,
    gstPercentage: bill.gstPercentage,
    serviceChargePercentage: bill.serviceChargePercentage,
    items: clone(bill.items),
    upiId: getCurrentUpiId(),
    upiName: getCurrentUpiName(),
    isStaticTable: false
  });

  if (reusableTable) {
    loadBillIntoOrder(reusableTable, bill);
  } else {
    state.openOrders.push(copiedOrder);
  }

  state.activeOrderId = copiedOrder.id;
  persistOpenOrders();
  setCurrentPage("billing");
  setStatus(`Opened a new working copy from bill ${bill.billNumber}.`);
  renderAll();
  scrollToItemSelection();
}

function editSavedBill(billId) {
  if (!isAdmin()) {
    setStatus("Only Super User can edit saved bills.", true);
    return;
  }

  const existingOrder = state.openOrders.find((order) => order.sourceBillId === billId);
  if (existingOrder) {
    state.activeOrderId = existingOrder.id;
    persistOpenOrders();
    setCurrentPage("billing");
    setStatus(`Resumed editing ${existingOrder.billNumber}.`);
    renderAll();
    scrollToItemSelection();
    return;
  }

  const bill = state.bills.find((entry) => entry.id === billId);
  if (!bill) {
    return;
  }

  const reusableTable = findStaticTableOrder(bill.tableNumber, { onlyAvailable: true });
  const editableOrder = reusableTable || createOpenOrder({
    customerName: bill.customerName,
    tableNumber: bill.tableNumber,
    mobileNumber: bill.mobileNumber,
    paymentMode: bill.paymentMode,
    paymentStatus: bill.paymentStatus,
    discountType: bill.discountType,
    discountValue: bill.discountValue,
    gstPercentage: bill.gstPercentage,
    serviceChargePercentage: bill.serviceChargePercentage,
    items: clone(bill.items),
    billNumber: bill.billNumber,
    openedAt: bill.openedAt || bill.createdAt,
    updatedAt: new Date().toISOString(),
    sourceBillId: bill.id,
    sourceCreatedAt: bill.createdAt,
    upiId: bill.upiId || getCurrentUpiId(),
    upiName: bill.upiName || getCurrentUpiName(),
    isStaticTable: false
  });

  if (reusableTable) {
    loadBillIntoOrder(reusableTable, bill, { isEditing: true });
  } else {
    state.openOrders.push(editableOrder);
  }

  state.activeOrderId = editableOrder.id;
  persistOpenOrders();
  setCurrentPage("billing");
  setStatus(`Editing saved bill ${bill.billNumber}.`);
  renderAll();
  scrollToItemSelection();
}

function deleteSavedBill(billId) {
  if (!isAdmin()) {
    setStatus("Only Super User can delete saved bills.", true);
    return;
  }

  const bill = state.bills.find((entry) => entry.id === billId);
  if (!bill) {
    return;
  }

  if (!window.confirm(`Delete saved bill ${bill.billNumber}? This cannot be undone.`)) {
    return;
  }

  state.bills = state.bills.filter((entry) => entry.id !== billId);
  state.openOrders = state.openOrders.flatMap((order) => {
    if (order.sourceBillId !== billId) {
      return [order];
    }

    if (order.isStaticTable) {
      resetOrderWorkspace(order);
      return [order];
    }

    return [];
  });
  if (!state.openOrders.some((order) => order.id === state.activeOrderId)) {
    state.activeOrderId = state.openOrders[0]?.id || "";
  }
  persistBills();
  persistOpenOrders();
  setStatus(`Deleted bill ${bill.billNumber}.`);
  renderAll();
}

function markBillAsPaid(billId) {
  if (!isAdmin()) {
    setStatus("Only Super User can change saved bill status.", true);
    return;
  }

  const bill = state.bills.find((entry) => entry.id === billId);
  if (!bill) {
    return;
  }

  if (!isOutstandingStatus(bill.paymentStatus)) {
    setStatus(`Bill ${bill.billNumber} is already marked as Paid.`);
    return;
  }

  bill.paymentStatus = "Paid";
  bill.updatedAt = new Date().toISOString();
  persistBills();
  setStatus(`Bill ${bill.billNumber} marked as Paid.`);
  renderAll();
}

function attemptLogin() {
  const selectedRole = dom.loginRole.value;
  const pin = dom.loginPin.value.trim();
  const expectedPin = selectedRole === "admin" ? state.settings.adminPin : state.settings.billingPin;

  if (!pin) {
    dom.loginError.textContent = "Enter the PIN to continue.";
    return;
  }

  if (pin !== expectedPin) {
    dom.loginError.textContent = "Incorrect PIN.";
    return;
  }

  state.currentUserRole = selectedRole;
  persistSessionRole();
  dom.loginPin.value = "";
  dom.loginError.textContent = "";
  setCurrentPage("billing");
  setStatus(selectedRole === "admin" ? "Super User access granted." : "Billing User access granted.");
  renderAll();
}

function logoutUser() {
  state.currentUserRole = "";
  persistSessionRole();
  dom.loginPin.value = "";
  dom.loginError.textContent = "";
  setStatus("Logged off. Enter a PIN to continue.");
  renderAll();
}

function savePaymentSettings() {
  if (!isAdmin()) {
    setStatus("Only Super User can change payment settings.", true);
    return;
  }

  const upiId = dom.settingsUpiId.value.trim();
  const upiName = dom.settingsUpiName.value.trim();
  const publicBaseUrl = dom.settingsPublicBaseUrl.value.trim();
  const defaultCountryCode = dom.settingsDefaultCountryCode.value.replace(/\D/g, "").slice(0, 4);
  const autoWhatsAppPaid = dom.settingsAutoWhatsAppPaid.checked;

  if (!upiId) {
    setStatus("UPI ID is required.", true);
    return;
  }

  if (publicBaseUrl) {
    try {
      new URL(publicBaseUrl);
    } catch (error) {
      setStatus("Enter a valid public website URL like https://your-domain.com/.", true);
      return;
    }
  }

  if (!defaultCountryCode) {
    setStatus("Default customer country code is required for WhatsApp.", true);
    return;
  }

  state.settings.upiId = upiId;
  state.settings.upiName = upiName || BUSINESS_NAME;
  state.settings.publicBaseUrl = publicBaseUrl;
  state.settings.defaultCountryCode = defaultCountryCode;
  state.settings.autoWhatsAppPaid = autoWhatsAppPaid;
  state.openOrders = state.openOrders.map((order) => ({
    ...order,
    upiId,
    upiName: state.settings.upiName
  }));
  persistSettings();
  persistOpenOrders();
  setStatus("Payment and WhatsApp settings updated.");
  renderAll();
}

function saveAccessSettings() {
  if (!isAdmin()) {
    setStatus("Only Super User can change access PINs.", true);
    return;
  }

  const adminPin = normalizePin(dom.adminPin.value, "");
  const billingPin = normalizePin(dom.billingPin.value, "");
  if (!adminPin || !billingPin) {
    setStatus("Both Super User and Billing User PINs are required.", true);
    return;
  }

  state.settings.adminPin = adminPin;
  state.settings.billingPin = billingPin;
  persistSettings();
  dom.adminPin.value = adminPin;
  dom.billingPin.value = billingPin;
  setStatus("Access PINs updated.");
}

function downloadBackup() {
  if (!isAdmin()) {
    setStatus("Only Super User can download a backup.", true);
    return;
  }

  const payload = {
    app: "royal-family-restaurant-dhaba-billing",
    version: 2,
    exportedAt: new Date().toISOString(),
    theme: dom.body.dataset.theme,
    billCounter: localStorage.getItem(STORAGE_KEYS.billCounter) || "0",
    settings: state.settings,
    menuItems: state.menuItems,
    bills: state.bills,
    openOrders: state.openOrders,
    activeOrderId: state.activeOrderId
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `royal-family-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
  setStatus("Backup file downloaded.");
}

async function restoreBackup() {
  if (!isAdmin()) {
    setStatus("Only Super User can restore a backup.", true);
    return;
  }

  const file = dom.restoreFileInput.files?.[0];
  if (!file) {
    setStatus("Choose a backup file first.", true);
    return;
  }

  if (!window.confirm("Restore the selected backup? Current local data will be replaced.")) {
    return;
  }

  try {
    const raw = await file.text();
    const parsed = JSON.parse(raw);

    state.settings = normalizeSettings(parsed.settings || DEFAULT_SETTINGS);
    state.menuItems = normalizeMenuItems(Array.isArray(parsed.menuItems) ? parsed.menuItems : clone(defaultMenuItems))
      .sort(sortMenuItemsByNumber);
    state.bills = (Array.isArray(parsed.bills) ? parsed.bills : [])
      .map(normalizeBill)
      .sort(sortBillsNewestFirst);
    state.openOrders = (Array.isArray(parsed.openOrders) ? parsed.openOrders : [])
      .map(createOpenOrder)
      .sort(sortOpenOrders);
    state.activeOrderId = state.openOrders.some((order) => order.id === parsed.activeOrderId)
      ? parsed.activeOrderId
      : (state.openOrders[0]?.id || "");

    localStorage.setItem(STORAGE_KEYS.billCounter, String(parsed.billCounter || "0"));
    persistSettings();
    persistMenuItems();
    persistBills();
    persistOpenOrders();
    applyTheme(parsed.theme === "dark" ? "dark" : "light");

    dom.restoreFileInput.value = "";
    setCurrentPage("billing");
    setStatus("Backup restored successfully.");
    renderAll();
  } catch (error) {
    console.error(error);
    setStatus("Backup restore failed. Check the file and try again.", true);
  }
}

function exportDayBillsToExcel() {
  if (!isAdmin()) {
    setStatus("Only Super User can export day-wise Excel reports.", true);
    return;
  }

  ensureSalesReviewDefaults();
  const selectedDay = dom.salesDayInput.value || getDayKey(new Date());
  const dayBills = state.bills.filter((bill) => getDayKey(bill.createdAt) === selectedDay);
  if (!dayBills.length) {
    setStatus(`No saved bills found for ${formatDayLabel(selectedDay)}.`, true);
    return;
  }

  if (!window.XLSX || !window.XLSX.utils) {
    setStatus("Excel export library is not available right now.", true);
    return;
  }

  const summary = calculateSalesMetrics(dayBills);
  const summaryRows = [
    ["Restaurant", BUSINESS_NAME],
    ["Report Type", "Day Wise Billing Export"],
    ["Selected Day", formatDayLabel(selectedDay)],
    ["Bill Count", summary.billCount],
    ["Sales Total", summary.salesTotal],
    ["Paid Collected", summary.paidTotal],
    ["Outstanding Bills", summary.unpaidCount],
    ["Outstanding Total", summary.unpaidTotal],
    ["UPI ID", getCurrentUpiId()]
  ];

  const billRows = [
    [
      "Bill No",
      "Table",
      "Customer",
      "Mobile",
      "Date/Time",
      "Payment Mode",
      "Payment Status",
      "Items Summary",
      "Subtotal",
      "Discount",
      "GST",
      "Service Charge",
      "Grand Total"
    ],
    ...dayBills.map((bill) => {
      const totals = calculateBillTotals(bill);
      return [
        bill.billNumber,
        formatTableLabel(bill.tableNumber),
        bill.customerName || "Walk-in",
        bill.mobileNumber || "",
        formatDateTime(bill.createdAt),
        bill.paymentMode,
        bill.paymentStatus,
        bill.items.map((item) => `#${padItemNumber(item.itemNumber)} ${item.name} x${item.quantity}`).join(" | "),
        totals.subtotal,
        totals.discountAmount,
        totals.gstAmount,
        totals.serviceChargeAmount,
        totals.grandTotal
      ];
    })
  ];

  const workbook = window.XLSX.utils.book_new();
  const summarySheet = window.XLSX.utils.aoa_to_sheet(summaryRows);
  const billsSheet = window.XLSX.utils.aoa_to_sheet(billRows);

  summarySheet["!cols"] = [
    { wch: 18 },
    { wch: 28 }
  ];

  billsSheet["!cols"] = [
    { wch: 18 },
    { wch: 16 },
    { wch: 24 },
    { wch: 16 },
    { wch: 24 },
    { wch: 14 },
    { wch: 14 },
    { wch: 44 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 14 },
    { wch: 14 }
  ];

  window.XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
  window.XLSX.utils.book_append_sheet(workbook, billsSheet, "Bills");

  const fileName = `Royal-Family-Day-Bills-${selectedDay}.xlsx`;
  window.XLSX.writeFile(workbook, fileName);
  setStatus(`Day-wise Excel exported for ${formatDayLabel(selectedDay)}.`);
}

function getQrDataUrl(text) {
  if (!window.QRCode || !text) {
    return "";
  }

  const container = document.createElement("div");
  new window.QRCode(container, {
    text,
    width: 160,
    height: 160,
    colorDark: "#221108",
    colorLight: "#ffffff"
  });

  const canvas = container.querySelector("canvas");
  if (canvas && typeof canvas.toDataURL === "function") {
    return canvas.toDataURL("image/png");
  }

  const image = container.querySelector("img");
  return image ? image.src : "";
}

function createPrintDocument(billLike) {
  const printableBill = billLike.createdAt ? billLike : {
    ...billLike,
    createdAt: new Date().toISOString()
  };
  const totals = calculateBillTotals(printableBill);
  const upiLink = buildUpiPaymentUrl(printableBill, totals);
  const qrImage = printableBill.items.length ? getQrDataUrl(upiLink) : "";
  const logoSrc = document.querySelector(".brand-logo")?.src || new URL("assets/logo.png", window.location.href).href;
  const printableTableBadge = createTableBadgeMarkup(printableBill.tableNumber);
  const itemRows = printableBill.items.map((item) => `
    <tr>
      <td>#${padItemNumber(item.itemNumber)}</td>
      <td>${escapeHtml(item.name)}<br><span class="muted">${escapeHtml(item.sizeLabel)}</span></td>
      <td>${formatCurrency(item.rate)}</td>
      <td>${item.quantity}</td>
      <td>${formatCurrency(item.amount)}</td>
    </tr>
  `).join("");

  return `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>${escapeHtml(printableBill.billNumber)}</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 24px; color: #1b120d; }
      h1, h2, h3, p { margin: 0; }
      .head { display: flex; justify-content: space-between; gap: 16px; align-items: center; margin-bottom: 18px; }
      .head img { width: 72px; height: 72px; border-radius: 16px; object-fit: cover; }
      .meta, .totals, .payment { margin-top: 14px; }
      .meta div, .payment div, .totals div { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 6px; }
      table { width: 100%; border-collapse: collapse; margin-top: 16px; }
      th, td { border-bottom: 1px solid #ddd; padding: 10px 8px; text-align: left; vertical-align: top; }
      th { background: #f6ecdc; }
      .muted { color: #765645; font-size: 12px; }
      .grand { font-size: 18px; font-weight: 700; }
      .table-badge { display: inline-flex; align-items: center; gap: 8px; font-weight: 700; color: #1b120d; }
      .table-badge-icon { width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; background: #f6ecdc; color: #a23f16; }
      .table-badge-icon svg { width: 14px; height: 14px; }
      .qr { display: flex; gap: 16px; align-items: center; border: 1px solid #eee2cd; border-radius: 18px; padding: 14px; margin-top: 18px; }
      .qr img { width: 150px; height: 150px; object-fit: contain; }
      .footer { margin-top: 18px; text-align: center; color: #765645; }
    </style>
  </head>
  <body>
    <div class="head">
      <div style="display:flex; align-items:center; gap:14px;">
        <img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(BUSINESS_NAME)} logo">
        <div>
          <h1>${escapeHtml(BUSINESS_NAME)}</h1>
          <p>${escapeHtml(printableBill.billNumber)}</p>
        </div>
      </div>
      <div>${printableTableBadge}</div>
    </div>

    <div class="meta">
      <div><span>Customer</span><strong>${escapeHtml(printableBill.customerName || "Walk-in customer")}</strong></div>
      <div><span>Opened</span><strong>${escapeHtml(formatDateTime(printableBill.openedAt || printableBill.createdAt))}</strong></div>
      <div><span>Mobile</span><strong>${escapeHtml(printableBill.mobileNumber || "Not provided")}</strong></div>
    </div>

    <table>
      <thead>
        <tr>
          <th>No.</th>
          <th>Item</th>
          <th>Rate</th>
          <th>Qty</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>${itemRows}</tbody>
    </table>

    <div class="totals">
      <div><span>Subtotal</span><strong>${formatCurrency(totals.subtotal)}</strong></div>
      <div><span>Discount</span><strong>- ${formatCurrency(totals.discountAmount)}</strong></div>
      <div><span>GST</span><strong>${formatCurrency(totals.gstAmount)}</strong></div>
      <div><span>Service Charge</span><strong>${formatCurrency(totals.serviceChargeAmount)}</strong></div>
      <div class="grand"><span>Grand Total</span><strong>${formatCurrency(totals.grandTotal)}</strong></div>
    </div>

    <div class="payment">
      <div><span>Payment Mode</span><strong>${escapeHtml(printableBill.paymentMode)}</strong></div>
      <div><span>Payment Status</span><strong>${escapeHtml(printableBill.paymentStatus)}</strong></div>
    </div>

    <div class="qr">
      ${qrImage ? `<img src="${qrImage}" alt="UPI QR">` : ""}
      <div>
        <h3>Instant UPI Payment</h3>
        <p><strong>UPI ID:</strong> ${escapeHtml(printableBill.upiId || getCurrentUpiId())}</p>
        <p><strong>Payee:</strong> ${escapeHtml(printableBill.upiName || getCurrentUpiName())}</p>
        <p><strong>Payable:</strong> ${formatCurrency(totals.grandTotal)}</p>
      </div>
    </div>

    <div class="footer">Thank you for dining with ${escapeHtml(BUSINESS_NAME)}.</div>
  </body>
  </html>`;
}

function printBill(billLike) {
  if (!billLike || !billLike.items.length) {
    setStatus("Add items before printing a bill.", true);
    return;
  }

  const popup = window.open("", "_blank", "width=900,height=900");
  if (!popup) {
    setStatus("Allow pop-ups in the browser to print bills.", true);
    return;
  }

  popup.document.write(createPrintDocument(billLike));
  popup.document.close();
  popup.focus();
  popup.onload = () => popup.print();
}

function escapePdfText(text) {
  return String(text)
    .normalize("NFKD")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapPdfLine(text, width = 78) {
  const words = String(text).split(/\s+/).filter(Boolean);
  if (!words.length) {
    return [""];
  }

  const lines = [];
  let current = "";

  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= width) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      current = word;
    }
  });

  if (current) {
    lines.push(current);
  }

  return lines;
}

function buildPdfBytes(billLike) {
  const printableBill = billLike.createdAt ? billLike : {
    ...billLike,
    createdAt: new Date().toISOString()
  };
  const totals = calculateBillTotals(printableBill);
  const lines = [
    BUSINESS_NAME,
    `Bill No: ${printableBill.billNumber}`,
    `Date: ${formatDateTime(printableBill.createdAt).replace(",", "")}`,
    `Customer: ${printableBill.customerName || "Walk-in customer"}`,
    `Table: ${formatTableLabel(printableBill.tableNumber)}`,
    `Mobile: ${printableBill.mobileNumber || "Not provided"}`,
    "-------------------------------------------",
    ...printableBill.items.flatMap((item) =>
      wrapPdfLine(`#${padItemNumber(item.itemNumber)} ${item.name} (${item.sizeLabel}) x ${item.quantity} @ INR ${item.rate.toFixed(2)} = INR ${item.amount.toFixed(2)}`)
    ),
    "-------------------------------------------",
    `Subtotal: INR ${totals.subtotal.toFixed(2)}`,
    `Discount: INR ${totals.discountAmount.toFixed(2)}`,
    `GST: INR ${totals.gstAmount.toFixed(2)}`,
    `Service Charge: INR ${totals.serviceChargeAmount.toFixed(2)}`,
    `Grand Total: INR ${totals.grandTotal.toFixed(2)}`,
    `Payment Mode: ${printableBill.paymentMode}`,
    `Payment Status: ${printableBill.paymentStatus}`,
    `UPI ID: ${printableBill.upiId || getCurrentUpiId()}`,
    "",
    `Thank you for dining with ${BUSINESS_NAME}.`
  ];

  const contentLines = ["BT", "/F1 11 Tf", "40 800 Td"];
  lines.forEach((line, index) => {
    if (index === 0) {
      contentLines.push(`(${escapePdfText(line)}) Tj`);
    } else {
      contentLines.push(`0 -15 Td (${escapePdfText(line)}) Tj`);
    }
  });
  contentLines.push("ET");

  const stream = contentLines.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Count 1 /Kids [3 0 R] >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj"
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object) => {
    offsets.push(pdf.length);
    pdf += `${object}\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let index = 1; index < offsets.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

function downloadPdf(billLike) {
  if (!billLike || !billLike.items.length) {
    setStatus("Add items before downloading the PDF bill.", true);
    return;
  }

  const bytes = buildPdfBytes(billLike);
  const blob = new Blob([bytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${billLike.billNumber}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function refreshLiveOrderSummary() {
  syncCreditSelection();
  if (!getActiveOrder()) {
    renderReceipt();
    renderCurrentOrderBadge();
    return;
  }

  syncActiveOrderFromInputs();
  renderCurrentOrderBadge();
  renderOpenTablesList();
  renderReceipt();
  renderDashboardStats();
}

function handleAddItemEnter(event) {
  if (event.key !== "Enter") {
    return;
  }

  event.preventDefault();
  addItemToActiveOrder();
}

function handleBillItemsTableClick(event) {
  const button = event.target.closest("[data-action='remove-line']");
  if (!button) {
    return;
  }

  removeActiveOrderLine(button.dataset.lineId);
}

function handleOpenTablesClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  if (button.dataset.action === "switch-order") {
    switchActiveOrder(button.dataset.orderId, { scrollToItems: true });
    return;
  }

  if (button.dataset.action === "finalize-order") {
    finalizeOrder(button.dataset.orderId);
    return;
  }

  if (button.dataset.action === "close-order") {
    closeOrder(button.dataset.orderId);
  }
}

function handleMenuTableClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  if (button.dataset.action === "edit-menu") {
    startEditingMenuItem(button.dataset.menuId);
    return;
  }

  if (button.dataset.action === "delete-menu") {
    deleteMenuItem(button.dataset.menuId);
  }
}

function handleHistoryTableClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  const billId = button.dataset.billId;
  if (!billId) {
    return;
  }

  if (button.dataset.action === "edit-bill") {
    editSavedBill(billId);
    return;
  }

  if (button.dataset.action === "send-whatsapp") {
    const bill = state.bills.find((entry) => entry.id === billId);
    if (bill && openWhatsAppForBill(bill)) {
      persistBills();
      renderAll();
    }
    return;
  }

  if (button.dataset.action === "reprint-bill") {
    const bill = state.bills.find((entry) => entry.id === billId);
    if (bill) {
      printBill(bill);
    }
    return;
  }

  if (button.dataset.action === "copy-bill") {
    createOpenOrderCopyFromBill(billId);
    return;
  }

  if (button.dataset.action === "mark-paid") {
    markBillAsPaid(billId);
    return;
  }

  if (button.dataset.action === "delete-bill") {
    deleteSavedBill(billId);
  }
}

function bindEvents() {
  dom.themeToggle.addEventListener("click", () => {
    applyTheme(dom.body.dataset.theme === "dark" ? "light" : "dark");
    renderReceipt();
  });

  dom.switchUserButton.addEventListener("click", logoutUser);
  dom.loginButton.addEventListener("click", attemptLogin);
  dom.loginPin.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      attemptLogin();
    }
  });

  dom.navButtons.forEach((button) => {
    button.addEventListener("click", () => setCurrentPage(button.dataset.page));
  });

  dom.openBlankTableButton.addEventListener("click", createBlankOpenOrder);
  dom.createTableOrdersButton.addEventListener("click", createTableOrders);
  dom.openTablesList.addEventListener("click", handleOpenTablesClick);

  [
    dom.customerName,
    dom.tableNumber,
    dom.mobileNumber,
    dom.paymentMode,
    dom.paymentStatus,
    dom.discountType,
    dom.discountValue,
    dom.gstPercentage,
    dom.serviceChargePercentage
  ].forEach((element) => {
    element.addEventListener("input", refreshLiveOrderSummary);
    element.addEventListener("change", refreshLiveOrderSummary);
  });

  dom.itemNumberSearch.addEventListener("input", previewMenuItemByNumber);
  dom.itemNumberSearch.addEventListener("change", () => selectMenuItemByNumber());
  dom.itemNumberSearch.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") {
      return;
    }

    event.preventDefault();
    selectMenuItemByNumber({ focusQuantity: true });
  });
  dom.itemSearch.addEventListener("input", () => renderItemOptions());
  dom.itemSelect.addEventListener("change", renderSizeOptions);
  [dom.itemSearch, dom.itemSelect, dom.itemSize, dom.itemQuantity].forEach((element) => {
    element.addEventListener("keydown", handleAddItemEnter);
  });
  dom.addItemButton.addEventListener("click", addItemToActiveOrder);
  dom.saveOrderButton.addEventListener("click", saveActiveOrder);
  dom.finalizeBillButton.addEventListener("click", () => finalizeOrder());
  dom.sendWhatsAppButton.addEventListener("click", sendActiveOrderOnWhatsApp);
  dom.printBillButton.addEventListener("click", () => printBill(getActiveOrder()));
  dom.downloadPdfButton.addEventListener("click", () => downloadPdf(getActiveOrder()));
  dom.clearTableButton.addEventListener("click", () => closeOrder(state.activeOrderId));
  dom.billItemsTable.addEventListener("click", handleBillItemsTableClick);

  dom.menuPricingMode.addEventListener("change", renderMenuPricingMode);
  dom.menuForm.addEventListener("submit", saveMenuForm);
  dom.cancelEditButton.addEventListener("click", () => {
    clearMenuForm();
    setStatus("Menu form reset.");
  });
  dom.menuManagerSearch.addEventListener("input", renderMenuTable);
  dom.menuItemsTable.addEventListener("click", handleMenuTableClick);

  dom.salesDayInput.addEventListener("change", renderHistoryAnalytics);
  dom.salesMonthInput.addEventListener("change", renderHistoryAnalytics);
  dom.exportDayExcelButton.addEventListener("click", exportDayBillsToExcel);
  dom.historySearch.addEventListener("input", renderHistoryTable);
  dom.historyStatusFilter.addEventListener("change", renderHistoryTable);
  dom.historyTable.addEventListener("click", handleHistoryTableClick);

  dom.saveUpiSettingsButton.addEventListener("click", savePaymentSettings);
  dom.saveAccessButton.addEventListener("click", saveAccessSettings);
  dom.backupButton.addEventListener("click", downloadBackup);
  dom.restoreButton.addEventListener("click", () => {
    restoreBackup();
  });
}

initializeState();
bindEvents();
clearMenuForm();
renderAll();
