const addButton = document.getElementById("addToCart");
const cartDisplay = document.getElementById("cart-items");

addButton.addEventListener('click',function(){
    cartDisplay.textContent = 'Item Added Successfully'
});
