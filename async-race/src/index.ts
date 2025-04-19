import './style.css';
import { getCars } from './garage/get-cars';
import { createCar } from './garage/create-car';
import { selectCarListeners } from './garage/select-car';
import { updateCar } from './garage/update-car';


fetch('http://127.0.0.1:3000/garage')
    .then(res => res.json())
    .then(data => console.log(data)
    )

document.addEventListener('DOMContentLoaded', () => {
    getCars();
    selectCarListeners();
});

//create car button
document.getElementById('create-btn')?.addEventListener('click', () => {
    console.log('Клик по кнопке Создать!');
    createCar();
});

//update car button event listener
document.getElementById('update-btn')?.addEventListener('click', () => {
    console.log('Обновление машшины:)');
    updateCar();
})





