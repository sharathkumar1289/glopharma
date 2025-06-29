
        const apiBase = 'http://localhost:5201/api/Vendor';

        document.addEventListener('DOMContentLoaded', loadVendors);

        async function loadVendors() {
            const res = await fetch(apiBase);
        const data = await res.json();
        const body = document.getElementById('vendorTableBody');
            body.innerHTML = data.map(v => `
        <tr>
            <td>${v.vendorName}</td><td><a href="${v.webSiteAddress}" target="_blank">${v.webSiteAddress}</a></td>
            <td>${v.companyRegistrationNumber}</td><td>${v.vaTregistrationNumber}</td>
            <td>${v.currency}</td><td>${v.bankName}</td>
            <td>${v.qAcertificate ? 'YES' : 'NO'}</td><td>${v.ehSpolicy ? 'YES' : 'NO'}</td>
            <td>${v.ehsQsubcontractor ? 'YES' : 'NO'}</td><td>${v.ehsqContactPerson}</td><td>${v.country}</td>
            <td>
                <button class="btn btn-sm btn-outline-success me-1" onclick="editVendor(${v.vendorID})"><i class="fas fa-pen"></i></button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteVendor(${v.vendorID})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`).join('');
        }

        function clearForm() {
            document.getElementById('vendorForm').reset();
        document.getElementById('vendorID').value = 0;
        }

        function showAddVendorModal() {
            clearForm();
        document.getElementById('modalTitle').innerText = 'Add Vendor';
        document.getElementById('saveBtn').style.display = 'inline-block';
        new bootstrap.Modal(document.getElementById('vendorModal')).show();
        }

        async function editVendor(id) {
            const res = await fetch(`${apiBase}/${id}`);
        const v = await res.json();
        for (let key in v) {
                const input = document.getElementById(key);
        if (input) {
                    if (input.type === 'checkbox') input.checked = v[key];
        else input.value = v[key];
                }
            }
        document.getElementById('modalTitle').innerText = 'Edit Vendor';
        document.getElementById('saveBtn').style.display = 'inline-block';
        new bootstrap.Modal(document.getElementById('vendorModal')).show();
        }

        function getVendorPayload() {
            return {
            vendorID: parseInt(document.getElementById('vendorID').value) || 0,
        vendorName: document.getElementById('vendorName').value || '',
        companyRegistrationNumber: document.getElementById('companyRegistrationNumber').value || '',
        vaTregistrationNumber: document.getElementById('vaTregistrationNumber').value || '',
        currency: document.getElementById('currency').value || '',
        webSiteAddress: document.getElementById('webSiteAddress').value || '',
        bankName: document.getElementById('bankName').value || '',
        qAcertificate: document.getElementById('qAcertificate').checked,
        ehSpolicy: document.getElementById('ehSpolicy').checked,
        ehsQsubcontractor: document.getElementById('ehsQsubcontractor').checked,
        ehsqContactPerson: document.getElementById('ehsqContactPerson').value || '',
        country: document.getElementById('country').value || '',
        isActive: true,
        createdDate: new Date().toISOString()
            };
        }

        async function submitVendor() {
            const vendor = getVendorPayload();
            const isEdit = vendor.vendorID > 0;
        const url = isEdit ? `${apiBase}/${vendor.vendorID}` : apiBase;
        const method = isEdit ? 'PUT' : 'POST';

        try {
                const res = await fetch(url, {
            method: method,
        headers: {'Content-Type': 'application/json' },
        body: JSON.stringify(vendor)
                });

        if (!res.ok) {
                    const errorText = await res.text();
        throw new Error(`Failed: ${res.status} - ${errorText}`);
                }

        bootstrap.Modal.getInstance(document.getElementById('vendorModal')).hide();
        loadVendors();
            } catch (e) {
            alert(`Error: ${e.message}`);
            }
        }

        function deleteVendor(id) {
            if (!confirm('Delete this vendor?')) return;
        fetch(`${apiBase}/${id}`, {method: 'DELETE' })
                .then(res => res.ok ? loadVendors() : alert('Delete failed'));
}
        

