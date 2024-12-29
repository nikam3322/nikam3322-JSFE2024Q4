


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
let leftPos = 0; // offset from the left edge, позиция слайдера от левого края 
let offset = 0; //How much does the slider move with one click, смещение слайдера за один клик
const sliderLine = document.querySelector(".slider-row-slider"); //сам слайдер
let windowInnerWidth = document.documentElement.clientWidth;    //ширина окна вся
let blockWidth = document.querySelector(".slider-container-row").clientWidth;   //видимая ширина блока слайдера

function offsetWidth() { //count how many pixels will we mix to the left На сколько пикселей передвигаем за один клик
    if (windowInnerWidth > 768) {
        offset = (1993 - blockWidth) / 3;
    } else {
        offset = (1993 - blockWidth) / 6;
    }
}

offsetWidth();







function inactiveLeftButton() { //проверка на то, отключать ли левую кнопку (при достижении края слайдера левого)
    if (leftPos == offset) {
        LEFT_BUTTON.removeEventListener('click', offsetLeftButton); //отключение слушателя осбытия на кнопке
        LEFT_BUTTON.classList.add("inactive"); //изменение внешнего вида кнопки на неактивную
        // console.log("pupuprum");
    }
}

//перепроверить
function inactiveRightButton() {    //проверка на то, отключать ли правую кнопку (при достижении края слайдера левого)
    if (leftPos + blockWidth == 1993 - offset) {
        RIGHT_BUTTON.classList.add("inactive");
        RIGHT_BUTTON.removeEventListener('click', offsetRightButton);
        // console.log("rillet");
    }
}

function offsetLeftButton() {  //уфнкция для слушателя при нажатии на левую кнопку
    inactiveLeftButton();
    RIGHT_BUTTON.classList.remove("inactive");
    leftPos -= offset;
    sliderLine.style.left = -leftPos + 'px';

}


function offsetRightButton() {  //функция для слушателя при нажатии на правую кнопку
    LEFT_BUTTON.classList.remove("inactive");
    inactiveRightButton();
    leftPos += offset;
    sliderLine.style.left = -leftPos + 'px';

}



// console.log(windowInnerWidth, offset, leftPos);

LEFT_BUTTON.addEventListener('click', offsetLeftButton)

RIGHT_BUTTON.addEventListener('click', offsetRightButton)







window.addEventListener('resize', function () { //изменение переменной смещения за один клик при изменении размера окна
    console.log("Размер окна изменен");
    windowInnerWidth = document.documentElement.clientWidth;
    blockWidth = document.querySelector(".slider-container-row").clientWidth;
    offsetWidth();
    // console.log(windowInnerWidth, offset);
});

