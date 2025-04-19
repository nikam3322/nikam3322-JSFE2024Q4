//Starts or stops engine of specified car, and returns it's actual velocity and distance.

import { driveCar, stopCar } from "./drive-mode";

let carId: number | null = null;
let statusEngine: string | null = null;

export function startStopEngine(carId: number, statusEngine: string) {
    const url = `http://127.0.0.1:3000/engine?id=${carId}&status=${statusEngine}`;
    fetch(url, {
        method: 'PATCH',
    })
        .then(res => res.json())
        .then(data => {
            console.log(data)
            const carElement = document.getElementById(`svg${carId}`);
            const garageCarRoad = carElement?.closest('.garage-car-road') as HTMLElement;
            const distance = garageCarRoad.offsetWidth - 200;
            if (statusEngine === 'started') {

                driveCar(carId, data.velocity, distance);
            } else if (statusEngine === 'stopped') {
                console.log(`Стоп двигателя машины номер: ${carId}`);
                stopCar(carId);
            }
        })
}




export function setStartEngineListeners() {
    const garageAButtons = document.querySelectorAll('.garageA');

    garageAButtons.forEach((button) => {

        button.addEventListener('click', () => {

            const carId = button.id;

            if (carId) {
                console.log('Старт двигателя машины номер:', carId);
                startStopEngine(Number(carId), 'started');
            }
        })
    })

}

export function setStopEngineListeners() {
    const garageBButtons = document.querySelectorAll('.garageB');

    garageBButtons.forEach((button) => {

        button.addEventListener('click', () => {

            const carId = button.id;

            if (carId) {
                console.log('Стоп двигателя машины номер:', carId);
                startStopEngine(Number(carId), 'stopped');
            }
        })
    })
}