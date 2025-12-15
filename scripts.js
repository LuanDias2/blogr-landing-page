const menu = document.querySelector(".menu-mobile");
const btnMenu = document.querySelector(".menu-icon img");
const dropdown = document.querySelector(".dropdown-itens-mobile");
const connect = document.querySelector("#connect")

btnMenu.addEventListener("click", toggleMenu);
connect.addEventListener("click", toggleDropdown);

function toggleMenu() {
    menu.classList.toggle("ativo")
    
    if (menu.classList.contains("ativo")) {
        btnMenu.src = "img/icon-close.svg";
    } else {
        btnMenu.src = "img/icon-hamburger.svg";
    }
}

function toggleDropdown() {
    dropdown.classList.toggle("drop-ativo");
}

