// Image Preview Function
function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const previewBox = document.getElementById('previewBox');
            const previewImg = document.getElementById('previewImg');
            const uploadLabel = document.getElementById('uploadLabel');
            
            previewImg.src = e.target.result;
            previewBox.style.display = 'block'; // Photo dikhao
            uploadLabel.style.display = 'none'; // Upload box chhupao
        }
        reader.readAsDataURL(file);
    }
}

// Data Save Function
function saveFruit() {
    const name = document.getElementById('fruitName').value.trim();
    const price = document.getElementById('fruitPrice').value.trim();
    const previewImg = document.getElementById('previewImg');

    // Validation
    if (!name || !price || !previewImg.src || previewImg.src === "") {
        alert("Pehle saari details bharein aur photo select karein!");
        return;
    }

    // LocalStorage se purana data lena
    let fruitsList = JSON.parse(localStorage.getItem('myFruits')) || [];

    // Naya fruit object taiyar karna
    const newFruit = {
        id: Date.now(), 
        name: name,
        price: price,
        image: previewImg.src // Base64 image string
    };

    // List mein save karna
    fruitsList.push(newFruit);
    localStorage.setItem('myFruits', JSON.stringify(fruitsList));

    alert("✅ Fruit successfully save ho gaya!");
    
    // Form reset karna
    document.getElementById('fruitName').value = '';
    document.getElementById('fruitPrice').value = '';
    document.getElementById('previewBox').style.display = 'none';
    document.getElementById('uploadLabel').style.display = 'block';
    document.getElementById('fruitImage').value = ''; // File input clear
}