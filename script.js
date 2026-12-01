"use strict";

const boutonTheme = document.getElementById("bouton-theme");
const formulaire = document.getElementById("form-contact");
const messageConfirmation = document.getElementById("confirmation-message");

function appliquerTheme(themeClair) {
    document.body.classList.toggle("theme-clair", themeClair);
    boutonTheme.textContent = themeClair ? "🌙 Thème sombre" : "☀️ Thème clair";
    boutonTheme.setAttribute("aria-pressed", String(themeClair));
    boutonTheme.setAttribute(
        "aria-label",
        themeClair ? "Activer le thème sombre" : "Activer le thème clair"
    );
}

const themeEnregistre = localStorage.getItem("theme");
appliquerTheme(themeEnregistre === "clair");

boutonTheme.addEventListener("click", function () {
    const themeClairActif = !document.body.classList.contains("theme-clair");
    appliquerTheme(themeClairActif);
    localStorage.setItem("theme", themeClairActif ? "clair" : "sombre");
});

function afficherHeure() {
    const maintenant = new Date();
    const heure = maintenant.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    });
    const date = maintenant.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("horloge").textContent = heure;
    document.getElementById("date-du-jour").textContent = date;
}

afficherHeure();
window.setInterval(afficherHeure, 1000);

document.getElementById("annee-courante").textContent = new Date().getFullYear();

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();
    messageConfirmation.textContent =
        "Votre message n'a pas été envoyé : ce formulaire n'est pas encore relié à un service d'envoi.";
});

const sectionsAnimees = document.querySelectorAll(".section-animation");

if ("IntersectionObserver" in window) {
    const observateurSections = new IntersectionObserver(function (entrees, observateur) {
        entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.12 });

    sectionsAnimees.forEach(function (section) {
        observateurSections.observe(section);
    });
} else {
    sectionsAnimees.forEach(function (section) {
        section.classList.add("visible");
    });
}

const liensNavigation = document.querySelectorAll(".menu a");
const sectionsNavigation = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
    const observateurNavigation = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
                liensNavigation.forEach(function (lien) {
                    const actif = lien.getAttribute("href") === `#${entree.target.id}`;
                    lien.classList.toggle("active", actif);
                    if (actif) {
                        lien.setAttribute("aria-current", "location");
                    } else {
                        lien.removeAttribute("aria-current");
                    }
                });
            }
        });
    }, { rootMargin: "-25% 0px -65% 0px" });

    sectionsNavigation.forEach(function (section) {
        observateurNavigation.observe(section);
    });
}
