// Asset Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeAssetDashboard();
    addEventListeners();
});

function initializeAssetDashboard() {
    // Initialize search and filter functionality
    setupSearchAndFilter();
    
    // Load asset data
    loadAssetData();
}

function setupSearchAndFilter() {
    const searchInput = document.getElementById('searchInput');
    const departmentFilter = document.getElementById('departmentFilter');
    const statusFilter = document.getElementById('statusFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterAssets);
    }
    
    if (departmentFilter) {
        departmentFilter.addEventListener('change', filterAssets);
    }
    
    if (statusFilter) {
        statusFilter.addEventListener('change', filterAssets);
    }
}

function loadAssetData() {
    // Simulate loading asset data
    console.log('Loading asset data...');
}

function addEventListeners() {
    // Search button toggle
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', toggleSearch);
    }
    
    // Clear filters button
    const clearBtn = document.querySelector('.clear-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearFilters);
    }
}

function toggleSearch() {
    const searchSection = document.getElementById('searchSection');
    if (searchSection) {
        if (searchSection.style.display === 'none') {
            searchSection.style.display = 'block';
        } else {
            searchSection.style.display = 'none';
        }
    }
}

function filterAssets() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const departmentFilter = document.getElementById('departmentFilter')?.value.toLowerCase() || '';
    const statusFilter = document.getElementById('statusFilter')?.value.toLowerCase() || '';
    
    const rows = document.querySelectorAll('.asset-table tbody tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 4) {
            const serialNum = cells[0].textContent.toLowerCase();
            const name = cells[1].textContent.toLowerCase();
            const department = cells[2].textContent.toLowerCase();
            const status = cells[3].textContent.toLowerCase();
            
            const matchesSearch = !searchTerm || 
                serialNum.includes(searchTerm) || 
                name.includes(searchTerm) || 
                department.includes(searchTerm);
            
            const matchesDepartment = !departmentFilter || 
                department.includes(departmentFilter.replace('-', ' '));
            
            const matchesStatus = !statusFilter || 
                status.includes(statusFilter);
            
            if (matchesSearch && matchesDepartment && matchesStatus) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
}

function clearFilters() {
    // Clear all filter inputs
    const searchInput = document.getElementById('searchInput');
    const departmentFilter = document.getElementById('departmentFilter');
    const statusFilter = document.getElementById('statusFilter');
    
    if (searchInput) searchInput.value = '';
    if (departmentFilter) departmentFilter.value = '';
    if (statusFilter) statusFilter.value = '';
    
    // Show all rows
    const rows = document.querySelectorAll('.asset-table tbody tr');
    rows.forEach(row => {
        row.style.display = '';
    });
    
    showNotification('Filters cleared', 'info');
}

