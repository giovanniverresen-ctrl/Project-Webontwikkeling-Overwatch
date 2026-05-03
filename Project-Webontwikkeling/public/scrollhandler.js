'use strict'

// Sla de huidige scroll-positie op in de browser voordat de pagina ververst //
window.addEventListener("beforeunload", () => {
    sessionStorage.setItem("scrollPosition", window.scrollY);
});

// Zodra de pagina opnieuw geladen is, scrol terug naar de opgeslagen positie //
window.addEventListener("load", () => {
    const scrollPosition = sessionStorage.getItem("scrollPosition");
    if (scrollPosition) {
        // We gebruiken scrollTo(x, y) om direct naar de juiste plek te springen //
        window.scrollTo(0, parseInt(scrollPosition));

        // Verwijder de waarde uit het geheugen om 'vage' sprongen bij handmatig navigeren te voorkomen //
        sessionStorage.removeItem("scrollPosition");
    }
});

