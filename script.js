document.querySelectorAll(".component-box").forEach(box => {
        box.addEventListener("click", () => {
            box.classList.toggle("active");
        });
    });

document.querySelectorAll(".era-box").forEach(box => {
    box.addEventListener('click', () => {
        box.classList.toggle('active');
    });
});

let menu = document.querySelector("#menu-icon");
let navLinks = document.querySelector(".nav-links");

menu.onclick = () => {
    navLinks.classList.toggle("show");
};