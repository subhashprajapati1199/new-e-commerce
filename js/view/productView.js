
import { showToast } from "../app.js";
import { updateCartCount } from "../controller/cartController.js";
import { logOut } from "../controller/userController.js";
import { addToCart } from "../model/cartModel.js";
import { getCurrentUser } from "../model/userModel.js";

const productContainer = document.querySelector('#product-container');
const userIcon = document.querySelector(".user");
const userProfile = document.getElementById("userProfile");
const profileName = document.getElementById("profileName");
const logOutBtn = document.getElementById("logoutBtn");




export function initUserProfile() {
  const currentUser = getCurrentUser();
  if(currentUser){
    userIcon.style.color= 'red';
  }
  if (!currentUser) return;

  profileName.textContent = `Hello, ${currentUser.name}`;

  userIcon.addEventListener("click", () => {
    console.log('user-icons')
    userProfile.style.display =
      userProfile.style.display === "block" ? "none" : "block";
  });

  logOutBtn.addEventListener('click', ()=>{
    logOut();
     userProfile.style.display =
      userProfile.style.display === "block" ? "none" : "block";
  })
}

export const renderProducts = (products) => {
  if(!productContainer) return
    productContainer.innerHTML = '';
    products.forEach((product) => {
        const productCardDiv = document.createElement('div');
        productCardDiv.className = 'product-card';
        const productImageDiv = document.createElement('div');
        productImageDiv.className = 'product-image';   // 👈 div ko class

        const productImg = document.createElement('img');
        productImg.className = 'product-img';
        productImg.src = product.image;
        productImg.alt = product.title;

        const span = document.createElement('span');
        span.className = 'badge';
        span.innerText = 'New';

        productImageDiv.appendChild(productImg);
        productImageDiv.appendChild(span);
        productCardDiv.appendChild(productImageDiv);

        // console.log(productImageDiv);

        const productDetails = document.createElement('div');

        productDetails.className = 'product-details';
        const h3 = document.createElement('h3');
        h3.className = 'product-title';
        h3.innerText = product.title;
        const p = document.createElement('p');
        p.className = 'product-price';
        const price  = Math.round(product.price);
      
        p.innerText = `₹ ${price}`;

        // ratting ka code baad main 

        const button = document.createElement('button');
        button.className = 'btn-add-cart';
        button.innerText = 'Add to card';

        productDetails.appendChild(h3);
        productDetails.appendChild(p);
        button.addEventListener('click', () => {
            addToCart(product);
            updateCartCount();
            // alert("Product added to cart 🛒");
            showToast("Product add to cart 🛒", "success");

        });;
        productDetails.appendChild(button);

        productCardDiv.appendChild(productDetails);
        productContainer.appendChild(productCardDiv);

    });
}





