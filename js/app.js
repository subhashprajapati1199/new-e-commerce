//<------------------------------ navbar reponsiv js  logic  -------------------------->

// import { loadCart } from "./controller/cartController.js";
import { loadProducts } from "./controller/productController.js";
import { initUserProfile } from "./view/productView.js";


export function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.innerText = message;
  toast.className = `show ${type}`;

  setTimeout(() => {
    toast.className = "";
  }, 2000);
}



// loadProducts();
document.addEventListener("DOMContentLoaded", initUserProfile);
document.addEventListener("DOMContentLoaded", loadProducts());


// const cart = document.querySelector('.cartIcon');
// console.log("card icons", cart)
// cart.addEventListener('click', ()=>{
//  if (window.location.pathname.includes("cart.html")) {
//     loadCart();
//   }
// });

// document.addEventListener("DOMContentLoaded", () => {
//   if (window.location.pathname.includes("cart.html")) {
//     loadCart();
//   }
// });

