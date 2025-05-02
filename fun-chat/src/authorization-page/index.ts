import './style.scss';
import { validateForm } from './authorization-page';


const usernameInput = document.getElementById('username') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const loginButton = document.getElementById('log-in-btn') as HTMLButtonElement;

const validate = () => validateForm(usernameInput, passwordInput, loginButton);

//authorization Page
usernameInput.addEventListener('input', () =>
    validateForm(usernameInput, passwordInput, loginButton)
);
passwordInput.addEventListener('input', () =>
    validateForm(usernameInput, passwordInput, loginButton)
);

validateForm(usernameInput, passwordInput, loginButton);



