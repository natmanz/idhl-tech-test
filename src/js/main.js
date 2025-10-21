//variables
const cart = document.querySelector('.cart');
const overlay = document.querySelector('.overlay');
const addToBag = document.querySelector('.add-to-bag');
const cartButton = document.querySelector(".header__cart");
const cartClose = document.querySelector('.cart__close');
const continueButton = document.querySelector(".cart__continue-shopping");
const loader = document.getElementById("cart-loader");


//Open cart function
function openCart() {
  loader.classList.remove("hidden");
  setTimeout(() => {
    loader.classList.add("hidden");
    cart.classList.add("active");
    overlay.classList.add("active");
  }, 1000); // 1 second loading delay
}

//close cart function
function closeCart() {
  cart.classList.remove("active");
  overlay.classList.remove("active");
}

//add event listeners for click events 
addToBag.addEventListener("click", openCart);
cartButton.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
continueButton.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);