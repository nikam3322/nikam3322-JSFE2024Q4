//add EventListeners for selecting car
let selectedCarId: number | null = null;

export function selectCarListeners() {

    const selectButtons = document.querySelectorAll('.select-btn');


    selectButtons.forEach((button) => {
        
        button.addEventListener('click', () => {
            const carId = button.id;

            if (carId) {

                selectedCarId = Number(carId);
                console.log('Выбрана машина с ID:', selectedCarId);

            }
        });
    });
}

export function getSelectedCarId(): number | null {
    return selectedCarId;
}