document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const closeMenu = document.getElementById("closeMenu");
    const sideMenu = document.getElementById("sideMenu");
    const menuOverlay = document.getElementById("menuOverlay");

    function openMenu() {

        if (!sideMenu || !menuOverlay) return;

        sideMenu.classList.add("open");
        menuOverlay.classList.add("show");

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");

    }

    function hideMenu() {

        if (!sideMenu || !menuOverlay) return;

        sideMenu.classList.remove("open");
        menuOverlay.classList.remove("show");

        document.body.classList.remove("menu-open");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }

    }

    if (menuToggle) {
        menuToggle.addEventListener("click", openMenu);
    }

    if (closeMenu) {
        closeMenu.addEventListener("click", hideMenu);
    }

    if (menuOverlay) {
        menuOverlay.addEventListener("click", hideMenu);
    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            hideMenu();
        }

    });

    document.querySelectorAll(".menu-links a").forEach(function (link) {

        link.addEventListener("click", hideMenu);

        if (link.getAttribute("data-page") === location.pathname.split("/").pop()) {
            link.classList.add("active");
        }

    });

    const welcomePopup = document.getElementById("welcomePopup");
    const startExploring = document.getElementById("startExploring");
    const welcomeMessage = document.getElementById("welcomeMessage");

    if (welcomePopup && !sessionStorage.getItem("alulaWelcomeSeen")) {

        setTimeout(function () {
            welcomePopup.classList.add("show");
        }, 350);

    }

    if (startExploring && welcomePopup) {

        startExploring.addEventListener("click", function () {

            welcomePopup.classList.remove("show");

            sessionStorage.setItem("alulaWelcomeSeen", "true");

            if (welcomeMessage) {

                welcomeMessage.classList.add("show");

                setTimeout(function () {
                    welcomeMessage.classList.remove("show");
                }, 3000);

            }

        });

    }

    const form = document.getElementById("contactForm");

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const message = document.getElementById("message");

            const nameError = document.getElementById("nameError");
            const emailError = document.getElementById("emailError");
            const messageError = document.getElementById("messageError");

            const formMessage = document.getElementById("formMessage");

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            let valid = true;

            [nameError, emailError, messageError].forEach(function (item) {
                item.textContent = "";
            });

            [name, email, message].forEach(function (item) {
                item.classList.remove("input-error");
            });

            formMessage.textContent = "";

            if (name.value.trim().length < 2) {

                nameError.textContent = "يرجى إدخال اسم صحيح.";

                name.classList.add("input-error");

                valid = false;

            }

            if (!emailPattern.test(email.value.trim())) {

                emailError.textContent = "يرجى إدخال بريد إلكتروني صحيح.";

                email.classList.add("input-error");

                valid = false;

            }

            if (message.value.trim().length < 10) {

                messageError.textContent =
                    "يجب أن تحتوي الرسالة على 10 أحرف على الأقل.";

                message.classList.add("input-error");

                valid = false;

            }

            if (valid) {

                formMessage.textContent =
                    "تم التحقق من البيانات بنجاح. شكراً لتواصلك معنا.";

                formMessage.style.color = "green";

                form.reset();

            }

        });

    }

});