if (!localStorage.getItem('username')) {
    window.location.href = 'index.html';
}

//display username
const username = localStorage.getItem('username');
const userDisplay = document.querySelector('.username');
if (username && userDisplay) {
    userDisplay.textContent = `User: ${username}`;
}

//log out button
const logoutBtn = document.querySelector('.log-out-btn') as HTMLButtonElement;
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('username');
    window.location.href = 'index.html';
});


