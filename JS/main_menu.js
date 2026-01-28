function openCategory(page){
    window.location.href = page;
}

function logout(){
    localStorage.removeItem("currentUserEmail");
    alert("Logged out successfully");
    window.location.href = "User_admin.html";
}
/* ===== CART SYSTEM ===== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add Item
function addToCart(name, price){
    const item = { name, price };

    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart 🛒");
}

// Update cart count
function updateCartCount(){
    document.getElementById("cartCount").innerText = cart.length;
}

// Load count on page load
updateCartCount();

function openCategory(page){
    window.location.href = page;
}

function logout(){
    localStorage.removeItem("currentUserEmail");
    alert("Logged out successfully");
    window.location.href = "User_admin.html";
}