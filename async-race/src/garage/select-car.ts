//add EventListeners for selecting car
export function selectCar() {

    const selectButtons = document.querySelectorAll('.select-btn'); 


    selectButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const carId = button.id; 
            
            if (carId) {
                
                const selectedCarId = carId;
                console.log('Выбрана машина с ID:', selectedCarId);
                
            }
        });
    });
}