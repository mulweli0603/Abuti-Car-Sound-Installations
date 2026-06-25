
document.getElementById("quoteForm")
?.addEventListener("submit", function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let phone =
document.getElementById("phone").value;

let vehicle =
document.getElementById("vehicle").value;

let service =
document.getElementById("service").value;

let message =
document.getElementById("message").value;

let whatsappMessage =

`🚗 *NEW QUOTE REQUEST*

👤 Name: ${name}

📱 Phone: ${phone}

🚘 Vehicle: ${vehicle}

🔧 Service:
${service}

📝 Message:
${message}`;

let url =
`https://wa.me/27685801496?text=${encodeURIComponent(whatsappMessage)}`;

window.open(url,"_blank");

});

const menuToggle =
document.querySelector(".menu-toggle");

const navLinks =
document.querySelector(".nav-links");

menuToggle.addEventListener("click", ()=>{

navLinks.classList.toggle("active");

});

