document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("burger").addEventListener("click", function () {
        document.querySelector(".header").classList.toggle("open")
    })
})

    .document.getElementById("menu").addEventListener('click', event => {
        event._isClickWIthInMenu = true;
    })
    .document.getElementById("burger").addEventListener('click', event => {
        event._isClickWIthInMenu = true;
    })
document.body.addEventListener('click', event => {
    if (event._isClickWIthInMenu) return;
    document.querySelector(".header".classList.remove("open"))
});