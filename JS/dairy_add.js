// Image Preview Function
function previewDairyImage(event) {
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
function saveDairy() {
    const name = document.getElementById('dairyName').value.trim();
    const price = document.getElementById('dairyPrice').value.trim();
    const previewImg = document.getElementById('previewImg');

    // Validation
    if (!name || !price || !previewImg.src || previewImg.src === "") {
        alert("Pehle saari details bharein aur photo select karein!");
        return;
    }

    // LocalStorage se Dairy data lena (myDairy key use ki hai)
    let dairyList = JSON.parse(localStorage.getItem('myDairy')) || [];

    // Naya object taiyar karna
    const newDairy = {
        id: Date.now(), 
        name: name,
        price: price,
        image: previewImg.src 
    };

    // List mein save karna
    dairyList.push(newDairy);
    localStorage.setItem('myDairy', JSON.stringify(dairyList));

    alert("✅ " + name + " successfully save ho gaya!");
    
    // Form reset karna
    document.getElementById('dairyName').value = '';
    document.getElementById('dairyPrice').value = '';
    document.getElementById('previewBox').style.display = 'none';
    document.getElementById('uploadLabel').style.display = 'block';
    document.getElementById('dairyImage').value = ''; 
}