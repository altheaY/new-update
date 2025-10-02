function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (username === '' || password === '') {
        alert('Please enter both username and password');
        return;
    }
    
    // For demo purposes, any non-empty credentials will work
    // Redirect to the new admin dashboard
    window.location.href = 'pages/dashboard.html';
}

// Add Enter key functionality for login
document.getElementById('password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        login();
    }
});