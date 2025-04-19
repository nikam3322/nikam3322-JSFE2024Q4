//switch car to drive mode

export function driveCar(carId: number, velocity: number, distance: number) {
    const carElement = document.getElementById(`svg${carId}`);

    // Начальное время анимации
    let startTime: number | null = null;

    // Переводим скорость в миллисекунды на 1px
    const duration = distance / velocity; // время, которое нужно для прохождения всей дистанции

    // Функция анимации
    function animate(timestamp: number) {
        console.log(`Анимация для машины ${carId} началась со скоростью ${velocity} и дистанцией ${distance}px`);

        if (!startTime) startTime = timestamp; // Запоминаем момент начала анимации
        const elapsedTime = timestamp - startTime; // Время, прошедшее с начала анимации

        // Прогресс анимации от 0 до 1
        const progress = Math.min(elapsedTime / duration, 1);

        // Смещение по оси X, которое будет увеличиваться по мере анимации
        const translateX = progress * distance;

        // Применяем трансформацию для движения машины
        if (carElement) {
            carElement.style.transform = `translateX(${translateX}px)`;
        }


        // Если анимация не завершена, вызываем requestAnimationFrame снова
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    // Запускаем анимацию
    requestAnimationFrame(animate);
}