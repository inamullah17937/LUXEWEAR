let count = 0;

const cartCount = document.getElementById("cart-count");

document.querySelectorAll(".add-cart").forEach(button => {

button.addEventListener("click", () => {

count++;

cartCount.textContent = count;

button.innerHTML = "Added ✓";

setTimeout(() => {
button.innerHTML = "Add To Cart";
},1000);

});

});

const filterBtns = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

filterBtns.forEach(btn => {

btn.addEventListener("click", () => {

filterBtns.forEach(b => b.classList.remove("active"));

btn.classList.add("active");

const filter = btn.dataset.filter;

products.forEach(product => {

if(filter === "all"){
product.style.display = "block";
}
else if(product.classList.contains(filter)){
product.style.display = "block";
}
else{
product.style.display = "none";
}

});

});

});