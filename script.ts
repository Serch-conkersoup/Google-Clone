const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;
const luckBtn = document.getElementById("luckBtn") as HTMLButtonElement;

function buscar(): void {

    let texto: string = searchInput.value;

    if(texto !== ""){
        window.location.href = "https://www.google.com/search?q=" + texto;
    }

}

function voySuerte(): void {

    let texto: string = searchInput.value;

    if(texto !== ""){
        window.location.href = "https://www.google.com/search?btnI=1&q=" + texto;
    }

}

searchBtn.addEventListener("click", buscar);
luckBtn.addEventListener("click", voySuerte);