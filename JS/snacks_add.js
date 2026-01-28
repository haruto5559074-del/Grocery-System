// Image Preview Function
function previewSnackImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const previewBox = document.getElementById('previewBox');
            const previewImg = document.getElementById('previewImg');
            const uploadLabel = document.getElementById('uploadLabel');
            
            previewImg.src = e.target.result;
            previewBox.style.display = 'block'; 
            uploadLabel.style.display = 'none'; 
        }
        reader.readAsDataURL(file);
    }
}

// Data Save Function
function saveSnack() {
    const name = document.getElementById('snackName').value.trim();
    const price = document.getElementById('snackPrice').value.trim();
    const previewImg = document.getElementById('previewImg');

    if (!name || !price || !previewImg.src || previewImg.src === "") {
        alert("Pehle saari details bharein aur photo select karein!");
        return;
    }

    // Key badal kar 'mySnacks' kar di hai
    let snacksList = JSON.parse(localStorage.getItem('mySnacks')) || [];

    const newSnack = {
        id: Date.now(), 
        name: name,
        price: price,
        image: previewImg.src 
    };

    snacksList.push(newSnack);
    localStorage.setItem('mySnacks', JSON.stringify(snacksList));

    alert("✅ " + name + " successfully save ho gaya!");
    
    // Form reset
    document.getElementById('snackName').value = '';
    document.getElementById('snackPrice').value = '';
    document.getElementById('previewBox').style.display = 'none';
    document.getElementById('uploadLabel').style.display = 'block';
    document.getElementById('snackImage').value = ''; 
}