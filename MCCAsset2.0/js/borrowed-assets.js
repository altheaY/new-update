// Borrowed Assets functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeBorrowedAssets();
    addEventListeners();

    // Set today's date default for return modal date picker if present
    const returnDateEl = document.getElementById('returnDate');
    if (returnDateEl) returnDateEl.valueAsDate = new Date();

    // Wire up search and filters if present
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    const filters = document.querySelectorAll('.filter-dropdown select');
    if (filters.length >= 2) {
        filters[0].addEventListener('change', filterTable);
        filters[1].addEventListener('change', filterTable);
    }
});

function initializeBorrowedAssets() {
    // Check for overdue assets and highlight them
    checkOverdueAssets();
    
    // Update status badges
    updateStatusBadges();
}

// Search handler
function handleSearch(e) {
    const term = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('.assets-table tbody tr');
    rows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(term) ? '' : 'none';
    });
}

// Filter handler
function filterTable() {
    const filters = document.querySelectorAll('.filter-dropdown select');
    const statusValue = (filters[0]?.value || '').toLowerCase();
    const departmentValue = (filters[1]?.value || '').toLowerCase();
    const rows = document.querySelectorAll('.assets-table tbody tr');

    rows.forEach(row => {
        const status = row.cells[5]?.textContent.toLowerCase() || '';
        const department = row.cells[2]?.textContent.toLowerCase() || '';
        const statusMatch = !statusValue || status.includes(statusValue);
        const departmentMatch = !departmentValue || department.includes(departmentValue);
        row.style.display = statusMatch && departmentMatch ? '' : 'none';
    });
}

// Return modal logic
function openReturnModal(serial, name) {
    const serialEl = document.getElementById('assetSerial');
    const nameEl = document.getElementById('assetName');
    const modal = document.getElementById('returnModal');
    if (!serialEl || !nameEl || !modal) return;
    serialEl.value = serial;
    nameEl.value = name;
    modal.style.display = 'flex';
}

function closeReturnModal() {
    const modal = document.getElementById('returnModal');
    if (modal) modal.style.display = 'none';
}

function processReturn() {
    const serial = document.getElementById('assetSerial')?.value;
    const returnDate = document.getElementById('returnDate')?.value;
    const condition = document.getElementById('condition')?.value;

    if (!condition) {
        alert('Please select the asset condition');
        return;
    }

    // Update UI to mark returned
    const rows = document.querySelectorAll('.assets-table tbody tr');
    rows.forEach(row => {
        if (row.cells[0]?.textContent === serial) {
            row.cells[5].innerHTML = '<span class="status-badge status-returned">Returned</span>';
            const actionCell = row.cells[6];
            actionCell.innerHTML = '<button class="btn btn-view">View</button><button class="btn btn-return" disabled>Returned</button>';
        }
    });

    showNotification(`Asset ${serial} has been returned on ${returnDate}.`, 'success');
    closeReturnModal();
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('returnModal');
    if (modal && event.target === modal) {
        closeReturnModal();
    }
});

function checkOverdueAssets() {
    const overdueRows = document.querySelectorAll('.status-overdue');
    overdueRows.forEach(row => {
        const parentRow = row.closest('tr');
        if (parentRow) {
            parentRow.style.backgroundColor = '#ffebee';
        }
    });
}

function updateStatusBadges() {
    const statusBadges = document.querySelectorAll('.status-badge');
    statusBadges.forEach(badge => {
        if (badge.textContent === 'Overdue') {
            badge.style.animation = 'pulse 2s infinite';
        }
    });
}

function addEventListeners() {
    // Mark Returned buttons
    const returnButtons = document.querySelectorAll('.btn-success');
    returnButtons.forEach(btn => {
        if (btn.textContent.includes('Mark Returned')) {
            btn.addEventListener('click', function() {
                markAsReturned(this);
            });
        }
    });
    
    // Extend buttons
    const extendButtons = document.querySelectorAll('.btn-warning');
    extendButtons.forEach(btn => {
        if (btn.textContent.includes('Extend')) {
            btn.addEventListener('click', function() {
                extendBorrowPeriod(this);
            });
        }
    });
    
    // Send Reminder buttons
    const reminderButtons = document.querySelectorAll('.btn-danger');
    reminderButtons.forEach(btn => {
        if (btn.textContent.includes('Send Reminder')) {
            btn.addEventListener('click', function() {
                sendReminder(this);
            });
        }
    });
}

function markAsReturned(button) {
    const row = button.closest('tr');
    const assetName = row.cells[0].textContent;
    
    if (confirm(`Mark ${assetName} as returned?`)) {
        // Simulate API call
        setTimeout(() => {
            row.style.opacity = '0.5';
            button.textContent = 'Returned';
            button.disabled = true;
            button.className = 'btn btn-secondary';
            
            showNotification(`${assetName} marked as returned successfully!`, 'success');
        }, 500);
    }
}

function extendBorrowPeriod(button) {
    const row = button.closest('tr');
    const assetName = row.cells[0].textContent;
    const currentDueDate = row.cells[4].textContent;
    
    const newDate = prompt(`Extend due date for ${assetName}\nCurrent due date: ${currentDueDate}\nEnter new due date (MM/DD/YYYY):`);
    
    if (newDate && isValidDate(newDate)) {
        // Simulate API call
        setTimeout(() => {
            row.cells[4].textContent = newDate;
            const statusBadge = row.querySelector('.status-badge');
            statusBadge.textContent = 'Extended';
            statusBadge.className = 'status-badge status-borrowed';
            
            showNotification(`Due date extended for ${assetName}`, 'success');
        }, 500);
    }
}

function sendReminder(button) {
    const row = button.closest('tr');
    const assetName = row.cells[0].textContent;
    const borrower = row.cells[1].textContent;
    
    if (confirm(`Send overdue reminder to ${borrower} for ${assetName}?`)) {
        // Simulate API call
        setTimeout(() => {
            button.textContent = 'Reminder Sent';
            button.disabled = true;
            button.className = 'btn btn-secondary';
            
            showNotification(`Reminder sent to ${borrower}`, 'success');
        }, 500);
    }
}

function isValidDate(dateString) {
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
    return regex.test(dateString);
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

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { opacity: 1; }
        50% { opacity: 0.5; }
        100% { opacity: 1; }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
`;
document.head.appendChild(style);
