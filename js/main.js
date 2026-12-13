function showOrderMessage(event) {
    let button = event.target;
    let message = button.getAttribute("data-message");
    alert(message);
}

let orderButtons = document.querySelectorAll(".order-btn");

for (let i = 0; i < orderButtons.length; i++) {
    orderButtons[i].addEventListener("click", showOrderMessage);
}



function validateForm(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();
    let errorText = document.getElementById("formError");

    if (name === "" || email === "" || subject === "" || message === "") {
        errorText.textContent = "رجاءً املأ كل الحقول.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        errorText.textContent = "البريد الإلكتروني مو صحيح.";
        return;
    }

    errorText.textContent = "";
    alert("وصلت رسالتك يا " + name + "، راح نقراها من يتوفر وقت.");
    contactForm.reset();
}

let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", validateForm);
}
