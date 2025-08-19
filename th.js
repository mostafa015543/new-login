var link = document.getElementById("link");
var theme = document.getElementById("theme");
var icon = document.getElementById("icon");
// var th = document.getElementById("theme");
// var th = document.getElementById("theme");
// var th = document.getElementById("theme");

theme.addEventListener("click", function () {
    if (link.getAttribute("href") === "login11.css") {
        link.setAttribute("href", "light.css");
        icon.classList.remove("bi-moon");
        icon.classList.add("bi-brightness-high");
    } else {
        link.setAttribute("href", "login11.css");
        icon.classList.remove("bi-brightness-high");
        icon.classList.add("bi-moon");
    }
});