import './style.css';
import {getCars} from './garage/get-cars';
import {createCar} from './garage/create-car';
import { selectCar } from './garage/select-car';

fetch('http://127.0.0.1:3000/garage')
    .then(res => res.json())
    .then(data => console.log(data)
    )

document.getElementById('create-btn')?.addEventListener('click', () => {
    console.log('Клик по кнопке!');
    createCar();
});
