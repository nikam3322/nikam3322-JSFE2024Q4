import './style.css';
import { getCars } from './garage/get-cars';
import { createCar } from './garage/create-car';
import { selectCar } from './garage/select-car';
import { removeCar } from './garage/remove-car';

fetch('http://127.0.0.1:3000/garage')
    .then(res => res.json())
    .then(data => console.log(data)
    )

document.addEventListener('DOMContentLoaded', () => {
    getCars();
    selectCar();
});

//create car button
document.getElementById('create-btn')?.addEventListener('click', () => {
    console.log('Клик по кнопке!');
    createCar();
});

//remove car button

