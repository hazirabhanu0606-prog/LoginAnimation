const loginForm = document.querySelector('.login');
const registerForm = document.querySelector('.register');

const loginBtn = document.getElementById('login');
const registerBtn = document.getElementById('register');

loginForm.classList.add('active');

registerBtn.onclick = () =>{
loginForm.classList.remove('active');
registerForm.classList.add('active');
}

loginBtn.onclick = () =>{
registerForm.classList.remove('active');
loginForm.classList.add('active');
}