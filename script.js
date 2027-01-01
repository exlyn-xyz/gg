// Demo dashboard calculations. No bank, broker, or payment API is connected.
const STARTING_FUND = 7500;
const GROWTH_RATE = 0.32;
const USD_BDT_RATE = 125.52; // Bangladesh Bank weighted-average reference, 30 Dec 2026.
const portfolioValue = STARTING_FUND * (1 + GROWTH_RATE);

const money = value => new Intl.NumberFormat('en-BD', {
  minimumFractionDigits: 2, maximumFractionDigits: 2
}).format(value);

function addCalendarDays(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

document.getElementById('portfolioValue').textContent = `৳${money(portfolioValue)}`;
document.getElementById('fxRate').textContent = USD_BDT_RATE.toFixed(2);
document.getElementById('fxCaption').textContent = `At ৳${USD_BDT_RATE.toFixed(2)} per USD`;
document.getElementById('usdValue').textContent = `$${money(portfolioValue / USD_BDT_RATE)}`;
document.getElementById('releaseDate1').textContent = `Planned release: ${addCalendarDays(12)} · in 12 calendar days`;
document.getElementById('releaseDate2').textContent = `Planned release: ${addCalendarDays(18)} · in 18 calendar days`;
document.getElementById('releaseUsd1').textContent = `≈ $${money(3000 / USD_BDT_RATE)}`;
document.getElementById('releaseUsd2').textContent = `≈ $${money(4500 / USD_BDT_RATE)}`;
document.getElementById('todayLabel').textContent = new Date().toLocaleDateString('en-GB', {day:'numeric', month:'short', year:'numeric'});
document.getElementById('year').textContent = new Date().getFullYear();

const amountInput = document.getElementById('amountInput');
const convertedAmount = document.getElementById('convertedAmount');
function updateConversion() {
  const amount = Math.max(0, Number(amountInput.value) || 0);
  convertedAmount.textContent = `$${money(amount / USD_BDT_RATE)} USD`;
}
amountInput.addEventListener('input', updateConversion);
updateConversion();
