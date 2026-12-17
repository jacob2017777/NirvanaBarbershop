// Ashley's Booksy page. Every button with data-book on it opens this link.
const BOOKING_URL =
  "https://booksy.com/en-us/1733538_nirvana-barbershop_barber-shop_40134_sheboygan";
document.querySelectorAll("[data-book]").forEach(function (a) {
  if (BOOKING_URL) {
    a.href = BOOKING_URL;
    a.target = "_blank";
    a.rel = "noopener";
  }
});
