const titre = document.getElementById("titre-principal");

titre.textContent = "Bienvenue dans mon univers !";


const bouton = document.getElementById("bouton-projets");

bouton.addEventListener("click", function () {
    const projets = document.getElementById("projets");

    projets.scrollIntoView({
        behavior: "smooth"
    });
});

const formulaire = document.getElementById("form-contact");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const confirmation = document.getElementById("confirmation-message");

    confirmation.textContent = "Merci " + nom + " ! Votre message a bien été pris en compte.";

    formulaire.reset();
});

const age = 15;

if (age >= 18) {
    console.log("Tu es majeur.");
} else {
    console.log("Tu es mineur.");
}

const boutonTheme = document.getElementById("bouton-theme");

const themeEnregistre = localStorage.getItem("theme");

if (themeEnregistre === "clair") {
    document.body.classList.add("theme-clair");
    boutonTheme.textContent = "🌙 Mode sombre";
} else {
    boutonTheme.textContent = "☀️ Mode clair";
}

boutonTheme.addEventListener("click", function () {
    document.body.classList.toggle("theme-clair");

    if (document.body.classList.contains("theme-clair")) {
        boutonTheme.textContent = "🌙 Mode sombre";
        localStorage.setItem("theme", "clair");
    } else {
        boutonTheme.textContent = "☀️ Mode clair";
        localStorage.setItem("theme", "sombre");
    }
});

const sections = document.querySelectorAll(".section-animation");

window.addEventListener("scroll", function () {
    sections.forEach(function (section) {
        const position = section.getBoundingClientRect().top;
        const hauteurEcran = window.innerHeight;

        if (position < hauteurEcran - 100) {
            section.classList.add("visible");
        }
    });
});

function afficherHeure() {
    const maintenant = new Date();

    const heure = maintenant.toLocaleTimeString("fr-FR");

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

setInterval(afficherHeure, 1000);