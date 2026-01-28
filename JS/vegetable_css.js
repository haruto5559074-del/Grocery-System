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
function saveFruit() { // Aap iska naam saveVegetable bhi rakh sakte hain
    const name = document.getElementById('fruitName').value.trim();
    const price = document.getElementById('fruitPrice').value.trim();
    const previewImg = document.getElementById('previewImg');

    if (!name || !price || !previewImg.src || previewImg.src === "") {
        alert("Pehle saari details bharein!");
        return;
    }

    // Alag key use karein: 'myVegetables'
    let vegList = JSON.parse(localStorage.getItem('myVegetables')) || [];

    const newVeg = {
        id: Date.now(), 
        name: name,
        price: price,
        image: previewImg.src
    };

    vegList.push(newVeg);
    localStorage.setItem('myVegetables', JSON.stringify(vegList));

    alert("✅ Vegetable successfully save ho gaya!");
    
    // Reset Form
    document.getElementById('fruitName').value = '';
    document.getElementById('fruitPrice').value = '';
    document.getElementById('previewBox').style.display = 'none';
    document.getElementById('uploadLabel').style.display = 'block';
}