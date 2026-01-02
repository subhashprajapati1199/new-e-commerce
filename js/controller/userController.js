// import { getUsers, saveUsers } from "../models/userModel.js";

import { getCurrentUser, getUsers, logoutUser, saveUsers } from "../model/userModel.js";
import { clearForm } from "../view/userView.js";

export function registerUser(name, email, password) {
  if (!name || !email || !password) {
    alert("All fields required");
    return;
  }

  let users = getUsers();

  if (users.find(u => u.email === email)) {
    alert("User already exists");
    clearForm();
  
    return;
  }

  users.push({
    id: Date.now(),
    name,
    email,
    password,
    cart: []
  });

  saveUsers(users);
  alert("Registered successfully");
  window.location.href = 'index.html';
}


export const login = (email, password) => {
  if (!email || !password) {
    alert("All fields required");
    return;
  }

  const users = getUsers();

  // ✅ correct user find
  const user = users.find(user => user.email === email);

  if (!user) {
    alert("User not found, please register first");
    window.location.href = "register.html";
    return;
  }

  // ✅ password check
  if (user.password !== password) {
    alert("Invalid password");
    return;
  }

  // ✅ login success
  localStorage.setItem("currentUser", JSON.stringify(user));
  window.location.href = "index.html";
};



export const  logOut = ()=>{
const currentUser = getCurrentUser();
if(!currentUser)return
logoutUser();
window.location.href = "index.html";
}


