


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




//scroll-to-up button

const offsetGifts = 300;
const goTop = document.querySelector(".go-top");

const getTop = () => document.documentElement.scrollTop;    //получение текущего уровня прокрутки
window.addEventListener('scroll', () => {   //появление кнопки при прокрутке большей чем offsetGifts
    if (getTop() > offsetGifts) {
        goTop.classList.add("active");
    } else {
        goTop.classList.remove("active");
    }
})

goTop.addEventListener('click', () => {     //прокрутка на самый верх при клике на кнопку
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})


// end of scroll-to-up button


// category switching


const ALL = document.getElementById('all');
const WORK = document.getElementById('forwork');
const HEALTH = document.getElementById('forhealth');
const HARMONY = document.getElementById('forharmony');

tabs = document.querySelector('.tabs');


const clearCollection = () => {
    while (cards.firstChild) {
        cards.removeChild(cards.firstChild)
    }
}

window.onload = () => {
    collection = allGifts;
    showGifts();
    cardCreation();
}

ALL.addEventListener('click', () => {
    WORK.classList.remove('active');
    HEALTH.classList.remove('active');
    HARMONY.classList.remove('active');
    ALL.classList.add('active');

    clearCollection();
    collection = gifts;
    cardCreation();
})

WORK.addEventListener('click', () => {
    ALL.classList.remove('active');
    HEALTH.classList.remove('active');
    HARMONY.classList.remove('active');
    WORK.classList.add('active');

    clearCollection();
    collection = workGifts;
    cardCreation();
})

HEALTH.addEventListener('click', () => {
    ALL.classList.remove('active');
    WORK.classList.remove('active');
    HARMONY.classList.remove('active');
    HEALTH.classList.add('active');

    clearCollection();
    collection = healthGifts;
    cardCreation();
})

HARMONY.addEventListener('click', () => {
    ALL.classList.remove('active');
    WORK.classList.remove('active');
    HEALTH.classList.remove('active');
    HARMONY.classList.add('active');

    clearCollection();
    collection = harmonyGifts;
    cardCreation();
})


let gifts = [];
let allGifts = [];
let workGifts = [];
let healthGifts = [];
let harmonyGifts = [];

let showGifts = () => {
    allGifts = gifts;

    workGifts = gifts.filter((item) => {
        return item.category === 'For Work'
    })

    healthGifts = gifts.filter((item) => {
        return item.category === 'For Health'
    })

    harmonyGifts = gifts.filter((item) => {
        return item.category === 'For Harmony'
    })
}


fetch('gifts.json')
    .then(response => response.json())
    .catch(error => console.error(error))
    .then((data) => {
        gifts = data;
        showGifts();
    })

let collection = [];
const cards = document.getElementById('cards');


//Добавление картточек
let cardCreation = () => {
    for (let item = 0; item < collection.length; item++) {
        let card = document.createElement('div');
        card.className = 'card';
        // card.className = collection[item].category;
        cards.appendChild(card);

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
