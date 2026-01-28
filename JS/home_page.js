 // --- AUTHENTICATION CHECK ---
    function checkUserSession() {
        const currentUserEmail = localStorage.getItem('currentUserEmail');
        
        // Dono data fetch karein
        const users = JSON.parse(localStorage.getItem('users') || "[]");
        const admins = JSON.parse(localStorage.getItem('admins') || "[]");

        // Kisi bhi array mein account dhoondein (Yehi galti thi pehle)
        const account = users.find(u => u.email === currentUserEmail) || 
                        admins.find(a => a.email === currentUserEmail);

        if (account) {
            // Role display karein (User ya Admin)
            document.getElementById('userName').innerText = "Hi, " + account.name + " (" + account.role + ")";
        } else {
            // Agar account nahi mila toh login page par bhej dein
            alert("Please login first!");
            window.location.href = "User_admin.html";
        }
    }

    // Page load hote hi session check karein
    checkUserSession();

    function logout(){
        localStorage.removeItem('currentUserEmail');
        alert("Logged out successfully!");
        window.location.href = "User_admin.html";
    }

    function addToCart(product){
        let cart = JSON.parse(localStorage.getItem('cart') || "[]");
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${product} added to cart!`);
    }