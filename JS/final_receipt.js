 window.onload = function() {
    // LocalStorage se data nikalna
    const name = localStorage.getItem("orderName") || "Customer";
    const phone = localStorage.getItem("orderPhone") || "N/A";
    const address = localStorage.getItem("orderAddress") || "N/A";
    const total = localStorage.getItem("orderTotal") || "0";

    // Data ko HTML mein set karna
    document.getElementById('resName').innerText = name;
    document.getElementById('resPhone').innerText = phone;
    document.getElementById('resAddress').innerText = address;
    document.getElementById('resTotal').innerText = "Rs. " + total;
};

function finishOrder() {
    // 1. Success Message Alert
    alert("🎉 Order Placed Successfully! Thank you for shopping with H & A Grocery.");

    // 2. Data saaf karna (Order complete hone ke baad)
    localStorage.removeItem("cart");
    localStorage.removeItem("orderTotal");
    localStorage.removeItem("orderName");
    localStorage.removeItem("orderPhone");
    localStorage.removeItem("orderAddress");

    // 3. Home page par redirect karna
    window.location.href = 'home_page.html';
}