 // Particle Generator
        for(let i=0; i<20; i++) {
            let p = document.createElement('div');
            p.className = 'particle';
            p.style.left = Math.random() * 100 + 'vw';
            p.style.setProperty('--d', (Math.random() * 5 + 5) + 's');
            p.style.animationDelay = Math.random() * 5 + 's';
            document.body.appendChild(p);
        }

        // checkout_details.html ke script mein ye update karein:
function placeOrder() {
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const address = document.getElementById('custAddress').value.trim();
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = cart.reduce((sum, item) => sum + parseInt(item.price), 0);

    if(!name || !phone || !address) {
        alert("Please fill all fields!");
        return;
    }

    // --- NAYA LOGIC: Order ko permanent list mein save karna ---
    let allOrders = JSON.parse(localStorage.getItem("allOrders")) || [];
    const newOrder = {
        name: name,
        phone: phone,
        address: address,
        total: total,
        date: new Date().toLocaleDateString()
    };
    allOrders.push(newOrder);
    localStorage.setItem("allOrders", JSON.stringify(allOrders));
    // ---------------------------------------------------------

    // Purana logic (receipt ke liye)
    localStorage.setItem("orderName", name);
    localStorage.setItem("orderPhone", phone);
    localStorage.setItem("orderAddress", address);
    localStorage.setItem("orderTotal", total);

    location.href = 'final_receipt.html';
}