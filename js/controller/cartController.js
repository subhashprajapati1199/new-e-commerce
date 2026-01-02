import { currentUserCartLength, getCart } from "../model/cartModel.js";
import { getCurrentUser } from "../model/userModel.js";
import { renderCartItems } from "../view/cartView.js";
// import { renderCart } from "../view/cartView.js";

export function updateCartCount() {
  // const cart = getCart();
  // const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
const cartLength = currentUserCartLength();
  const cartEl = document.querySelector(".cart span")
  if (!cartEl) return
  // cartEl.innerText = totalQty;
  cartEl.innerText = cartLength;

  // const cartCountEl = document.getElementById("cart-count");

  // if (!cartCountEl) return; // 👈 agar element nahi hai to kuch mat karo
}



export const loadCart = () => {
  const cart = getCart();
  console.log(cart);
  //  console.log("AFTER REMOVE CART:", cart);
  renderCartItems(cart); //callback function
}


export const openCartPage = () => {
  window.location.href = "cart.html";
};

