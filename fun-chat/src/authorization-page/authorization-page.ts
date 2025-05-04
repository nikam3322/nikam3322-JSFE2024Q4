export function validateForm(
    usernameInput: HTMLInputElement,
    passwordInput: HTMLInputElement,
    loginButton: HTMLButtonElement
  ) {
    const username = usernameInput.value;
    const password = passwordInput.value;
  
    const isUsernameValid = username.length >= 4;
    const hasUppercase = /[A-Z]/.test(password);
    const hasMinLength = password.length >= 8;
    const isPasswordValid = hasMinLength && hasUppercase;
  
    if (!isUsernameValid) {
      usernameInput.setCustomValidity('The username must contain at least 4 characters.');
    } else {
      usernameInput.setCustomValidity('');
    }
  
    if (!hasMinLength) {
      passwordInput.setCustomValidity('The password must contain at least 8 characters.');
    } else if (!hasUppercase) {
      passwordInput.setCustomValidity('The password must contain at least one capital letter.');
    } else {
      passwordInput.setCustomValidity('');
    }
  
    loginButton.disabled = !(usernameInput.checkValidity() && passwordInput.checkValidity());
  }
  


window.onload = () => {
    const usernameInput = document.getElementById('username') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;
    const loginButton = document.getElementById('log-in-btn') as HTMLButtonElement;

    usernameInput.addEventListener('input', () => validateForm(usernameInput, passwordInput, loginButton));
    passwordInput.addEventListener('input', () => validateForm(usernameInput, passwordInput, loginButton));

    usernameInput.addEventListener('focus', () => validateForm(usernameInput, passwordInput, loginButton));
    passwordInput.addEventListener('focus', () => validateForm(usernameInput, passwordInput, loginButton));

    usernameInput.addEventListener('blur', () => {
        if (!usernameInput.checkValidity()) {
            usernameInput.focus();
        }
    });
};