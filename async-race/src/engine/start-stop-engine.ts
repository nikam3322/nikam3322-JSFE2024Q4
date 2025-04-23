//Starts or stops engine of specified car, and returns it's actual velocity and distance.

import { driveCar, returnCarToStart } from "./drive-mode";

const carStates: Map<number, { isDriving: boolean, isAtStart: boolean }> = new Map();


export function startStopEngine(carId: number, statusEngine: string) {
    const url = `http://localhost:3000/engine?id=${carId}&status=${statusEngine}`;
    fetch(url, {
        method: 'PATCH',
    })
        .then(res => {
            if (!res.ok) {
                return res.text().then(text => { throw new Error(text); });
            }
            return res.json();
        })
        .then(data => {
            if (statusEngine === 'started') {
                const carElement = document.getElementById(`svg${carId}`);
                const garageCarRoad = carElement?.closest('.garage-car-road') as HTMLElement;
                const distance = garageCarRoad.offsetWidth - 200;
                const velocity = data.velocity;

                carStates.set(carId, { isDriving: true, isAtStart: false });
                // updateButtonStates();

                let allowDrive = true;

                driveCar(
                    carId,
                    velocity,
                    distance,
                    () => {
                        if (allowDrive) {
                            console.log(`Машина ${carId} доехала до финиша`);
                            carStates.set(carId, { isDriving: false, isAtStart: false });
                        } else {
                            console.log(`Анимация была прервана для машины ${carId}`);
                            carStates.set(carId, { isDriving: false, isAtStart: true }); // Вернуть на старт
                            returnCarToStart(carId);
                        }
                        // updateButtonStates();
                    },
                    () => !allowDrive // если запретили ехать — останавливаем
                );


                fetch(`http://localhost:3000/engine?id=${carId}&status=drive`, {
                    method: 'PATCH',
                })
                    .then(res => res.json())
                    .then(driveData => {
                        if (driveData.success !== true) {
                            throw new Error("Drive unsuccessful");
                        }
                        console.log(`Drive успешен для машины ${carId}`);
                    })
                    .catch(err => {
                        console.error(`Ошибка в drive для машины ${carId}:`, err.message);
                        allowDrive = false;

                    });

            }
            if (statusEngine === 'stopped') {
                returnCarToStart(carId);
                carStates.set(carId, { isDriving: false, isAtStart: true });
                // updateButtonStates();
            }
        })
}




export function setStartEngineListeners() {
    const garageAButtons = document.querySelectorAll('.garageA') as NodeListOf<HTMLButtonElement>;

    garageAButtons.forEach((button) => {

        button.addEventListener('click', () => {

            const carId = button.id;

            if (!carStates.has(Number(carId))) {
                carStates.set(Number(carId), { isDriving: false, isAtStart: true });
            }

            if (carId) {
                console.log('Старт двигателя машины номер:', carId);
                startStopEngine(Number(carId), 'started');
            }
        })
    })
    // updateButtonStates();

}

export function setStopEngineListeners() {
    const garageBButtons = document.querySelectorAll('.garageB') as NodeListOf<HTMLButtonElement>;

    garageBButtons.forEach((button) => {

        button.addEventListener('click', () => {

            const carId = button.id;

            if (carId) {
                console.log('Возвращение на старт:', carId);
                startStopEngine(Number(carId), 'stopped');
            }
        })
    })
    // updateButtonStates();
}


// function updateButtonStates() {
//     const garageAButtons = document.querySelectorAll('.garageA') as NodeListOf<HTMLButtonElement>;
//     const garageBButtons = document.querySelectorAll('.garageB') as NodeListOf<HTMLButtonElement>;

//     garageAButtons.forEach((button) => {
//         const carId = parseInt(button.id);
//         const carState = carStates.get(carId);

//         button.disabled = !(carState?.isAtStart);
//     });

//     garageBButtons.forEach((button) => {
//         const carId = parseInt(button.id);
//         const carState = carStates.get(carId);

//         button.disabled = carState?.isAtStart ?? true;
//     });
// }