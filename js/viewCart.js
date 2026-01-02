import { loadCart } from "./controller/cartController.js";

    // console.log(window.location.pathname );
loadCart();



 export function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.innerText = message;
  toast.className = `show ${type}`;

  setTimeout(() => {
    toast.className = "";
  }, 2000);
}