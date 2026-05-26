function orderNow(product){

window.open(
`https://wa.me/2349036017043?text=Hello Scfventures, I want to order ${product}`,
'_blank'
);

}

document.addEventListener("DOMContentLoaded", function () {

// =========================
// CONTACT CLICK SYSTEM
// =========================

// Get all contact items safely
const contactItems = document.querySelectorAll(".contact-item");

// PHONE (📞)
if (contactItems.length > 0) {
const phone = contactItems[0];

phone.style.cursor = "pointer";
phone.title = "Click to call";

phone.addEventListener("click", function () {
window.location.href = "tel:09036017043";
});
}

// EMAIL (📧)
if (contactItems.length > 1) {
const email = contactItems[1];

email.style.cursor = "pointer";
email.title = "Click to send email";

email.addEventListener("click", function () {
window.location.href = "mailto:stanventure01@gmail.com";
});
}

// STORE / WHATSAPP (🛍)
if (contactItems.length > 2) {
const store = contactItems[2];

store.style.cursor = "pointer";
store.title = "Chat on WhatsApp";

store.addEventListener("click", function () {
window.open("https://wa.me/2349036017043", "_blank");
});
}

});