"use strict";

const boutonTheme = document.getElementById("bouton-theme");
const formulaire = document.getElementById("form-contact");
const messageConfirmation = document.getElementById("confirmation-message");
const lienEmail = document.getElementById("lien-email");
const boutonEnvoi = formulaire.querySelector('button[type="submit"]');
const frameReponse = document.getElementById("contact-result-frame");
const adresseBackend =
    "https://script.google.com/macros/s/AKfycbx3QMlOnupzTHp5Pk4eikkiHjmsqzWTcb47aqvjNkdIUBdCDkywD9scgHu7vyiNfxWWoQ/exec";
const libelleBoutonEnvoi = boutonEnvoi.textContent;
let delaiEnvoi;
let envoiEnCours = false;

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

window.addEventListener("message", function (event) {
    const origineGoogle =
        event.origin === "https://script.google.com" ||
        event.origin.endsWith(".googleusercontent.com");

    if (
        event.source !== frameReponse.contentWindow ||
        !origineGoogle ||
        !event.data ||
        event.data.type !== "portfolio-contact-result" ||
        typeof event.data.success !== "boolean"
    ) {
        return;
    }

    window.clearTimeout(delaiEnvoi);
    envoiEnCours = false;
    boutonEnvoi.disabled = false;
    boutonEnvoi.textContent = libelleBoutonEnvoi;

    if (event.data.success) {
        messageConfirmation.textContent = "Votre message a bien été envoyé. Merci !";
        formulaire.reset();
        lienEmail.hidden = true;
    } else {
        messageConfirmation.textContent =
            "Le message n’a pas pu être envoyé. Vérifiez vos informations et réessayez.";
        lienEmail.hidden = false;
    }
});

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    if (envoiEnCours) {
        return;
    }

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const sujet = encodeURIComponent("Message depuis le portfolio");
    const corps = encodeURIComponent(
        `Nom : ${nom}\nAdresse e-mail : ${email}\n\nMessage :\n${message}`
    );

    lienEmail.href =
        `mailto:israelaffian5@gmail.com?subject=${sujet}&body=${corps}`;
    lienEmail.hidden = true;
    envoiEnCours = true;
    boutonEnvoi.disabled = true;
    boutonEnvoi.textContent = "Envoi en cours…";
    messageConfirmation.textContent = "Envoi de votre message…";
    formulaire.action = adresseBackend;
    formulaire.method = "post";
    formulaire.target = frameReponse.name;

    delaiEnvoi = window.setTimeout(function () {
        envoiEnCours = false;
        boutonEnvoi.disabled = false;
        boutonEnvoi.textContent = libelleBoutonEnvoi;
        messageConfirmation.textContent =
            "L’envoi n’a pas pu être confirmé. Réessayez ou utilisez le lien e-mail ci-dessous.";
        lienEmail.hidden = false;
    }, 20000);

    formulaire.submit();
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
