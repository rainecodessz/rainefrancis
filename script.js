function clearForm() {
    document.getElementById("contactForm").reset();
    const status = document.getElementById("status");
    if (status) status.textContent = "";
}

document.addEventListener("DOMContentLoaded", function () {

    if (typeof emailjs === "undefined") {
        console.error("EmailJS is NOT loaded. Check your CDN script tag in HTML.");
        return;
    }

    emailjs.init("aREGrkuP_qiSFpj1j");

    const form = document.getElementById("contactForm");
    const status = document.getElementById("status");

    if (!form) {
        console.error("Form not found. Check your HTML for id='contactForm'.");
        return;
    }

    function setStatus(msg, color) {
        if (status) {
            status.textContent = msg;
            status.style.color = color;
        }
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name")?.value.trim();
        let email = document.getElementById("email")?.value.trim();
        let subject = document.getElementById("subject")?.value.trim();
        let message = document.getElementById("message")?.value.trim();

        if (!name || !email || !subject || !message) {
            setStatus("Please fill out all fields.", "red");
            return;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            setStatus("Invalid email format.", "red");
            return;
        }

        setStatus("Sending...", "white");

        emailjs.send("service_eikjsuq", "template_cdst106", {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
        })
        .then(function (res) {
            console.log("SUCCESS", res);
            setStatus("Message sent successfully!", "green");
            form.reset();
        })
        .catch(function (err) {
            console.error("EMAILJS ERROR:", err);
            setStatus("Failed to send message. Error: " + (err.text || JSON.stringify(err)), "red");
        });

    });

});