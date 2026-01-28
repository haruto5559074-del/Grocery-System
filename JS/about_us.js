  // Check if user is logged in
        const currentUserEmail = localStorage.getItem('currentUserEmail');
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === currentUserEmail);

        if(!user){
            window.location.href = "User_admin.html";
        }

        function logout(){
            localStorage.removeItem('currentUserEmail');
            window.location.href = "User_admin.html";
            alert("Your function has been logged out.!");
        }