function viewHistory(assetId) {
    // Create history modal
    const modal = document.createElement('div');
    modal.className = 'history-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Transaction History - ${assetId}</h3>
                <button class="close-modal" onclick="this.closest('.history-modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="history-timeline">
                    <div class="history-item">
                        <div class="history-date">March 16, 2024</div>
                        <div class="history-action">Asset Created</div>
                        <div class="history-details">Initial registration in system</div>
                    </div>
                    <div class="history-item">
                        <div class="history-date">March 15, 2024</div>
                        <div class="history-action">Status Changed</div>
                        <div class="history-details">Changed from Pending to Active</div>
                    </div>
                    <div class="history-item">
                        <div class="history-date">March 10, 2024</div>
                        <div class="history-action">Borrowed</div>
                        <div class="history-details">Borrowed by John Doe for 3 days</div>
                    </div>
                    <div class="history-item">
                        <div class="history-date">March 13, 2024</div>
                        <div class="history-action">Returned</div>
                        <div class="history-details">Returned in good condition</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function viewAsset(assetId) {
    // Create asset details modal
    const modal = document.createElement('div');
    modal.className = 'asset-modal';
    modal.innerHTML = `
        <div class="modal-content large">
            <div class="modal-header">
                <h3>Asset Details - ${assetId}</h3>
                <button class="close-modal" onclick="this.closest('.asset-modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="asset-details-grid">
                    <div class="detail-section">
                        <h4>Basic Information</h4>
                        <div class="detail-item">
                            <label>Serial Number:</label>
                            <span>${assetId}</span>
                        </div>
                        <div class="detail-item">
                            <label>Asset Name:</label>
                            <span>Dell Optiplex 3070 Desktop</span>
                        </div>
                        <div class="detail-item">
                            <label>Category:</label>
                            <span>Computer Equipment</span>
                        </div>
                        <div class="detail-item">
                            <label>Brand:</label>
                            <span>Dell</span>
                        </div>
                        <div class="detail-item">
                            <label>Model:</label>
                            <span>Optiplex 3070</span>
                        </div>
                    </div>
                    
                    <div class="detail-section">
                        <h4>Location & Status</h4>
                        <div class="detail-item">
                            <label>Department:</label>
                            <span>School of Technology</span>
                        </div>
                        <div class="detail-item">
                            <label>Room/Location:</label>
                            <span>Room 201</span>
                        </div>
                        <div class="detail-item">
                            <label>Current Status:</label>
                            <span class="status-badge active">Active</span>
                        </div>
                        <div class="detail-item">
                            <label>Condition:</label>
                            <span>Good</span>
                        </div>
                    </div>
                    
                    <div class="detail-section">
                        <h4>Financial Information</h4>
                        <div class="detail-item">
                            <label>Purchase Date:</label>
                            <span>January 15, 2024</span>
                        </div>
                        <div class="detail-item">
                            <label>Purchase Price:</label>
                            <span>₱45,000.00</span>
                        </div>
                        <div class="detail-item">
                            <label>Current Value:</label>
                            <span>₱38,000.00</span>
                        </div>
                        <div class="detail-item">
                            <label>Warranty Expiry:</label>
                            <span>January 15, 2027</span>
                        </div>
                    </div>
                </div>
                
                <div class="asset-actions">
                    <button class="btn btn-primary" onclick="editAsset('${assetId}')">Edit Asset</button>
                    <button class="btn btn-warning" onclick="borrowAsset('${assetId}')">Borrow</button>
                    <button class="btn btn-info" onclick="maintenanceAsset('${assetId}')">Maintenance</button>
                    <button class="btn btn-danger" onclick="deactivateAsset('${assetId}')">Deactivate</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function addAsset() {
    // Create add asset modal
    const modal = document.createElement('div');
    modal.className = 'add-asset-modal';
    modal.innerHTML = `
        <div class="modal-content large">
            <div class="modal-header">
                <h3>Add New Asset</h3>
                <button class="close-modal" onclick="this.closest('.add-asset-modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <form class="add-asset-form">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Asset Name *</label>
                            <input type="text" id="assetName" required>
                        </div>
                        <div class="form-group">
                            <label>Category *</label>
                            <select id="assetCategory" required>
                                <option value="">Select Category</option>
                                <option value="computer">Computer Equipment</option>
                                <option value="audio-visual">Audio Visual</option>
                                <option value="furniture">Furniture</option>
                                <option value="laboratory">Laboratory Equipment</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Brand</label>
                            <input type="text" id="assetBrand">
                        </div>
                        <div class="form-group">
                            <label>Model</label>
                            <input type="text" id="assetModel">
                        </div>
                        <div class="form-group">
                            <label>Department *</label>
                            <select id="assetDepartment" required>
                                <option value="">Select Department</option>
                                <option value="technology">School of Technology</option>
                                <option value="education">School of Education</option>
                                <option value="business">School of Business</option>
                                <option value="computer-lab-25">Computer Lab room 25</option>
                                <option value="computer-lab-22">Computer Lab room 22</option>
                                <option value="speech-lab">Speech Lab</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Location/Room</label>
                            <input type="text" id="assetLocation">
                        </div>
                        <div class="form-group">
                            <label>Purchase Date</label>
                            <input type="date" id="purchaseDate">
                        </div>
                        <div class="form-group">
                            <label>Purchase Price</label>
                            <input type="number" id="purchasePrice" step="0.01">
                        </div>
                        <div class="form-group full-width">
                            <label>Description</label>
                            <textarea id="assetDescription" rows="3"></textarea>
                        </div>
                    </div>
                    
                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="this.closest('.add-asset-modal').remove()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add Asset</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle form submission
    const form = modal.querySelector('.add-asset-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate required fields
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#f44336';
                isValid = false;
            } else {
                field.style.borderColor = '#ddd';
            }
        });
        
        if (isValid) {
            // Simulate adding asset
            setTimeout(() => {
                modal.remove();
                showNotification('Asset added successfully!', 'success');
                
                // Add new row to table (simulation)
                addAssetToTable({
                    serialNum: 'ASSET-2024-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0'),
                    name: document.getElementById('assetName').value,
                    department: document.getElementById('assetDepartment').options[document.getElementById('assetDepartment').selectedIndex].text,
                    status: 'Active'
                });
            }, 1000);
        } else {
            showNotification('Please fill in all required fields', 'error');
        }
    });
}

