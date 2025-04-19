//switch car to drive mode

const animationIds = new Map<number, number>();


export function driveCar(carId: number, velocity: number, distance: number) {
    const carElement = document.getElementById(`svg${carId}`);

    let startTime: number | null = null;
    const duration = distance / velocity;

    function animate(timestamp: number) {

        if (!startTime) startTime = timestamp;
        const elapsedTime = timestamp - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const translateX = progress * distance;

        if (carElement) {
            carElement.style.transform = `translateX(${translateX}px)`;
        }

        if (progress < 1) {
            const id = requestAnimationFrame(animate);
            animationIds.set(carId, id);
        }
    }
    const id = requestAnimationFrame(animate);
    animationIds.set(carId, id);

}

export function stopCar(carId: number) {
    const id = animationIds.get(carId);
    if (id !== undefined) {
        cancelAnimationFrame(id);
        console.log(`Анимация машины ${carId} остановлена`);
    }
}
