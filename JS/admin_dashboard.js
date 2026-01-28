function checkAccess(type) {
    const email = localStorage.getItem("currentUserEmail");
    
    if (!email) {
        alert("🔒 Access Denied! Pehle Login ya Sign Up karein.");
        window.location.href = "User_admin.html";
        return;
    }

    if (type === 'Admin') {
        const admins = JSON.parse(localStorage.getItem("admins") || "[]");
        const isAdmin = admins.some(a => a.email === email);
        
        if (isAdmin) {
            window.location.href = "add_grocery.html"; 
        } else {
            alert("❌ Sirf Admin hi 'Add Fruits' access kar sakta hai!");
        }
    } 
    else if (type === 'User') {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const admins = JSON.parse(localStorage.getItem("admins") || "[]");
        
        const isUser = users.some(u => u.email === email);
        const isAdmin = admins.some(a => a.email === email);

        // Agar user ya admin koi bhi login hai toh home page khulega
        if (isUser || isAdmin) {
            window.location.href = "home_page.html";
        } else {
            alert("❌ Account not found!");
            window.location.href = "User_admin.html";
        }
    }
}

function logout() {
    localStorage.removeItem("currentUserEmail");
    alert("Logged out successfully!");
    window.location.href = "User_admin.html"; // Yahan bhi User_admin.html kar diya hai
}