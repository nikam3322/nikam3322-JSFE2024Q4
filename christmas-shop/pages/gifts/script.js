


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
        console.log("pam");
    }
});


// end of burger-menu




//scroll-to-up button

// const goTopBtn = document.querySelector(".go-top");

// goTopBtn.addEventListener('click', goTop);

// function goTop() {
//     if (window.pageYOffset > 0) {
//         window.scrollBy(0, -75);
//         setTimeout(goTop, 0);
//     }
// }


const offsetGifts = 300;
const goTop = document.querySelector(".go-top");

const getTop = () => document.documentElement.scrollTop;    //получение текущего уровня прокрутки
console.log(getTop);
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