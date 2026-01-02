import { fetchProducts } from "../model/ProductModel.js"
import { initNavbar } from "../view/navbarView.js";
import { renderProducts } from "../view/productView.js";
import { updateCartCount } from "./cartController.js";

export const loadProducts = async () => {
const products = await fetchProducts(); //  promise wrap function 
// console.log(products);
renderProducts(products); // callback function    
updateCartCount();
initNavbar();

}


// export const addToCart = async(id)=>{

// const products = await fetchProducts(); //  promise wrap function 
// if(!products){
//     throw new Error("Product Fetch Error");
// }
// const product = products.find(product=>product.id === id);

// console.log('producr search by id ', product);


// }



