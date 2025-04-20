import { getCars } from "./get-cars";
import { getSelectedCarId } from "./select-car";


export function updateCar() {
    const selectedId = getSelectedCarId();
    if (!selectedId) {
        console.log('Машина не выбрана!');
        return;
    }

    const updateTextValue = (document.getElementById('updateText') as HTMLInputElement).value;
    const updateColorValue = (document.getElementById('updateColor') as HTMLInputElement).value;
    console.log('ID обновленной машины:', selectedId)
    console.log('Название:', updateTextValue);
    console.log('Цвет:', updateColorValue);

    fetch(`http://127.0.0.1:3000/garage/${selectedId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: updateTextValue,
            color: updateColorValue,
        })
    })
        .then(res => res.json())
        .then(data => {
            getCars();
            (document.getElementById('updateText') as HTMLInputElement).value = '';
            (document.getElementById('updateColor') as HTMLInputElement).value = '#000000';
        });
}