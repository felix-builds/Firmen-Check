// Hier stehen alle Fragen. Neue Frage: eine Zeile kopieren und den Text ändern.
const fragen = [
    { frage: "Es gibt ein Impressum.", tipp: "Impressum ergänzen und auf jeder Seite verlinken." },
    { frage: "Es gibt eine Datenschutzerklärung.", tipp: "Datenschutzerklärung ergänzen und verlinken." },
    { frage: "Die Telefonnummer lässt sich am Handy antippen.", tipp: "Telefonnummer antippbar machen, damit Kunden sofort anrufen können." },
    { frage: "Die Seite ist am Handy gut lesbar.", tipp: "Darstellung am Handy verbessern, viele Kunden suchen unterwegs." },
    { frage: "Die Öffnungszeiten sind leicht zu finden.", tipp: "Öffnungszeiten gut sichtbar auf die Startseite setzen." },
    { frage: "Das Design wirkt modern und die Inhalte sind aktuell.", tipp: "Design auffrischen und alte Fotos, Texte und Jahreszahlen ersetzen." },
    { frage: "Bei der Google-Suche nach Beruf und Ort steht der Betrieb auf der ersten Seite.", tipp: "Google-Profil pflegen und eigene Seiten für Leistungen und Orte anlegen." },
    { frage: "Die Startseite ist am Handy in etwa 3 Sekunden geladen.", tipp: "Ladezeit verkürzen, zum Beispiel mit kleineren Bildern." }
];

const checkliste = document.getElementById("checkliste");
const ergebnis = document.getElementById("ergebnis");

// Klick auf "Prüfen": Checkliste anzeigen
document.getElementById("formular").addEventListener("submit", function (event) {
    event.preventDefault();

    const adresse = document.getElementById("adresse").value.trim().replace(/^https?:\/\//i, "");
    if (adresse === "") return;

    document.getElementById("titel").textContent = "Check für " + adresse;
    document.getElementById("link").href = "https://" + adresse;

    const liste = document.getElementById("fragen");
    liste.innerHTML = "";
    for (const eintrag of fragen) {
        const zeile = document.createElement("label");
        const kaestchen = document.createElement("input");
        kaestchen.type = "checkbox";
        zeile.append(kaestchen, eintrag.frage);
        liste.append(zeile);
    }

    checkliste.hidden = false;
    ergebnis.hidden = true;
});

// Klick auf "Auswerten": Punkte zählen und Tipps anzeigen
document.getElementById("auswerten").addEventListener("click", function () {
    const kaestchen = document.querySelectorAll("#fragen input");
    const tipps = document.getElementById("tipps");
    tipps.innerHTML = "";
    let punkte = 0;

    fragen.forEach(function (eintrag, nummer) {
        if (kaestchen[nummer].checked) {
            punkte = punkte + 1;
        } else {
            const tipp = document.createElement("li");
            tipp.textContent = eintrag.tipp;
            tipps.append(tipp);
        }
    });

    document.getElementById("punkte").textContent = punkte + " von " + fragen.length + " Punkten";
    document.getElementById("fazit").textContent =
        punkte === fragen.length ? "Alles erfüllt, sehr gut!" : "Das kannst du verbessern:";
    ergebnis.hidden = false;
    ergebnis.scrollIntoView({ behavior: "smooth" });
});

// Klick auf "Bericht drucken": Ergebnis aktualisieren, Datum eintragen, drucken
document.getElementById("drucken").addEventListener("click", function () {
    document.getElementById("auswerten").click();
    document.getElementById("datum").textContent =
        "Geprüft am " + new Date().toLocaleDateString("de-AT");
    window.print();
});