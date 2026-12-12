
/* =====================================
   NEXORA DIGITAL
   MAIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // 1. SELECT HTML ELEMENTS

    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const currentYear = document.getElementById("currentYear");


    // 2. AUTOMATIC COPYRIGHT YEAR

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // 3. THEME MANAGEMENT

    const root = document.documentElement;

    function getSavedTheme() {
        try {
            return localStorage.getItem("nexora-theme");
        } catch (error) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem("nexora-theme", theme);
        } catch (error) {
            // Theme still works without storage.
        }
    }

    function applyTheme(theme) {

        root.setAttribute("data-theme", theme);

        if (themeToggle) {

            themeToggle.textContent =
                theme === "dark" ? "☀" : "☾";

            themeToggle.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
            );
        }
    }

    const savedTheme = getSavedTheme();

    const initialTheme =
        savedTheme === "dark" || savedTheme === "light"
            ? savedTheme
            : "light";

    applyTheme(initialTheme);


    // 4. THEME BUTTON

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme =
                root.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(newTheme);

            saveTheme(newTheme);

        });

    }


    // 5. MOBILE NAVIGATION

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navLinks.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent =
                isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });


        // Close menu after selecting a link

        const navigationItems =
            navLinks.querySelectorAll("a");

        navigationItems.forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });


        // Close menu when returning to desktop layout

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {

                navLinks.classList.remove("show");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            }

        });

    }

});

/* =================================
   NEXORA DIGITAL - CONTACT FORM
   WHATSAPP + EMAIL
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    // Replace these with your real business details.
    const businessWhatsApp = "260770538178";
    const businessEmail = "nexora.digital.zambia@gmail.com";

    if (!contactForm || !formFeedback) {
        return;
    }

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Collect customer information.
        const customerName =
            document.getElementById("fullName").value.trim();

        const customerEmail =
            document.getElementById("email").value.trim();

        const selectedService =
            document.getElementById("service").value;

        const customerMessage =
            document.getElementById("message").value.trim();

        // Basic validation.
        if (
            !customerName ||
            !customerEmail ||
            !selectedService ||
            !customerMessage
        ) {
            formFeedback.textContent =
                "Please complete all the required fields.";

            return;
        }

        // Prepare enquiry message.
        const enquiry =
`NEW WEBSITE ENQUIRY - NEXORA DIGITAL

Customer Name: ${customerName}

Customer Email: ${customerEmail}

Service Required: ${selectedService}

Project Description:
${customerMessage}`;

        const encodedMessage =
            encodeURIComponent(enquiry);

        // WhatsApp destination.
        const whatsappURL =
            `https://wa.me/${businessWhatsApp}?text=${encodedMessage}`;

        // Email destination.
        const emailSubject =
            encodeURIComponent("New Website Enquiry - Nexora Digital");

        const emailBody =
            encodeURIComponent(enquiry);

        const emailURL =
            `mailto:${businessEmail}?subject=${emailSubject}&body=${emailBody}`;

        // Create WhatsApp link.
        const whatsappLink = document.createElement("a");

        whatsappLink.href = whatsappURL;
        whatsappLink.target = "_blank";
        whatsappLink.rel = "noopener noreferrer";
        whatsappLink.className = "contact-send-link whatsapp-link";
        whatsappLink.textContent = "Send via WhatsApp";

        // Create Email link.
        const emailLink = document.createElement("a");

        emailLink.href = emailURL;
        emailLink.className = "contact-send-link email-link";
        emailLink.textContent = "Send via Email";

        // Display both options.
        formFeedback.textContent =
            "Your enquiry is ready. Choose how to send it:";

        const optionsContainer = document.createElement("div");

        optionsContainer.className = "contact-send-options";

        optionsContainer.appendChild(whatsappLink);
        optionsContainer.appendChild(emailLink);

        formFeedback.appendChild(optionsContainer);

    });

});