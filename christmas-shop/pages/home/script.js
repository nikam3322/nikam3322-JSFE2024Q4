


// burger-menu
const menu = document.querySelector('.header-nav-menu')
const menuBtn = document.querySelector('.menu-icon')

const body = document.body;

if (menu && menuBtn) {
    menuBtn.addEventListener('click', () => {
        menu.classList.toggle('active')
        menuBtn.classList.toggle('active')
        body.classList.toggle('lock')
    })

    menu.addEventListener('click', e => {
        if (e.target.classList.contains('header-nav-menu')) {
            menu.classList.remove('active')
            menuBtn.classList.remove('active')
            body.classList.remove('lock')
        }
    })

    menu.querySelectorAll('.header-nav-item-link', '.header-logo').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active')
            menuBtn.classList.remove('active')
            body.classList.remove('lock')
        })
    })
}


// end of burger-menu


//slider

const LEFT_BUTTON = document.getElementById("button-left");
const RIGHT_BUTTON = document.getElementById("button-right");
let leftPos = 0; // offset from the left edge
let offset = 0; //How much does the slider move with one click
const sliderLine = document.querySelector(".slider-row-slider");
let windowInnerWidth = document.documentElement.clientWidth;
let blockWidth = document.querySelector(".slider-container-row").clientWidth;

function offsetWidth() { //count ow many pixels will we mix to the left
    if (windowInnerWidth > 768) {
        offset = (1993 - blockWidth) / 3;
    } else {
        offset = (1993 - blockWidth) / 6;
    }
}

function inactiveLeftButton() {
    if (leftPos == 0) {
        LEFT_BUTTON.classList.add("inactive");
        LEFT_BUTTON.removeEventListener('click', function () { });
        console.log("pupuprum");
    }
}

function inactiveRightButton() {
    if (leftPos + blockWidth == 1993) {
        RIGHT_BUTTON.classList.add("inactive");
        RIGHT_BUTTON.removeEventListener('click', function () { });
        console.log("rillet");
    }
}


offsetWidth();

// console.log(windowInnerWidth, offset, leftPos);

RIGHT_BUTTON.addEventListener('click', function () {
    LEFT_BUTTON.classList.remove("inactive");
    inactiveRightButton();
    leftPos += offset;
    sliderLine.style.left = -leftPos + 'px';
})



LEFT_BUTTON.addEventListener('click', function () {
    leftPos -= offset;
    inactiveLeftButton();
    sliderLine.style.left = -leftPos + 'px';
    // console.log(windowInnerWidth, offset, leftPos);
})


window.addEventListener('resize', function () {
    console.log("Размер окна изменен");
    windowInnerWidth = document.documentElement.clientWidth;
    blockWidth = document.querySelector(".slider-container-row").clientWidth;
    offsetWidth();
    // console.log(windowInnerWidth, offset);
});

