
import { openCartPage } from "../controller/cartController.js";
import { toggleMenu } from "../controller/navbarController.js";

export const initNavbar = () => {
  const hamburger = document.getElementById("hamburger");

  if (hamburger) {
    hamburger.addEventListener("click", toggleMenu);
  }

  const cartBtn = document.querySelector(".icon");
  if (cartBtn) {
    cartBtn.addEventListener("click",openCartPage );
  }
};

