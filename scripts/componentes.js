fetch("header.html")
    .then(respuesta => respuesta.text())
    .then(datos => {
        document.getElementById("header").innerHTML = datos;

        const menuToggle = document.getElementById("menu-toggle");
        const mainNav = document.querySelector(".main-nav");

        if (menuToggle && mainNav) {
            menuToggle.addEventListener("click", () => {
                const isOpen = mainNav.classList.toggle("mobile-open");
                menuToggle.setAttribute("aria-expanded", String(isOpen));
                menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
                menuToggle.innerHTML = isOpen
                    ? '<i class="fas fa-times"></i>'
                    : '<i class="fas fa-bars"></i>';
            });

            document.addEventListener("click", (event) => {
                if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
                    mainNav.classList.remove("mobile-open");
                    menuToggle.setAttribute("aria-expanded", "false");
                    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
        }
    });

fetch("footer.html")
    .then(respuesta => respuesta.text())
    .then(datos => {
        document.getElementById("footer").innerHTML = datos;
    });