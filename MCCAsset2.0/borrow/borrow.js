// Set minimum date for borrow date to today
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('borrow-date').setAttribute('min', today);
    
    // Set minimum date for return date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowFormatted = tomorrow.toISOString().split('T')[0];
    document.getElementById('return-date').setAttribute('min', tomorrowFormatted);
    
    // Form validation
    document.querySelector('.btn-submit').addEventListener('click', validateForm);
    
    // Search functionality
    document.querySelector('.search-bar button').addEventListener('click', performSearch);
});

function validateForm() {
    const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
    let valid = true;
    
    requiredFields.forEach(field => {
        if (!field.value) {
            field.style.borderColor = 'red';
            valid = false;
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    if (valid) {
        alert('Borrowing application submitted successfully!');
        // In a real application, you would submit the form data to a server here
    } else {
        alert('Please fill in all required fields.');
    }
}

function performSearch() {
    const searchTerm = document.querySelector('.search-bar input').value;
    if (searchTerm) {
        alert(`Searching for: ${searchTerm}`);
        // In a real application, you would perform a search and display results
    } else {
        alert('Please enter a search term.');
    }
}

// Additional functionality for date validation
document.getElementById('return-date').addEventListener('change', function() {
    const borrowDate = new Date(document.getElementById('borrow-date').value);
    const returnDate = new Date(this.value);
    
    if (returnDate <= borrowDate) {
        alert('Return date must be after the borrow date.');
        this.value = '';
    }
});

// Cancel button functionality
document.querySelector('.btn-cancel').addEventListener('click', function() {
    if (confirm('Are you sure you want to cancel? All entered data will be lost.')) {
        // Clear all form fields
        const formFields = document.querySelectorAll('input, select, textarea');
        formFields.forEach(field => {
            field.value = '';
            field.style.borderColor = '#ddd';
        });
        
        // Reset dates to minimum values
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('borrow-date').setAttribute('min', today);
        
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowFormatted = tomorrow.toISOString().split('T')[0];
        document.getElementById('return-date').setAttribute('min', tomorrowFormatted);
    }
});