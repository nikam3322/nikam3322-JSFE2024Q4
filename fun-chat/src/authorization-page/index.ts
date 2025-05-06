import './style.scss';
import { validateForm } from './authorization-page';




const usernameInput = document.getElementById('username') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const loginButton = document.getElementById('log-in-btn') as HTMLButtonElement;
const form = document.querySelector('form') as HTMLFormElement;
const errorMessageDiv = document.getElementById('error-message') as HTMLDivElement;


if (localStorage.getItem('username')) {
    window.location.href = 'main-page.html';
}

const validate = () => validateForm(usernameInput, passwordInput, loginButton);
usernameInput.addEventListener('input', validate);
passwordInput.addEventListener('input', validate);

usernameInput.addEventListener('blur', () => usernameInput.reportValidity());
passwordInput.addEventListener('blur', () => passwordInput.reportValidity());



form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isUsernameValid = usernameInput.checkValidity();
    const isPasswordValid = passwordInput.checkValidity();

    if (isUsernameValid && isPasswordValid) {
        const login = usernameInput.value;
        const password = passwordInput.value;

        const ws = new WebSocket('ws://localhost:4000');

        ws.addEventListener('open', () => {
            const loginMessage = {
                id: crypto.randomUUID(),
                type: "USER_LOGIN",
                payload: {
                    user: {
                        login,
                        password,
                    },
                },
            };

            console.log("Send to server:", loginMessage);
            ws.send(JSON.stringify(loginMessage));
        });

        ws.addEventListener('message', (event) => {
            const response = JSON.parse(event.data);
            console.log("Server response:", response);

            if (response.type === "ERROR") {
                const errorMessage = response.payload.error;

                errorMessageDiv.textContent = `Error: ${errorMessage}`;
                errorMessageDiv.style.display = 'block';
            } else {
                localStorage.setItem('username', login);
                window.location.href = 'main-page.html';
            }
        });

        ws.addEventListener('error', (event) => {
            console.error("Error WebSocket:", event);
            errorMessageDiv.textContent = "Connection error. Try again later.";
            errorMessageDiv.style.display = 'block';
        });
    } else {
        form.reportValidity();
    }
});


const infoBtn = document.getElementById('info-btn');
const infoMessage = document.getElementById('infoMessage');
infoBtn?.addEventListener('click', () => {
    if (infoMessage) {
        console.log(infoBtn, infoMessage.classList);
        infoMessage.classList.toggle('visible');
    }
});


const infoBtn = document.getElementById('info-btn');
const infoMessage = document.getElementById('infoMessage');
infoBtn?.addEventListener('click', () => {
    if (infoMessage) {
        const isVisible = infoMessage.style.display === 'flex';
        infoMessage.style.display = isVisible ? 'none' : 'flex';
    }

})