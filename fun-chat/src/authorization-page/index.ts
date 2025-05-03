import './style.scss';
import { validateForm } from './authorization-page';


const usernameInput = document.getElementById('username') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const loginButton = document.getElementById('log-in-btn') as HTMLButtonElement;
const form = document.querySelector('form') as HTMLFormElement;

if (localStorage.getItem('username')) {
    window.location.href = 'main-page.html';
}

//Validation when entering
const validate = () => validateForm(usernameInput, passwordInput, loginButton);
usernameInput.addEventListener('input', validate);
passwordInput.addEventListener('input', validate);


form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isUsernameValid = usernameInput.checkValidity();
    const isPasswordValid = passwordInput.checkValidity();

    if (isUsernameValid && isPasswordValid) {
        localStorage.setItem('username', usernameInput.value);
        window.location.href = 'main-page.html';
    }
});


