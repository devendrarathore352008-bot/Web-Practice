const addButton = document.getElementById("addToCart");
const cartDisplay = document.getElementById("cart-items");

addButton.addEventListener('click',function(){
    cartDisplay.textContent = 'Item Added Successfully'
});



const inputQuantity = document.getElementById("quantity");
const previewItems = document.getElementById("previewItems");

inputQuantity.addEventListener('input',function(event){
    previewItems.textContent = "Added " + event.target.value + " items"
});