//switch car to drive mode


export function driveCar(carId: number, velocity: number, distance: number, onFinish: () => void, shouldStop: () => boolean) {


    const carElement = document.getElementById(`svg${carId}`);

    let startTime: number | null = null;
    const duration = (distance / velocity) * 1000;

    function animate(timestamp: number) {

        if (shouldStop()) {
            console.log(`Анимация остановлена для машины ${carId}`);
            return;
        }


        if (!startTime) startTime = timestamp;
        const elapsedTime = timestamp - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const translateX = progress * distance;

        if (carElement) {
            carElement.style.transform = `translateX(${translateX}px)`;
        }

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            onFinish();
        }
    }
    requestAnimationFrame(animate)

}

export function returnCarToStart(carId: number) {
    const carElement = document.getElementById(`svg${carId}`);
    if (carElement) {
        carElement.style.transform = `translateX(0px)`;
    }
}
