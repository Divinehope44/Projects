const menuBtn = document.getElementById("menu-btn");
const navaLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
    navaLinks.classList.toggle("open");

    const isOpen = navaLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" :"ri.menu-line")
});

navaLinks.addEventListener("click", () => {
    navaLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000, 
};

// header container
ScrollReveal().reveal(".header_container p",{
    ...scrollRevealOption,
});

scrollRevealOption().reveal(".header_container h1,"{
    ...scrollRevealOption,
  delay: 500,
});

// about container
ScrollReveal().reveal(".about_image img",{
    ...scrollRevealOption,
    origin:"left",
});

ScrollReveal().reveal(".about_content .section_subheader",{
    ...scrollRevealOption,
    delay:500,
});

ScrollReveal().reveal(".about_content .section_header",{
    ...scrollRevealOption,
    delay:1000,
});

ScrollReveal().reveal(".about_content .section_description",{
    ...scrollRevealOption,
    delay:1500,
});

ScrollReveal().reveal(".about_btn",{
    ...scrollRevealOption,
    delay:2000,
});

// room container
ScrollReveal().reveal(".room_card",{
    ...scrollRevealOption,
    interval: 500,
});

// service container
ScrollReveal().reveal(".Service_list li", {
    ...scrollRevealOption,
    interval:500,
    origin: "right",
});
