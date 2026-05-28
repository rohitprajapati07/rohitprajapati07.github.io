const sharedBillRoot = document.querySelector("#sharedBillRoot");

const sharedCurrencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2
});

const sharedDateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short"
});

function escapeSharedHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function roundSharedMoney(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function formatSharedCurrency(value) {
  return sharedCurrencyFormatter.format(Number(value || 0));
}

function formatSharedDateTime(value) {
  return sharedDateTimeFormatter.format(new Date(value));
}

function formatSharedTableLabel(tableNumber) {
  const raw = String(tableNumber || "").trim();
  if (!raw) {
    return "Unassigned Table";
  }
  if (/^table\s/i.test(raw)) {
    return raw;
  }
  return `Table ${raw}`;
}

function padSharedItemNumber(value) {
  const number = Number(value || 0);
  if (!Number.isInteger(number) || number <= 0) {
    return "---";
  }
  return String(number).padStart(3, "0");
}

function calculateSharedTotals(billLike) {
  const subtotal = roundSharedMoney((billLike.items || []).reduce((sum, item) => sum + Number(item.amount || 0), 0));
  const discountAmount = billLike.discountType === "percentage"
    ? roundSharedMoney(subtotal * ((Number(billLike.discountValue) || 0) / 100))
    : roundSharedMoney(Number(billLike.discountValue) || 0);
  const boundedDiscount = Math.min(discountAmount, subtotal);
  const taxableAmount = roundSharedMoney(subtotal - boundedDiscount);
  const gstAmount = roundSharedMoney(taxableAmount * ((Number(billLike.gstPercentage) || 0) / 100));
  const serviceChargeAmount = roundSharedMoney(taxableAmount * ((Number(billLike.serviceChargePercentage) || 0) / 100));
  const grandTotal = roundSharedMoney(taxableAmount + gstAmount + serviceChargeAmount);

  return {
    subtotal,
    discountAmount: boundedDiscount,
    gstAmount,
    serviceChargeAmount,
    grandTotal
  };
}

function buildSharedUpiUrl(billLike, totals) {
  const params = new URLSearchParams({
    pa: billLike.upiId || "",
    pn: billLike.upiName || billLike.businessName || "Restaurant",
    am: totals.grandTotal.toFixed(2),
    cu: "INR",
    tn: `${billLike.businessName || "Restaurant"} ${billLike.billNumber || ""}`.trim()
  });
  return `upi://pay?${params.toString()}`;
}

function decodeSharedBillPayload() {
  const params = new URLSearchParams(window.location.search);
  const rawBill = params.get("bill");
  if (!rawBill) {
    return null;
  }

  try {
    return JSON.parse(decodeURIComponent(escape(atob(rawBill))));
  } catch (error) {
    console.error("Unable to decode shared bill payload", error);
    return null;
  }
}

function renderSharedTableBadge(tableNumber) {
  return `
    <span class="table-badge">
      <span class="table-icon" aria-hidden="true">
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
      <span>${escapeSharedHtml(formatSharedTableLabel(tableNumber))}</span>
    </span>
  `;
}

function renderSharedBill() {
  const bill = decodeSharedBillPayload();
  if (!bill || !Array.isArray(bill.items) || !bill.items.length) {
    sharedBillRoot.innerHTML = `
      <div class="empty-state">
        This bill link is missing or invalid. Open the billing app and share the bill again.
      </div>
    `;
    return;
  }

  const totals = calculateSharedTotals(bill);
  const upiUrl = buildSharedUpiUrl(bill, totals);
  const itemsMarkup = bill.items.map((item) => `
    <tr>
      <td><span class="item-code">#${padSharedItemNumber(item.itemNumber)}</span></td>
      <td>
        <strong>${escapeSharedHtml(item.name)}</strong><br>
        <span class="muted">${escapeSharedHtml(item.sizeLabel || "Regular")}</span>
      </td>
      <td>${formatSharedCurrency(item.rate)}</td>
      <td>${item.quantity}</td>
      <td>${formatSharedCurrency(item.amount)}</td>
    </tr>
  `).join("");

  sharedBillRoot.innerHTML = `
    <div class="receipt-head">
      <div class="brand">
        <img src="assets/logo.png" alt="${escapeSharedHtml(bill.businessName || "Restaurant")} logo">
        <div>
          <h1>${escapeSharedHtml(bill.businessName || "Restaurant Bill")}</h1>
          <p class="muted">${escapeSharedHtml(bill.billNumber || "")}</p>
        </div>
      </div>
      ${renderSharedTableBadge(bill.tableNumber)}
    </div>

    <div class="meta-grid">
      <div class="meta-row">
        <span><strong>Customer:</strong> ${escapeSharedHtml(bill.customerName || "Walk-in customer")}</span>
        <span><strong>Opened:</strong> ${escapeSharedHtml(formatSharedDateTime(bill.openedAt || bill.createdAt))}</span>
      </div>
      <div class="meta-row">
        <span><strong>Mobile:</strong> ${escapeSharedHtml(bill.mobileNumber || "Not provided")}</span>
        <span><strong>Status:</strong> ${escapeSharedHtml(bill.paymentStatus || "Paid")}</span>
      </div>
    </div>

    <div class="items-wrap">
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
        <tbody>${itemsMarkup}</tbody>
      </table>
    </div>

    <div class="totals">
      <div class="total-row"><span>Subtotal</span><strong>${formatSharedCurrency(totals.subtotal)}</strong></div>
      <div class="total-row"><span>Discount</span><strong>- ${formatSharedCurrency(totals.discountAmount)}</strong></div>
      <div class="total-row"><span>GST</span><strong>${formatSharedCurrency(totals.gstAmount)}</strong></div>
      <div class="total-row"><span>Service Charge</span><strong>${formatSharedCurrency(totals.serviceChargeAmount)}</strong></div>
      <div class="total-row grand"><span>Grand Total</span><strong>${formatSharedCurrency(totals.grandTotal)}</strong></div>
    </div>

    <div class="payment-row" style="margin-top: 1rem;">
      <span><strong>Mode:</strong> ${escapeSharedHtml(bill.paymentMode || "Cash")}</span>
      <span><strong>UPI ID:</strong> ${escapeSharedHtml(bill.upiId || "")}</span>
    </div>

    <div class="qr-card">
      <h3>Pay Through UPI</h3>
      <p class="muted">Scan the QR or tap the UPI payment button below.</p>

      <div class="qr-wrap">
        <div class="qr-box" id="sharedBillQr"></div>
        <div class="qr-copy">
          <span><strong>Payee:</strong> ${escapeSharedHtml(bill.upiName || bill.businessName || "Restaurant")}</span>
          <span><strong>Payable:</strong> ${formatSharedCurrency(totals.grandTotal)}</span>
          <span><strong>Bill Date:</strong> ${escapeSharedHtml(formatSharedDateTime(bill.createdAt))}</span>
        </div>
      </div>
    </div>

    <div class="actions">
      <a class="button primary" href="${escapeSharedHtml(upiUrl)}">Pay Through UPI</a>
      <button class="button secondary" type="button" id="printSharedBillButton">Print Bill</button>
    </div>
  `;

  const qrTarget = document.querySelector("#sharedBillQr");
  if (qrTarget && window.QRCode) {
    new window.QRCode(qrTarget, {
      text: upiUrl,
      width: 172,
      height: 172,
      colorDark: "#221108",
      colorLight: "#ffffff"
    });
  } else if (qrTarget) {
    qrTarget.innerHTML = `<div class="muted">QR library unavailable.</div>`;
  }

  const printButton = document.querySelector("#printSharedBillButton");
  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }
}

renderSharedBill();
