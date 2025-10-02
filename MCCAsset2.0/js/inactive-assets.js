// Inactive Assets functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeInactiveAssets();
    addEventListeners();
});

function initializeInactiveAssets() {
    // Add visual indicators for different reasons
    addReasonIndicators();
    
    // Sort by deactivation date (newest first)
    sortByDeactivationDate();
}

function addReasonIndicators() {
    const rows = document.querySelectorAll('.assets-table tbody tr');
    rows.forEach(row => {
        const reason = row.cells[3].textContent.toLowerCase();
        let color = '#666';
        
        if (reason.includes('end of life') || reason.includes('beyond repair')) {
            color = '#d32f2f';
        } else if (reason.includes('performance') || reason.includes('hardware failure')) {
            color = '#ac8329';
        } else if (reason.includes('replaced')) {
            color = '#1976d2';
        }
        
        row.cells[3].style.color = color;
        row.cells[3].style.fontWeight = '600';
    });
}

function sortByDeactivationDate() {
    const tbody = document.querySelector('.assets-table tbody');
    const rows = Array.from(tbody.children);
    
    rows.sort((a, b) => {
        const dateA = new Date(a.cells[4].textContent);
        const dateB = new Date(b.cells[4].textContent);
        return dateB - dateA; // Newest first
    });
    
    rows.forEach(row => tbody.appendChild(row));
}

function addEventListeners() {
    // Reactivate buttons
    const reactivateButtons = document.querySelectorAll('.btn-success');
    reactivateButtons.forEach(btn => {
        if (btn.textContent.includes('Reactivate')) {
            btn.addEventListener('click', function() {
                reactivateAsset(this);
            });
        }
    });
    
    // Dispose buttons
    const disposeButtons = document.querySelectorAll('.btn-danger');
    disposeButtons.forEach(btn => {
        if (btn.textContent.includes('Dispose')) {
            btn.addEventListener('click', function() {
                disposeAsset(this);
            });
        }
    });
    
    // View Details buttons
    const detailButtons = document.querySelectorAll('.btn-info');
    detailButtons.forEach(btn => {
        if (btn.textContent.includes('View Details')) {
            btn.addEventListener('click', function() {
                viewAssetDetails(this);
            });
        }
    });
}

function reactivateAsset(button) {
    const row = button.closest('tr');
    const serialNumber = row.cells[0].textContent;
    const assetName = row.cells[1].textContent;
    const reason = row.cells[3].textContent;
    
    // Check if asset can be reactivated
    if (reason.toLowerCase().includes('beyond repair') || reason.toLowerCase().includes('end of life')) {
        showNotification(`Cannot reactivate ${assetName} - ${reason}`, 'error');
        return;
    }
    
    const confirmation = confirm(`Reactivate ${assetName} (${serialNumber})?\n\nThis will move the asset back to active status.`);
    
    if (confirmation) {
        // Simulate API call
        setTimeout(() => {
            // Add reactivation animation
            row.style.backgroundColor = '#e8f5e8';
            row.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                row.style.opacity = '0';
                setTimeout(() => {
                    row.remove();
                    showNotification(`${assetName} has been reactivated successfully!`, 'success');
                }, 300);
            }, 1000);
        }, 500);
    }
}

function disposeAsset(button) {
    const row = button.closest('tr');
    const serialNumber = row.cells[0].textContent;
    const assetName = row.cells[1].textContent;
    
    const confirmation = confirm(`⚠️ PERMANENT ACTION ⚠️\n\nDispose of ${assetName} (${serialNumber})?\n\nThis action cannot be undone. The asset will be permanently removed from the system.`);
    
    if (confirmation) {
        const finalConfirmation = confirm(`Are you absolutely sure you want to dispose of ${assetName}?\n\nType "DISPOSE" in the next prompt to confirm.`);
        
        if (finalConfirmation) {
            const typeConfirm = prompt('Type "DISPOSE" to confirm permanent disposal:');
            
            if (typeConfirm === 'DISPOSE') {
                // Simulate API call
                setTimeout(() => {
                    row.style.backgroundColor = '#ffcdd2';
                    row.style.transition = 'all 0.5s ease';
                    
                    setTimeout(() => {
                        row.style.opacity = '0';
                        setTimeout(() => {
                            row.remove();
                            showNotification(`${assetName} has been disposed of permanently`, 'success');
                        }, 300);
                    }, 1000);
                }, 500);
            } else {
                showNotification('Disposal cancelled - incorrect confirmation', 'error');
            }
        }
    }
}

function viewAssetDetails(button) {
    const row = button.closest('tr');
    const serialNumber = row.cells[0].textContent;
    const assetName = row.cells[1].textContent;
    const department = row.cells[2].textContent;
    const reason = row.cells[3].textContent;
    const dateDeactivated = row.cells[4].textContent;
    
    // Create modal for asset details
    const modal = document.createElement('div');
    modal.className = 'asset-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Asset Details</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Serial Number:</strong>
                        <span>${serialNumber}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Asset Name:</strong>
                        <span>${assetName}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Department:</strong>
                        <span>${department}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Reason for Deactivation:</strong>
                        <span>${reason}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Date Deactivated:</strong>
                        <span>${dateDeactivated}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Last Known Location:</strong>
                        <span>${department}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Estimated Value:</strong>
                        <span>₱${Math.floor(Math.random() * 50000 + 10000).toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => modal.remove());
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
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
        border-radius: 5px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    if (type === 'success') {
        notification.style.backgroundColor = '#2e7d32';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#d32f2f';
    } else {
        notification.style.backgroundColor = '#1976d2';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS for modal and animations
const style = document.createElement('style');
style.textContent = `
    .asset-modal {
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
        border-radius: 10px;
        width: 90%;
        max-width: 500px;
        animation: slideUp 0.3s ease;
    }
    
    .modal-header {
        padding: 20px;
        border-bottom: 1px solid #eee;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .modal-header h3 {
        color: #1a6c25;
        margin: 0;
    }
    
    .close-modal {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #666;
    }
    
    .modal-body {
        padding: 20px;
    }
    
    .detail-grid {
        display: grid;
        gap: 15px;
    }
    
    .detail-item {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        padding: 10px;
        background: #f8f9fa;
        border-radius: 5px;
    }
    
    .detail-item strong {
        color: #1a6c25;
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
