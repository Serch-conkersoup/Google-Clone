var searchInput = document.getElementById("searchInput");
var searchBtn = document.getElementById("searchBtn");
var luckBtn = document.getElementById("luckBtn");
function buscar() {
    var texto = searchInput.value;
    if (texto !== "") {
        window.location.href = "https://www.google.com/search?q=" + texto;
    }
}
function voySuerte() {
    var texto = searchInput.value;
    if (texto !== "") {
        window.location.href = "https://www.google.com/search?btnI=1&q=" + texto;
    }
}
searchBtn.addEventListener("click", buscar);
luckBtn.addEventListener("click", voySuerte);
