 // --- Decorations Setup ---
const deco = document.getElementById('decorations');

// Floating boxes
for(let i=0; i<4; i++){
    let box = document.createElement('div');
    box.className = 'floating-box';
    box.style.left = (10 + i*20) + '%';
    box.style.top = (20 + i*10) + 'px';
    box.style.animationDuration = (5 + i) + 's';
    box.style.animationDelay = i + 's';
    deco.appendChild(box);
}

// Fruits array for background
const fruits = [
    'https://img.icons8.com/color/48/apple.png',
    'https://img.icons8.com/color/48/banana.png',
    'https://img.icons8.com/color/48/cherries.png',
    'https://img.icons8.com/color/48/grapes.png',
    'https://img.icons8.com/color/48/strawberry.png',
    'https://img.icons8.com/color/48/watermelon.png',
    'https://img.icons8.com/color/48/orange.png',
    'https://img.icons8.com/color/48/pineapple.png'
];

// Falling fruits decoration
for(let i=0; i<15; i++){
    let fruit = document.createElement('div');
    fruit.className = 'falling-item';
    fruit.style.left = Math.random()*100 + '%';
    fruit.style.backgroundImage = `url(${fruits[Math.floor(Math.random()*fruits.length)]})`;
    fruit.style.animationDuration = (5 + Math.random()*5) + 's';
    fruit.style.animationDelay = Math.random()*5 + 's';
    deco.appendChild(fruit);
}

// --- Cart Logic Starts Here ---
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartBox = document.getElementById("cartBox");
let deleteBtn = document.getElementById("deleteBtn");
let checkoutBtn = document.getElementById("checkoutBtn");
let currentTotal = 0; // Total amount store karne ke liye variable

function renderCart() {
    cartBox.innerHTML = "";
    currentTotal = 0; // Har render par total reset karein

    if(cart.length === 0){
        cartBox.innerHTML = "<p style='text-align:center; font-size:1.2rem; color:#6b7280;'>Your cart is empty 😔</p>";
        deleteBtn.style.display = "none";
        checkoutBtn.style.display = "none";
        localStorage.setItem("orderTotal", "0"); // Empty cart total
    } else {
        cart.forEach((item, index) => {
            currentTotal += item.price;
            let div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <div class="item-info">
                    <input type="checkbox" class="delete-checkbox" data-index="${index}">
                    <span>${item.name}</span>
                </div>
                <span>Rs. ${item.price}</span>
            `;
            cartBox.appendChild(div);
        });

        // Total Display karna
        let totalDiv = document.createElement("div");
        totalDiv.className = "total";
        totalDiv.style.marginTop = "20px";
        totalDiv.style.fontWeight = "bold";
        totalDiv.style.fontSize = "1.2rem";
        totalDiv.style.borderTop = "2px solid #eee";
        totalDiv.style.paddingTop = "10px";
        totalDiv.innerText = `Total: Rs. ${currentTotal}`;
        cartBox.appendChild(totalDiv);

        deleteBtn.style.display = "block";
        checkoutBtn.style.display = "block";
    }
}

function deleteSelected() {
    let checkboxes = document.querySelectorAll(".delete-checkbox");
    let indicesToDelete = [];
    
    checkboxes.forEach(cb => {
        if (cb.checked) {
            indicesToDelete.push(parseInt(cb.getAttribute("data-index")));
        }
    });

    if (indicesToDelete.length === 0) { 
        alert("Please select items to delete!"); 
        return; 
    }

    // Ulte order mein delete karein taaki index na bigde
    cart = cart.filter((_, index) => !indicesToDelete.includes(index));
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function checkout() {
    if(cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    
    // YAHAN FIX HAI: Checkout se pehle total amount save kar rahe hain
    localStorage.setItem("orderTotal", currentTotal);
    
    // 'money.html' par bhej rahe hain
    window.location.href = "money.html";
}

function goToMenu() { 
    window.location.href = "main_menu.html"; 
}

// Page load hote hi cart dikhayein
renderCart();