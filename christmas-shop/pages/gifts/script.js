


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
    getCards();
    console.log('pao')
}

ALL.addEventListener('click', () => {
    WORK.classList.remove('active');
    HEALTH.classList.remove('active');
    HARMONY.classList.remove('active');
    ALL.classList.add('active');

    clearCollection();
    collection = gifts;
    cardCreation();
    getCards();
})

WORK.addEventListener('click', () => {
    ALL.classList.remove('active');
    HEALTH.classList.remove('active');
    HARMONY.classList.remove('active');
    WORK.classList.add('active');

    clearCollection();
    collection = workGifts;
    cardCreation();
    getCards();
})

HEALTH.addEventListener('click', () => {
    ALL.classList.remove('active');
    WORK.classList.remove('active');
    HARMONY.classList.remove('active');
    HEALTH.classList.add('active');

    clearCollection();
    collection = healthGifts;
    cardCreation();
    getCards();
})

HARMONY.addEventListener('click', () => {
    ALL.classList.remove('active');
    WORK.classList.remove('active');
    HEALTH.classList.remove('active');
    HARMONY.classList.add('active');

    clearCollection();
    collection = harmonyGifts;
    cardCreation();
    getCards();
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

//end of category switching


//modal

const wrapper = document.querySelector('.wrapper');

function getCards() {
    let cardsModal = cards.children;
    [...cardsModal].forEach((card) => {
        card.onclick = getCardsName;
        // card.value = collection[item].name;
    })
}

let oneCard;
console.log(collection);

function getCardsName() {
    oneItemName = this.value;
    oneCard = collection.find(({ name }) => name == oneItemName)
    modalCreate();
}

let modalCreate = () => {
    const modal = document.createElement('div');
    modal.className = 'modal';

    const backdrop = document.createElement('div');
    backdrop.className = 'backdrop';
    wrapper.appendChild(backdrop);

    const modalButtonContainer = document.createElement('div');
    modalButtonContainer.className = 'close-button';
    modalButtonContainer.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
  <path d="M30 10L10 30" stroke="#181C29" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M10 10L30 30" stroke="#181C29" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
    modal.appendChild(modalButtonContainer);

    const imageContainer = document.createElement('div');
    imageContainer.className = 'image-container';
    modal.appendChild(imageContainer);


    let cardImage = document.createElement('img');
    imageContainer.appendChild(cardImage);
    cardImage.src = '../../assets/images/For Work.png';

    const descriptContainer = document.createElement('div');
    descriptContainer.className = 'description-container';
    modal.appendChild(descriptContainer);

    const cardText = document.createElement('div');
    cardText.className = 'card-text';
    descriptContainer.appendChild(cardText);

    const cardCategory = document.createElement('h4');
    // if (collection[item].category === 'For Work') {
    //     cardCategory.className = 'work';
    // } else if (collection[item].category === 'For Health') {
    //     cardCategory.className = 'health';
    // } else if (collection[item].category === 'For Harmony') {
    //     cardCategory.className = 'harmony';
    // }
    cardText.appendChild(cardCategory);

    const cardName = document.createElement('h3');
    cardText.appendChild(cardName);
    cardName.textContent = oneCard.name;

    const cardDescript = document.createElement('p');
    cardText.appendChild(cardDescript);

    const superpowersContainer = document.createElement('div');
    superpowersContainer.className = 'superpowers-container';
    descriptContainer.appendChild(superpowersContainer);

    const superpowersTitle = document.createElement('h4');
    superpowersTitle.className = 'superpowers-title';
    superpowersContainer.appendChild(superpowersTitle);

    const superpowers = document.createElement('div');
    superpowers.className = 'superpowers';
    superpowersContainer.appendChild(superpowers);

    const superpowerItem = document.createElement('div');
    superpowerItem.className = 'superpower-item';
    superpowers.appendChild(superpowerItem);

    const itemTitle = document.createElement('p');
    itemTitle.className = 'item-title';
    superpowerItem.appendChild(itemTitle);

    const itemQuantity = document.createElement('p');
    itemQuantity.className = 'item-quantity';
    superpowerItem.appendChild(itemQuantity);

    const snowflakeContainer = document.createElement('div');
    snowflakeContainer.className = 'snowflake-container';
    superpowerItem.appendChild(snowflakeContainer);

    // и добавить сюда снежинок нужное кол-во


    wrapper.appendChild(modal);


    // let oneCardImage = document.
    backdrop.classList.add('active');
    wrapper.classList.add('active');

    const closeModal = () => {
        modalButtonContainer.addEventListener('click', () => {
            wrapper.classList.remove('active');
            backdrop.classList.remove('active');
            wrapper.removeChild(modal)
            wrapper.removeChild(backdrop)
        })
    }
    closeModal();

}

