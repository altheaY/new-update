// Simple search functionality
document.querySelector('.search-bar input').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('.assets-table tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});

// Filter functionality
const departmentFilter = document.querySelectorAll('.filter-dropdown select')[0];
const statusFilter = document.querySelectorAll('.filter-dropdown select')[1];

departmentFilter.addEventListener('change', filterTable);
statusFilter.addEventListener('change', filterTable);

function filterTable() {
    const departmentValue = departmentFilter.value;
    const statusValue = statusFilter.value;
    const rows = document.querySelectorAll('.assets-table tbody tr');
    
    rows.forEach(row => {
        const department = row.cells[2].textContent.toLowerCase().replace(/\s+/g, '-');
        const status = row.cells[3].textContent.toLowerCase().replace(/\s+/g, '-');
        
        const departmentMatch = !departmentValue || department.includes(departmentValue);
        const statusMatch = !statusValue || status.includes(statusValue);
        
        if (departmentMatch && statusMatch) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}