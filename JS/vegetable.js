let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
    document.getElementById("cartCount").innerText = cart.length;
}

function addToCart(name, price){
    let existing = cart.find(item => item.name === name);
    if(existing){
        existing.quantity += 1;
    } else {
        cart.push({name: name, price: price, quantity: 1});
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart!");
}

// Logic to load Admin Vegetables
function loadAdminVeg() {
    const grid = document.getElementById("vegDisplayArea");
    const adminVeg = JSON.parse(localStorage.getItem("myVegetables") || "[]");

    adminVeg.forEach(veg => {
        const vegHTML = `
            <div class="veg-card">
                <img src="${veg.image}" alt="${veg.name}">
                <h3>${veg.name}</h3>
                <p>Fresh ${veg.name}</p>
                <div class="price">${veg.price}</div>
                <button class="btn" onclick="addToCart('${veg.name}', ${veg.price})">Add to Cart</button>
            </div>
        `;
        grid.insertAdjacentHTML('afterbegin', vegHTML);
    });
}

window.onload = function() {
    updateCartCount();
    loadAdminVeg();
};

function logout(){
    localStorage.removeItem("currentUserEmail");
    alert("Logged out successfully");
    window.location.href = "User_admin.html";
}