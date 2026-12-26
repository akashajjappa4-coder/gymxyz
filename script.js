// Add Aurex Club's WhatsApp number here, including country code, without + or spaces.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  if (!name || !message) return;
  if (WHATSAPP_NUMBER.includes("X")) {
    document.getElementById("form-hint").textContent =
      "Please add the gym's WhatsApp number in script.js to activate enquiries.";
    return;
  }
  const text = `Hello Aurex Club! My name is ${name}. ${message}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
