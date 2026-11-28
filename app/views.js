export function escapeText(value) {
  return String(value).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
}

export function formatPrice(value) {
  return "$" + Number(value).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

export function discountPercent(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function discountDollars(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function verdictLabel(verdict) {
  if (verdict === "new-low") return "New low";
  if (verdict === "strong") return "Strong deal";
  return "Routine sale";
}

export function verdictClass(verdict) {
  if (verdict === "new-low") return "badge-new";
  if (verdict === "strong") return "badge-strong";
  return "badge-routine";
}

export function checkedLabel(iso) {
  const date = new Date(iso);
  return date.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC" }) + " UTC";
}

export function dealCard(deal) {
  const unit = deal.unit ? ' <span class="unit">' + escapeText(deal.unit) + "</span>" : "";
  return '<article class="card">'
    + '<div class="card-top"><span class="store">' + escapeText(deal.store) + '</span>'
    + '<span class="badge ' + verdictClass(deal.verdict) + '">' + verdictLabel(deal.verdict) + '</span></div>'
    + '<h3><a href="#/deal/' + encodeURIComponent(deal.id) + '">' + escapeText(deal.title) + '</a></h3>'
    + '<p class="category">' + escapeText(deal.category) + '</p>'
    + '<p class="prices"><span class="sale">' + formatPrice(deal.price) + unit + '</span> '
    + '<s>' + formatPrice(deal.was) + '</s> '
    + '<span class="off">' + discountPercent(deal) + '% off</span></p>'
    + '<p class="save">You save ' + formatPrice(discountDollars(deal)) + unit + '</p>'
    + '<p class="why">' + escapeText(deal.why) + '</p>'
    + '<p class="checked">Checked ' + checkedLabel(deal.checked) + '</p>'
    + '<p class="actions"><a class="button" href="' + escapeText(deal.url) + '" target="_blank" rel="noopener">See it at ' + escapeText(deal.store) + '</a></p>'
    + '</article>';
}

export function listPage(shown, total, state) {
  const lows = shown.filter((d) => d.verdict === "new-low").length;
  const saved = shown.reduce((sum, d) => sum + (d.was - d.price), 0);
  let head = '<p class="stats"><strong>' + shown.length + '</strong> of ' + total + ' deals shown &middot; '
    + '<strong>' + lows + '</strong> new lows &middot; '
    + '<strong>' + formatPrice(Math.round(saved)) + '</strong> total savings on this page</p>';
  if (shown.length === 0) {
    return head + '<p class="empty">No deal matches those filters. Clear the search or lower the minimum discount.</p>';
  }
  return head + '<div class="grid">' + shown.map(dealCard).join("") + '</div>';
}

export function dealPage(deal, others) {
  const unit = deal.unit ? ' <span class="unit">' + escapeText(deal.unit) + "</span>" : "";
  let cross = "";
  if (others.length > 0) {
    cross = '<h2>Same product elsewhere</h2><ul class="cross">'
      + others.map((o) => '<li><a href="#/deal/' + encodeURIComponent(o.id) + '">' + escapeText(o.store) + '</a>: '
        + formatPrice(o.price) + ' (was ' + formatPrice(o.was) + ', ' + discountPercent(o) + '% off)</li>').join("")
      + '</ul>';
  }
  return '<p class="back"><a href="#/">&larr; All deals</a></p>'
    + '<article class="detail">'
    + '<div class="card-top"><span class="store">' + escapeText(deal.store) + '</span>'
    + '<span class="badge ' + verdictClass(deal.verdict) + '">' + verdictLabel(deal.verdict) + '</span></div>'
    + '<h1>' + escapeText(deal.title) + '</h1>'
    + '<p class="prices big"><span class="sale">' + formatPrice(deal.price) + unit + '</span> '
    + '<s>' + formatPrice(deal.was) + '</s> '
    + '<span class="off">' + discountPercent(deal) + '% off</span></p>'
    + '<p class="save">You save ' + formatPrice(discountDollars(deal)) + unit + '.</p>'
    + '<h2>Is it really a deal?</h2>'
    + '<p>' + escapeText(deal.why) + '</p>'
    + '<dl>'
    + '<dt>Store</dt><dd>' + escapeText(deal.store) + '</dd>'
    + '<dt>Category</dt><dd>' + escapeText(deal.category) + '</dd>'
    + '<dt>Sale price</dt><dd>' + formatPrice(deal.price) + unit + '</dd>'
    + '<dt>Usual price</dt><dd>' + formatPrice(deal.was) + unit + '</dd>'
    + '<dt>Checked</dt><dd>' + checkedLabel(deal.checked) + '</dd>'
    + '<dt>Price read in</dt><dd>' + escapeText(deal.source) + '</dd>'
    + '</dl>'
    + '<p><a class="button" href="' + escapeText(deal.url) + '" target="_blank" rel="noopener">See it at ' + escapeText(deal.store) + '</a></p>'
    + cross
    + '</article>';
}

export function missingPage() {
  return '<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>';
}
