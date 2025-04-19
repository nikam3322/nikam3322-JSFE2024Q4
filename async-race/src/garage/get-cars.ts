//get cars from garage
let carsCount: number | null = null;

import { SVG_CAR, SVG_FLAG } from "../assets/svg";
import { selectCarListeners } from "./select-car";
import { setRemoveListeners } from "./remove-car";

function createElement(tag: string, className: string) {
    const el = document.createElement(tag);
    el.classList.add(className);
    return el;
}


export function getCars() {
    fetch('http://127.0.0.1:3000/garage', {
        method: 'GET',
    })
        .then(res => res.json())
        .then(data => {
            //get number of cars in garage
            carsCount = data.length;
            const garageTitle = document.getElementById('garage-title');
            if (garageTitle) {
                garageTitle.innerHTML = `GARAGE (${carsCount})`;
            }

            //get cars from garage
            const garageList = document.getElementById('garage-list');
            if (garageList) {
                garageList.innerHTML = '';
            }
            for (let i = 0; i < data.length; i += 1) {


                const garageItem = createElement('div', 'garage-item');
                const garageItemButtonsTitle = createElement('div', 'garage-item-buttons-title');
                const selectBtn = createElement('button', 'select-btn');
                selectBtn.innerHTML = 'SELECT';
                selectBtn.id = data[i].id;
                const removeBtn = createElement('button', 'remove-btn');
                removeBtn.innerHTML = 'REMOVE';
                removeBtn.id = data[i].id;
                const titleCar = createElement('p', 'car-title');
                titleCar.innerHTML = data[i].name;


                garageItemButtonsTitle.append(selectBtn, removeBtn, titleCar)

                const garageCarRoad = createElement('div', 'garage-car-road');
                const engineBtns = createElement('div', 'engine-btns');
                const garageAButton = createElement('button', 'garageA');
                garageAButton.innerHTML = 'A';
                const garageBButton = createElement('button', 'garageB');
                garageBButton.innerHTML = 'B';
                engineBtns.append(garageAButton, garageBButton);

                const iconCar = createElement('div', 'icon-car');
                iconCar.innerHTML = SVG_CAR;
                const iconFlag = createElement('div', 'icon-flag');
                iconFlag.innerHTML = SVG_FLAG;

                garageCarRoad.append(engineBtns, iconCar, iconFlag);

                const roadStripe = createElement('div', 'road-stripe');
                const stripe = createElement('p', 'stripe');
                stripe.innerHTML = '--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------';
                roadStripe.appendChild(stripe);

                garageItem.append(garageItemButtonsTitle, garageCarRoad, roadStripe);

                const carSvg = iconCar.querySelector('svg');
                const flagSvg = iconFlag.querySelector('svg');

                carSvg?.querySelector('path')?.setAttribute('fill', data[i].color)

                garageList?.appendChild(garageItem);

                // selectCar();


            }
            selectCarListeners();
            setRemoveListeners();
        }
        )
}