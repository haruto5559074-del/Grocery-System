  let currentRole = "User"; // Default role

    function toggleAuth() {
        const container = document.getElementById("authContainer");
        container.classList.toggle("active");
        
        const isSignup = container.classList.contains("active");
        document.getElementById("panelTitle").innerText = isSignup ? "Welcome Back!" : "New Here?";
        document.getElementById("panelText").innerText = isSignup ? "To keep connected, please login with your info" : "Sign up and start your journey with our professional system.";
        document.getElementById("toggleBtn").innerText = isSignup ? "Sign In" : "Sign Up";
    }

    function changeRole(el, role) {
        // Sirf current form ke tabs update honge
        el.parentElement.querySelectorAll("span").forEach(s => s.classList.remove("active"));
        el.classList.add("active");
        currentRole = role;
    }

    function togglePass(id) {
        const input = document.getElementById(id);
        input.type = input.type === "password" ? "text" : "password";
    }

    // ===== DATA HELPERS =====
    function getAdmins() {
        return JSON.parse(localStorage.getItem("admins") || "[]");
    }

    function getUsers() {
        return JSON.parse(localStorage.getItem("users") || "[]");
    }

    // ================= SIGN UP LOGIC =================
    function handleRegister() {
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const pass = document.getElementById("regPass").value.trim();

        if (!name || !email || !pass) {
            alert("❌ All fields are required!");
            return;
        }

        if (currentRole === "Admin") {
            let admins = getAdmins();
            // 🔒 ADMIN LIMIT: 2
            if (admins.length >= 2) {
                alert("❌ Registration Error: Only 2 Admin accounts are allowed.");
                return;
            }
            if (admins.some(a => a.email === email)) {
                alert("❌ This email is already an Admin.");
                return;
            }
            admins.push({ name, email, pass, role: "Admin" });
            localStorage.setItem("admins", JSON.stringify(admins));
            
            alert("✅ Admin registered successfully!");
            localStorage.setItem("currentUserEmail", email);
            window.location.href = "admin_dashboard.html";

        } else {
            // USER LOGIC: Unlimited
            let users = getUsers();
            if (users.some(u => u.email === email)) {
                alert("❌ This email is already a registered User.");
                return;
            }
            users.push({ name, email, pass, role: "User" });
            localStorage.setItem("users", JSON.stringify(users));

            alert("✅ User registered successfully!");
            localStorage.setItem("currentUserEmail", email);
            window.location.href = "home_page.html"; // User redirect
        }
    }

    // ================= SIGN IN LOGIC =================
    function handleLogin() {
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const pass = document.getElementById("loginPass").value.trim();

        const admins = getAdmins();
        const users = getUsers();

        // Check Admins first
        const adminFound = admins.find(a => a.email === email && a.pass === pass);
        if (adminFound) {
            alert(`✅ Welcome Admin, ${adminFound.name}`);
            localStorage.setItem("currentUserEmail", email);
            window.location.href = "admin_dashboard.html";
            return;
        }

        // Check Users second
        const userFound = users.find(u => u.email === email && u.pass === pass);
        if (userFound) {
            alert(`✅ Welcome, ${userFound.name}`);
            localStorage.setItem("currentUserEmail", email);
            window.location.href = "home_page.html"; // User redirect
            return;
        }

        alert("❌ Invalid email or password!");
    }