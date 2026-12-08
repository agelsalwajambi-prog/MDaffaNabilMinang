const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

const hotelSelect = document.getElementById("hotelSelect");
const nightsSelect = document.getElementById("nights");
const roomsInput = document.getElementById("rooms");
const totalPrice = document.getElementById("totalPrice");
const bookingForm = document.getElementById("bookingForm");
const bookingResult = document.getElementById("bookingResult");

const rupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);

function calculateTotal() {
  const selectedOption = hotelSelect.options[hotelSelect.selectedIndex];
  const roomPrice = Number(selectedOption.dataset.price || 0);
  const nights = Number(nightsSelect.value);
  const rooms = Math.max(1, Number(roomsInput.value) || 1);
  const total = roomPrice * nights * rooms;
  totalPrice.textContent = rupiah(total);
  return total;
}

[hotelSelect, nightsSelect, roomsInput].forEach((element) => {
  element.addEventListener("change", calculateTotal);
  element.addEventListener("input", calculateTotal);
});

document.querySelectorAll(".choose-hotel").forEach((button) => {
  button.addEventListener("click", () => {
    hotelSelect.value = button.dataset.hotel;
    calculateTotal();
    document.getElementById("pemesanan").scrollIntoView({ behavior: "smooth" });
  });
});

// Tanggal check-in minimal hari ini.
const checkInInput = document.getElementById("checkIn");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];
checkInInput.min = localToday;

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const hotel = hotelSelect.value;
  const date = checkInInput.value;
  const nights = Number(nightsSelect.value);
  const rooms = Number(roomsInput.value);
  const total = calculateTotal();

  if (!hotel || total <= 0) {
    bookingResult.textContent = "Silakan pilih hotel terlebih dahulu.";
    return;
  }

  bookingResult.innerHTML = `
    <strong>Pesanan simulasi berhasil dibuat!</strong><br>
    Nama: ${escapeHTML(name)}<br>
    Email: ${escapeHTML(email)}<br>
    Hotel: ${escapeHTML(hotel)}<br>
    Check-in: ${new Date(date + "T00:00:00").toLocaleDateString("id-ID")}<br>
    Kamar: ${rooms} • Lama menginap: ${nights} malam<br>
    <strong>Total simulasi: ${rupiah(total)}</strong><br>
    <span>Catatan: ini hanya simulasi tugas, bukan reservasi atau pembayaran sungguhan.</span>
  `;
  bookingResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

calculateTotal();
