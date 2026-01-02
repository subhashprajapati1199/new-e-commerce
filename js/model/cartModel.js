import { getCurrentUser, getUsers, saveUsers } from "./userModel.js";

export const getCart = ()=>{
const currentUser = getCurrentUser();
 if (!currentUser) {
    alert("Please login first");
    window.location.href = 'login.html'
    return;
  }
  let users = getUsers();
 let user = users.find(u => u.id === currentUser.id);
return user.cart;
}

export const currentUserCartLength = ()=>{
   const currentUser = getCurrentUser();
   if (!currentUser) {
    alert("Please login first");
    window.location.href = 'login.html'
    return;
  }

   let users = getUsers();
 let user = users.find(u => u.id === currentUser.id);
//  console.log(user.cart.length)
return user.cart.length;
}

export function addToCart(product) {
  const currentUser = getCurrentUser();
   if (!currentUser) {
    alert("Please login first");
    window.location.href = 'login.html'
    return;
  }

   let users = getUsers();
 let user = users.find(u => u.id === currentUser.id);
  // let cart = JSON.parse(localStorage.getItem("cart")) || [];
   let cartItem = user.cart.find(
    item => item.productId === product.id
  );

  // check product already in cart
  // const existingProduct = cart.find(item => item.id === product.id);

  // if (existingProduct) {
  //   existingProduct.qty += 1;
  // } else {
  //   cart.push({
  //     id: product.id,
  //     title: product.title,
  //     price: product.price,
  //     dec:product.description,
  //     image: product.image,
  //     qty: 1
  //   });
  // }

    if (cartItem) {
    cartItem.qty += 1;
  } else {
    user.cart.push({
      id: product.id,
      title: product.title,
      image:product.image,
      dec:product.description,
      price: product.price,
      qty: 1
    });
  }
 saveUsers(users);
  // alert("Product added to cart");
  // localStorage.setItem("cart", JSON.stringify(cart));
}
// export function removeCart(id) {
//       console.log(id, typeof id);
//       let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   cart = cart.filter(item => Number(item.id) !== Number(id));
//   localStorage.setItem("cart", JSON.stringify(cart));
//   // let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   // console.log('cart id is', id);
//   //  cart = cart.filter(item => item.id !== id);
//   //  console.log(cart);
//   // localStorage.setItem('cart', JSON.stringify(cart));
//   }


export const removeCart =(id) =>{
const currentUser = getCurrentUser();
console.log(currentUser);
if (!currentUser) {
  alert("Please login first");
  window.location.href = "login.html";
  return;
}

let users = getUsers();
let user = users.find(u => u.id === currentUser.id);
console.log('user', user);
if (!user) {
  alert("User not found");
  return;
}

// ✅ remove item from cart
user.cart = user.cart.filter(
  item => Number(item.id) !== Number(id)
);

saveUsers(users);

}

