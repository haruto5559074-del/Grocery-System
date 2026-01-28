   // Check if user is logged in
        const currentUserEmail = localStorage.getItem('currentUserEmail');
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === currentUserEmail);

        if(!user){
            window.location.href = "auth.html";
        }

        function logout(){
            localStorage.removeItem('currentUserEmail');
            window.location.href = "User_admin.html";
            alert("Account has been logged out.!");
        }

        function submitForm(event){
            event.preventDefault();
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const message = document.getElementById('contactMessage').value;

            if(!name || !email || !message){
                alert("Please fill in all fields!");
                return;
            }

            alert(`Thank you ${name}! Your message has been sent.`);
            document.querySelector('.contact-form').reset();
        }