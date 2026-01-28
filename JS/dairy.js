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

// Function to load Admin added Dairy products
function loadAdminDairy() {
    const grid = document.getElementById("dairyDisplayArea");
    // Admin page me humne 'myDairy' key use ki hai
    const adminData = JSON.parse(localStorage.getItem("myDairy") || "[]");

    adminData.forEach(item => {
        const html = `
            <div class="dairy-card">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>Fresh ${item.name}</p>
                <div class="price">${item.price}</div>
                <button class="btn" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
            </div>
        `;
        // 'afterbegin' ka matlab hai naye items grid mein sabse pehle dikhenge
        grid.insertAdjacentHTML('afterbegin', html);
    });
}

// Execute on page load
window.onload = function() {
    updateCartCount();
    loadAdminDairy();
};

function logout(){
    localStorage.removeItem("currentUserEmail");
    alert("Logged out successfully");
    window.location.href = "User_admin.html";
}