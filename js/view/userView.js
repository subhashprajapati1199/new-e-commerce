import {login, registerUser } from "../controller/userController.js";
const form = document.querySelector('#form');
const registerBTn = document.getElementById("registerBtn");
const loginBtn = document.getElementById("loginBtn");


export const clearForm = () =>{
    const input = form.querySelectorAll('input');
    input.forEach(input => input.value = '');
}


 const  registerFormSubmit =  (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const conformPassword = document.getElementById('conformPassword').value;

    if(password !== conformPassword){
        return alert("Password and conform password not same ");
    }
    registerUser(name, email, password);
    clearForm();
  };


  const loginFormSubmit = (e)=>{
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(!email | !password){
        return alert('All field Required');
    }
    login(email, password);
    clearForm();
  }

  if(registerBTn){
    registerBTn.addEventListener("click",registerFormSubmit );
  }

if(loginBtn){
    loginBtn.addEventListener('click', loginFormSubmit)
}
    
