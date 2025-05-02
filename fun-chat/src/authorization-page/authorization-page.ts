export function validateForm(
    usernameInput: HTMLInputElement,
    passwordInput: HTMLInputElement,
    loginButton: HTMLButtonElement
) {
    const username = usernameInput.value;
    const password = passwordInput.value;

    // const usernameErrorMessage = document.getElementById('username-error') as HTMLElement;
    // const passwordErrorMessage = document.getElementById('password-error') as HTMLElement;

    const isUsernameValid = usernameInput.checkValidity();
    const isPasswordValid = passwordInput.checkValidity();

    //Checking for username
    let usernameMessage = '';
    if (username.length < 4) {
        usernameMessage = 'The username must contain at least 4 characters.';
    }
    usernameInput.setCustomValidity(usernameMessage);
    usernameInput.reportValidity();

    //Checking for password
    const hasUppercase = /[A-Z]/.test(password);
    const hasMinLength = password.length >= 8;

    let passwordMessage = '';

    if (!hasMinLength) {
        passwordMessage = 'The password must contain at least 8 characters.';
    } else if (!hasUppercase) {
        passwordMessage = 'The password must contain at least one capital letter.';
    }

    passwordInput.setCustomValidity(passwordMessage);
    passwordInput.reportValidity();

    loginButton.disabled = !(isUsernameValid && isPasswordValid);


}


window.onload = () => {
    const usernameInput = document.getElementById('username') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;
    const loginButton = document.getElementById('log-in-btn') as HTMLButtonElement;

    // Подключаем обработчики событий для ввода
    usernameInput.addEventListener('input', () => validateForm(usernameInput, passwordInput, loginButton));
    passwordInput.addEventListener('input', () => validateForm(usernameInput, passwordInput, loginButton));

    // Подключаем обработчики для фокуса
    usernameInput.addEventListener('focus', () => validateForm(usernameInput, passwordInput, loginButton));
    passwordInput.addEventListener('focus', () => validateForm(usernameInput, passwordInput, loginButton));

    // Дополнительно, можно попробовать обработать событие blur (потеря фокуса)
    // Чтобы не фокусировать поле пароля, если поле username не прошло валидацию
    usernameInput.addEventListener('blur', () => {
        if (!usernameInput.checkValidity()) {
            usernameInput.focus();  // Это может помочь избежать автоматического переключения фокуса
        }
    });
};