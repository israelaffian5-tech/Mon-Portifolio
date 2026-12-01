const ADRESSE_RECEPTION = "israelaffian5@gmail.com";

function doPost(e) {
    if (!e || !e.parameter) {
        return reponseContact_(false);
    }

    const nom = String(e.parameter.nom || "").trim();
    const email = String(e.parameter.email || "").trim();
    const message = String(e.parameter.message || "").trim();
    const piegeAntispam = String(e.parameter.website || "").trim();

    if (piegeAntispam) {
        return reponseContact_(true);
    }

    if (
        !nom ||
        nom.length > 100 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        email.length > 254 ||
        !message ||
        message.length > 5000
    ) {
        return reponseContact_(false);
    }

    MailApp.sendEmail({
        to: ADRESSE_RECEPTION,
        replyTo: email,
        subject: "Nouveau message depuis le portfolio",
        body: `Nom : ${nom}\nAdresse e-mail : ${email}\n\nMessage :\n${message}`
    });

    return reponseContact_(true);
}

function reponseContact_(success) {
    const resultat = JSON.stringify({
        type: "portfolio-contact-result",
        success: success
    });
    const html =
        '<!doctype html><html><body><script>window.parent.postMessage(' +
        resultat +
        ', "*");</script></body></html>';

    return HtmlService.createHtmlOutput(html)
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}