function addAssetToTable(asset) {
    const tbody = document.querySelector('.asset-table tbody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td>${asset.serialNum}</td>
        <td>${asset.name}</td>
        <td>${asset.department}</td>
        <td><span class="status-badge active">${asset.status}</span></td>
        <td><button class="history-btn" onclick="viewHistory('${asset.serialNum}')">View History</button></td>
        <td>
            <button class="action-btn view" onclick="viewAsset('${asset.serialNum}')">View</button>
            <button class="action-btn add" onclick="addAsset()">Add</button>
        </td>
    `;
    tbody.appendChild(newRow);
}

function editAsset(assetId) {
    showNotification(`Edit functionality for ${assetId} - Coming soon!`, 'info');
}

function borrowAsset(assetId) {
    window.location.href = 'borrow-application.html';
}

function maintenanceAsset(assetId) {
    window.location.href = 'maintenance.html';
}

function deactivateAsset(assetId) {
    if (confirm(`Are you sure you want to deactivate ${assetId}?`)) {
        showNotification(`${assetId} has been deactivated`, 'success');
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    if (type === 'success') {
        notification.style.backgroundColor = '#4caf50';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#f44336';
    } else {
        notification.style.backgroundColor = '#2196f3';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS for modals and forms
const style = document.createElement('style');
style.textContent = `
    .history-modal, .asset-modal, .add-asset-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease;
    }
    
    .modal-content {
        background: white;
        border-radius: 12px;
        width: 90%;
        max-width: 600px;
        max-height: 90vh;
        overflow-y: auto;
        animation: slideUp 0.3s ease;
    }
    
    .modal-content.large {
        max-width: 800px;
    }
    
    .modal-header {
        padding: 20px;
        border-bottom: 1px solid #eee;
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #f8f9fa;
        border-radius: 12px 12px 0 0;
    }
    
    .modal-header h3 {
        color: #2E7D32;
        margin: 0;
    }
    
    .close-modal {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #666;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .modal-body {
        padding: 20px;
    }
    
    .history-timeline {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
    
    .history-item {
        padding: 15px;
        border-left: 4px solid #4caf50;
        background: #f8f9fa;
        border-radius: 8px;
    }
    
    .history-date {
        font-weight: 600;
        color: #2E7D32;
        margin-bottom: 5px;
    }
    
    .history-action {
        font-weight: 600;
        margin-bottom: 5px;
    }
    
    .history-details {
        color: #666;
        font-size: 14px;
    }
    
    .asset-details-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-bottom: 20px;
    }
    
    .detail-section h4 {
        color: #2E7D32;
        margin-bottom: 15px;
        padding-bottom: 8px;
        border-bottom: 2px solid #e0e0e0;
    }
    
    .detail-item {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid #f0f0f0;
    }
    
    .detail-item label {
        font-weight: 600;
        color: #333;
    }
    
    .asset-actions {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        justify-content: center;
        padding-top: 20px;
        border-top: 1px solid #eee;
    }
    
    .form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-bottom: 20px;
    }
    
    .form-group {
        display: flex;
        flex-direction: column;
    }
    
    .form-group.full-width {
        grid-column: 1 / -1;
    }
    
    .form-group label {
        margin-bottom: 5px;
        font-weight: 600;
        color: #333;
    }
    
    .form-group input, .form-group select, .form-group textarea {
        padding: 10px;
        border: 2px solid #ddd;
        border-radius: 6px;
        font-size: 14px;
        transition: border-color 0.3s ease;
    }
    
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
        outline: none;
        border-color: #4caf50;
    }
    
    .form-actions {
        display: flex;
        gap: 10px;
        justify-content: flex-end;
        padding-top: 20px;
        border-top: 1px solid #eee;
    }
    
    .btn {
        padding: 10px 20px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    
    .btn-primary {
        background: #4caf50;
        color: white;
    }
    
    .btn-secondary {
        background: #6c757d;
        color: white;
    }
    
    .btn-warning {
        background: #ff9800;
        color: white;
    }
    
    .btn-info {
        background: #2196f3;
        color: white;
    }
    
    .btn-danger {
        background: #f44336;
        color: white;
    }
    
    .btn:hover {
        opacity: 0.9;
        transform: translateY(-2px);
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideUp {
        from { transform: translateY(50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
`;
document.head.appendChild(style);
