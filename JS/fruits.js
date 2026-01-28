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

function loadAdminFruits() {
    const grid = document.getElementById("fruitGrid");
    const adminFruits = JSON.parse(localStorage.getItem("myFruits") || "[]");

    adminFruits.forEach(fruit => {
        const fruitHTML = `
            <div class="fruit-card">
                <img src="${fruit.image}" alt="${fruit.name}">
                <h3>${fruit.name}</h3>
                <p>Fresh ${fruit.name}</p> 
                <div class="price">${fruit.price}</div>
                <button class="btn" onclick="addToCart('${fruit.name}', ${fruit.price})">Add to Cart</button>
            </div>
        `;
        grid.insertAdjacentHTML('afterbegin', fruitHTML);
    });
}

window.onload = function() {
    updateCartCount();
    loadAdminFruits();
};

function logout(){
    localStorage.removeItem("currentUserEmail");
    alert("Logged out successfully");
    window.location.href = "User_admin.html";
}