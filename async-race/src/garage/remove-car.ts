import { getCars } from './get-cars';


export function removeCar(id: number) {

    fetch(`http://127.0.0.1:3000/garage/${id}`, {
        method: 'DELETE',
    })
        .then(res => res.json())
        .then(data => {
            getCars();
            console.log(data);
        });
}

export function setRemoveListeners() {
    let removeBtnsArray = Array.from(document.getElementsByClassName('remove-btn')) as HTMLButtonElement[];
    removeBtnsArray.forEach((el) => {
        el.addEventListener('click', () => {
            const id = el.id;
            if (id) {
                removeCar(Number(id))
            }
        });
    });
}