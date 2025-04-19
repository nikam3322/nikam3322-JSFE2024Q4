let idEngine: number | null = null;
let statusEngine: string | null = null;
let selectedAButtonID: number | null = null;

export function startStopEngine(idEngine: number, statusEngine: string) {
    const url = `http://127.0.0.1:3000/engine?id=${idEngine}&status=${statusEngine}`;
    fetch(url, {
        method: 'PATCH',
    })
        .then(res => res.json())
        .then(data => console.log(data))
}

export function setStartEngineListeners() {


    const garageAButtons = document.querySelectorAll('.garageA');

    garageAButtons.forEach((button) => {

        button.addEventListener('click', () => {

            const idEngine = button.id;

            if (idEngine) {
                selectedAButtonID = Number(idEngine);
                console.log('Старт двигателя машины номер:', selectedAButtonID);
                startStopEngine(selectedAButtonID, 'started');
            }
        })
    })

}
