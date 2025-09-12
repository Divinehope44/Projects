const menueBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menueBtn = menueBtn.querySelector("i");

menueBtn.addEventListener("click", (e) =>{
    navLinks.classList.toggle("open")

    const isOpen = navLinks.classList.contains("open");
    menueBtn.setAttribute("class", isOpen? "ri-close-line" : "ri-menu")
});

navLinks.addEventListener("click", (e) => {

})