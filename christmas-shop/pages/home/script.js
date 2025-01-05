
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

    document.querySelector(".header-logo").addEventListener('click', function () {
        menu.classList.remove('active');
        menuBtn.classList.remove('active');
        body.classList.remove('lock');
    })
}

window.addEventListener('resize', function () {
    if (document.documentElement.clientWidth > 768) {
        menu.classList.remove('active');
        menuBtn.classList.remove('active');
        body.classList.remove('lock');
    }
});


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
    if (Math.round(leftPos) == Math.round(offset)) {
        LEFT_BUTTON.removeEventListener('click', offsetLeftButton); //отключение слушателя осбытия на кнопке
        LEFT_BUTTON.classList.add("inactive"); //изменение внешнего вида кнопки на неактивную
    }
}

function inactiveRightButton() {    //проверка на то, отключать ли правую кнопку (при достижении края слайдера левого)
    if (Math.round(leftPos + blockWidth) == Math.round(1993 - offset)) {
        RIGHT_BUTTON.classList.add("inactive");
        RIGHT_BUTTON.removeEventListener('click', offsetRightButton);
    }
}

function offsetLeftButton() {  //уфнкция для слушателя при нажатии на левую кнопку
    inactiveLeftButton();
    RIGHT_BUTTON.classList.remove("inactive");
    RIGHT_BUTTON.addEventListener('click', offsetRightButton);
    leftPos -= offset;
    sliderLine.style.left = -leftPos + 'px';


}


function offsetRightButton() {  //функция для слушателя при нажатии на правую кнопку
    inactiveRightButton();
    LEFT_BUTTON.classList.remove("inactive");
    LEFT_BUTTON.addEventListener('click', offsetLeftButton);
    leftPos += offset;
    sliderLine.style.left = -leftPos + 'px';

}


LEFT_BUTTON.addEventListener('click', offsetLeftButton)

RIGHT_BUTTON.addEventListener('click', offsetRightButton)


if (sliderLine.style.left == '0px') {
    LEFT_BUTTON.removeEventListener('click', offsetLeftButton);
}




window.addEventListener('resize', function () { //изменение переменной смещения за один клик при изменении размера окна
    windowInnerWidth = document.documentElement.clientWidth;
    blockWidth = document.querySelector(".slider-container-row").clientWidth;
    sliderLine.style.left = 0 + 'px';
    offsetWidth();
    LEFT_BUTTON.classList.add("inactive");
    RIGHT_BUTTON.classList.remove("inactive");
    LEFT_BUTTON.removeEventListener('click', offsetLeftButton);
    RIGHT_BUTTON.addEventListener('click', offsetRightButton);
    leftPos = 0;
});

//end of slider


// cta timer

const day = document.getElementById("day");
const hrs = document.getElementById("hrs");
const min = document.getElementById("min");
const sec = document.getElementById("sec");

const currentYear = new Date().getUTCFullYear(); //текущий год

const newYear = new Date(Date.UTC((currentYear + 1), 1, 1, 0, 0, 0))  //полная дата следующего года
function countDownTimer() {
    const todayDate = Date.now();  //текущая дата и время в миллисекундах для Лондона
    const gap = newYear - todayDate;    //разница между датой нового года и текущй дато в миллисекундах

    const d = Math.floor(gap / 1000 / 60 / 60 / 24);    //вычисление сколько осталось дней до нового года
    const h = Math.floor((gap / 1000 / 60 / 60) % 24);
    const m = Math.floor((gap / 1000 / 60) % 60);
    const s = Math.floor((gap / 1000) % 60);

    day.innerHTML = d;
    hrs.innerHTML = h;
    min.innerHTML = m;
    sec.innerHTML = s;
}
setInterval(countDownTimer, 1000);  //таймер, чтобы функция срабатывала каждую секунду

// end of cta timer




//modal

// fetch('gifts.json')
//     .then(Response => Response.json())
//     .then(data => {
//         console.log(data);
//     })
//     .catch(error => console.log(error))

// let requestURL = "https://mdn.github.io/learning-area/javascript/oojs/json/superheroes.json";
// let request = new XMLHttpRequest();

// request.open("GET", requestURL);
// request.responseType = "json";
// request.send();

// request.onload = function () {
//     let superHeroes = request.response;
//     // populateHeader(superHeroes);
//     // showHeroes(superHeroes);
//     console.log(superHeroes);
//   };




// 4 random cards

let collection = [];
let gifts = [];
let allGifts = [];

const bestGifts = document.getElementById('bestGiftsCards');

fetch('gifts.json')
    .then(response => response.json())
    .catch(error => console.error(error))
    .then((data) => {
        gifts = data;
        showGifts();
    })


const clearCollection = () => {
    while (bestGifts.firstChild) {
        bestGifts.removeChild(cards.firstChild)
    }
}

window.onload = () => {
    collection = allGifts;
    showGifts();
    cardCreation();
}

function shuffleGifts(array) {
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}




let showGifts = () => {
    allGifts = shuffleGifts(gifts).slice(0, 4);
}




//Добавление картточек
let cardCreation = () => {
    for (let item = 0; item < collection.length; item++) {
        let card = document.createElement('div');
        card.className = 'card';
        bestGifts.appendChild(card);

        let cardImageDiv = document.createElement('div');
        cardImageDiv.className = 'card-img';
        card.appendChild(cardImageDiv);

        let cardImage = document.createElement('img');
        cardImageDiv.appendChild(cardImage);

        let cardText = document.createElement('div');
        cardText.className = 'card-text';
        card.appendChild(cardText);

        let cardCategory = document.createElement('h4');
        cardText.appendChild(cardCategory);

        let cardName = document.createElement('h3');
        cardText.appendChild(cardName);

        if (collection[item].category === 'For Work') {
            cardCategory.className = 'work';
        } else if (collection[item].category === 'For Health') {
            cardCategory.className = 'health';
        } else if (collection[item].category === 'For Harmony') {
            cardCategory.className = 'harmony';
        }

        //Добавление содержания карточек

        let addContent = () => {
            cardImage.src = ('../../assets/images/' + collection[item].category + '.png')
            cardCategory.textContent = collection[item].category;
            cardName.textContent = collection[item].name;
        }

        addContent();
    }
}

cardCreation();



// end of 4 random cards
