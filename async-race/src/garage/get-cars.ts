//get cars from garage
let carsCount: number | null = null;
let totalPages: number = 1

import { SVG_CAR, SVG_FLAG } from "../assets/svg";
import { selectCarListeners } from "./select-car";
import { setRemoveListeners } from "./remove-car";
import { updatePagination } from "./pagination";
import { setStartEngineListeners } from "../engine/start-stop-engine";
import { setStopEngineListeners } from "../engine/start-stop-engine";

function createElement(tag: string, className: string) {
    const el = document.createElement(tag);
    el.classList.add(className);
    return el;
}


export function getCars(currentPage: number = 1, limit: number = 7) {
    const url = `http://127.0.0.1:3000/garage?_page=${currentPage}&_limit=${limit}`;

    fetch(url, {
        method: 'GET',
    })
        .then(res => {
            //get number of cars in garage
            const count = res.headers.get('X-Total-Count');
            carsCount = count ? Number(count) : 0;

            //get total number of pages
            totalPages = Math.ceil(carsCount / limit);
            updatePagination();

            //set number of cars for garage title
            const garageTitle = document.getElementById('garage-title');
            if (garageTitle) {
                garageTitle.innerHTML = `GARAGE (${carsCount})`;
            }

            //set page number
            const pageNumber = document.getElementById('page-number');
            if (pageNumber) {
                pageNumber.innerHTML = `Page #${currentPage}`;
            }


            return res.json();
        })
        .then(data => {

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
                garageAButton.id = data[i].id;
                const garageBButton = createElement('button', 'garageB');
                garageBButton.innerHTML = 'B';
                garageBButton.id = data[i].id;
                engineBtns.append(garageAButton, garageBButton);

                const iconCar = createElement('div', 'icon-car');
                iconCar.innerHTML = SVG_CAR;
                iconCar.id = 'svg' + data[i].id;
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
            updatePagination();
            setStartEngineListeners();
            setStopEngineListeners();
        }
        )
}

export function getCarsCount() {
    return carsCount;
}

export function getTotalPages() {
    return totalPages;
}