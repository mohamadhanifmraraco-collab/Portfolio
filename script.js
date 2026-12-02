
/* =========================
   GET SETTINGS ELEMENTS
========================= */

const darkMode = document.getElementById("darkMode");
const accentColor = document.getElementById("accentColor");
const fontSize = document.getElementById("fontSize");


/* =========================
   RESTORE SAVED PREFERENCES
========================= */

// Dark Mode
darkMode.checked =
    localStorage.getItem("darkMode") === "true";

if (darkMode.checked) {
    document.body.classList.add("dark");
}


// Accent Color
const savedAccent =
    localStorage.getItem("accentColor");

if (savedAccent) {
    accentColor.value = savedAccent;

    document.documentElement.style.setProperty(
        "--teal",
        savedAccent
    );
}


// Font Size
const savedFontSize =
    localStorage.getItem("fontSize");

if (savedFontSize) {
    fontSize.value = savedFontSize;

    document.body.style.fontSize =
        savedFontSize + "px";
}


/* =========================
   DARK MODE
========================= */

darkMode.addEventListener("change", () => {

    document.body.classList.toggle(
        "dark",
        darkMode.checked
    );

    localStorage.setItem(
        "darkMode",
        darkMode.checked
    );

});


/* =========================
   ACCENT COLOR
========================= */

accentColor.addEventListener("input", () => {

    document.documentElement.style.setProperty(
        "--teal",
        accentColor.value
    );

    localStorage.setItem(
        "accentColor",
        accentColor.value
    );

});


/* =========================
   FONT SIZE
========================= */

fontSize.addEventListener("change", () => {

    document.body.style.fontSize =
        fontSize.value + "px";

    localStorage.setItem(
        "fontSize",
        fontSize.value
    );

});
