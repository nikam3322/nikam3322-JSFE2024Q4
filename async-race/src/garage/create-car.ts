import { getCars } from './get-cars';

export function createCar() {

    const createTextValue = (document.getElementById('createText') as HTMLInputElement).value;
    const createColorValue = (document.getElementById('createColor') as HTMLInputElement).value;
    console.log('Название:', createTextValue);
    console.log('Цвет:', createColorValue);

    fetch('http://127.0.0.1:3000/garage', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: createTextValue,
            color: createColorValue,
        })
    })
        .then(res => res.json())
        .then(data => getCars())
        .then(() => {
            (document.getElementById('createText') as HTMLInputElement).value = '';
            (document.getElementById('createColor') as HTMLInputElement).value = '#000000';
            getCars();
        });


}
