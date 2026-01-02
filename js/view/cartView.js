import { loadCart, updateCartCount } from "../controller/cartController.js";
import { removeCart } from "../model/cartModel.js";
import { showToast } from "../app.js";

export const renderCartItems = (carts) => {
  const cartContainer = document.getElementById("cart-items");
  cartContainer.innerHTML = '';
  // console.log(cartContainer);
  if (carts.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty</p>";
    return;
  }
  const cartLength = document.querySelector('#cart-length');
  cartLength.innerHTML = '';
  cartLength.innerHTML = ` Cart Lenth is : ${carts.length}`;
    cartLength.style.background = 'linear-gradient(135deg, #ff6a00, #ff8c1a)';
  carts.forEach((itam) => {
    // console.log(itam);
    const productCartDiv = document.createElement('div');
    productCartDiv.className = 'productCardDiv';
    // productCartDiv.innerHTML = "heeeeeeeeeeee"

    const cartImgDiv = document.createElement('div');
    cartImgDiv.className = 'cardImgDiv';
    const img = document.createElement('img');
    img.src = itam.image;
    img.alt = itam.title;
    cartImgDiv.appendChild(img)
    productCartDiv.appendChild(cartImgDiv);

    const productInfoDiv = document.createElement('div');
    productInfoDiv.className = 'productInfo';


    const productName = document.createElement('h3');
    productName.className = 'productName';
    productName.innerText = itam.title;

    const productDec = document.createElement('p');
    productDec.className = 'productDec';
    productDec.innerText = itam.dec;
    const productPrice = document.createElement('h4');
    productPrice.className = 'productPrice';
    const price = Math.round(itam.price);
    productPrice.innerText = `₹ ${price} `;

    const btnDiv = document.createElement('div')
    btnDiv.className = 'btnDiv';
    const removeCartBtn = document.createElement('button');
    removeCartBtn.className = 'removeCart';
    removeCartBtn.innerText = 'Remove Cart'

    removeCartBtn.addEventListener('click', ()=>{
      console.log(itam.id, typeof itam.id);
      removeCart(itam.id);
      updateCartCount();
      loadCart();
      showToast("Product removed from cart ❌", "remove");
      // alert('cart sucess fully remove');
      // console.log(itam.id); // debug
      // console.log('remove Cart');// debug
    })
    
    const buyProductBtn = document.createElement('button');
    buyProductBtn.className = 'buyProduct';
    buyProductBtn.innerText = 'Buy Product';

    console.log(buyProductBtn);

    buyProductBtn.addEventListener('click', ()=>{
      console.log('buy Product');
    })

    btnDiv.appendChild(removeCartBtn);
    btnDiv.appendChild(buyProductBtn);

    //  ratting baad main --------------------------------------->

    productInfoDiv.appendChild(productName);
    productInfoDiv.appendChild(productPrice);
    productInfoDiv.appendChild(productDec);
    productInfoDiv.appendChild(btnDiv);
    productCartDiv.appendChild(productInfoDiv);
    // console.log(productCartDiv);
    cartContainer.appendChild(productCartDiv);
  })


};
