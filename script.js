// Replace with your official WhatsApp number: country code + number, digits only.
// Example format: 919876543210
const WAPPNEXA_WHATSAPP = "91XXXXXXXXXX";

const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
menu?.addEventListener("click", () => links.classList.toggle("open"));
links?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

document.querySelectorAll("[data-plan]").forEach(a => a.addEventListener("click", () => {
  const field = document.querySelector('[name="message"]');
  if (field) field.value = `I am interested in the ${a.dataset.plan} plan. Please share more details.`;
}));

document.querySelector("#contact-form")?.addEventListener("submit", event => {
  event.preventDefault();
  if (WAPPNEXA_WHATSAPP.includes("X")) {
    alert("Please add your official WhatsApp number in script.js before using the enquiry form.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const msg = `Hello Wappnexa!\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nService: ${data.get("service")}\nMessage: ${data.get("message") || "I would like to know more."}`;
  window.open(`https://wa.me/${WAPPNEXA_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
});
document.querySelector("#year").textContent = new Date().getFullYear();
