 // Records Load Karne ka Function
        function loadRecords() {
            const tbody = document.getElementById('recordsTableBody');
            const noData = document.getElementById('noData');
            
            // LocalStorage se tamam orders nikalna
            // Note: Humne pichle page par "allOrders" array banaya hoga
            const orders = JSON.parse(localStorage.getItem("allOrders")) || [];

            if (orders.length === 0) {
                tbody.innerHTML = "";
                noData.style.display = "block";
                return;
            }

            noData.style.display = "none";
            tbody.innerHTML = orders.map((order, index) => `
                <tr>
                    <td><strong>${order.name}</strong></td>
                    <td>${order.phone}</td>
                    <td>${order.address}</td>
                    <td style="color: #10b981; font-weight: bold;">Rs. ${order.total}</td>
                    <td>
                        <button class="btn-action btn-delete" onclick="deleteOrder(${index})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        // Order Delete Karne ka Function
        function deleteOrder(index) {
            if(confirm("Are you sure you want to delete this record?")) {
                let orders = JSON.parse(localStorage.getItem("allOrders")) || [];
                orders.splice(index, 1); // Record remove karna
                localStorage.setItem("allOrders", JSON.stringify(orders));
                loadRecords(); // Table refresh karna
            }
        }

        // Page load hotay hi data dikhayen
        window.onload = loadRecords;