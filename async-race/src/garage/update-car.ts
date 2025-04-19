function updateCar() {
    const updateTextValue = (document.getElementById('updateText') as HTMLInputElement).value;
    const updateColorValue = (document.getElementById('updateColor') as HTMLInputElement).value;
    console.log('Название:', createTextValue);
    console.log('Цвет:', createColorValue);

    fetch('http://127.0.0.1:3000/garage', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: updateTextValue,
            color: updateColorValue,
        })
    })
}