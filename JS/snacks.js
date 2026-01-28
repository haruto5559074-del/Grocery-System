let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
    document.getElementById("cartCount").innerText = cart.length;
}

function addToCart(name, price){
    let existing = cart.find(item => item.name === name);
    if(existing){
        existing.quantity += 1;
    } else {
        cart.push({name, price, quantity:1});
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart!");
}

// Function to load Admin added Snacks
function loadAdminSnacks() {
    const grid = document.getElementById("snacksDisplayArea");
    const adminData = JSON.parse(localStorage.getItem("mySnacks") || "[]");

    adminData.forEach(item => {
        const html = `
            <div class="veg-card">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>Fresh ${item.name}</p>
                <div class="price">${item.price}</div>
                <button class="btn" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
            </div>
        `;
        // 'afterbegin' ensures new admin items appear at the top
        grid.insertAdjacentHTML('afterbegin', html);
    });
}

// Initializing
window.onload = function() {
    updateCartCount();
    loadAdminSnacks();
};

function logout(){
    localStorage.removeItem("currentUserEmail");
    alert("Logged out successfully");
    window.location.href = "User_admin.html";
}