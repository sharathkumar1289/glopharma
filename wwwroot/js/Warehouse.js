const apiBase = 'http://localhost:5201/api/Warehouse';

document.addEventListener('DOMContentLoaded', loadWarehouseData);

async function loadWarehouseData() {
    debugger;
    try {
        const res = await fetch(apiBase);

        if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
        }

        const text = await res.text();

        if (!text) {
            throw new Error('Empty response from the server.');
        }

        const data = JSON.parse(text);

        if (!Array.isArray(data)) {
            throw new Error('Invalid JSON format: expected an array.');
            showErrorModal('Invalid JSON format: expected an array.');;
        }

        const body = document.getElementById('WarehouseTableBody');

        body.innerHTML = data.map(w => `
            <tr>
                <td>${w.orderID}</td>
                <td>${w.productName}</td>
                <td>${w.quantity}</td>
                <td>${w.orderDate}</td>
                <td>
                    <button class="btn btn-sm btn-outline-success me-1" onclick="editWarehouse('${w.orderID}')"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteWarehouse('${w.orderID}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`).join('');

    } catch (error) {
        console.error('Failed to load warehouse data:', error);
       // alert('Error loading warehouse data. See console for details.');
        showErrorModal('Error loading warehouse data. See console for details.');
    }
}



function showErrorModal(message) {
    document.getElementById('errorModalBody').textContent = message;
    const errorModal = new bootstrap.Modal(document.getElementById('errorModal'));
    errorModal.show();
}