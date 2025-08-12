// Client-side JavaScript for Globomantics application
// Contains deliberate vulnerabilities for GHAS demonstration

// VULNERABILITY: Eval usage (intentional for GHAS demo)
function executeCode(code) {
    return eval(code); // Security vulnerability - code injection
}

// VULNERABILITY: DOM XSS (intentional for GHAS demo)
function displayUserInput() {
    const urlParams = new URLSearchParams(window.location.search);
    const userInput = urlParams.get('input');
    if (userInput) {
        // Directly inserting user input into DOM - XSS vulnerability
        document.getElementById('output').innerHTML = userInput;
    }
}

// VULNERABILITY: Insecure random number generation (intentional for GHAS demo)
function generateSessionId() {
    // Math.random() is not cryptographically secure
    return Math.random().toString(36).substring(7);
}

// VULNERABILITY: Client-side password validation only (intentional for GHAS demo)
function validatePassword(password) {
    // Weak password requirements
    if (password.length < 4) {
        return false;
    }
    return true;
}

// VULNERABILITY: Sensitive data in localStorage (intentional for GHAS demo)
function storeUserData(userData) {
    // Storing sensitive data in localStorage - security vulnerability
    localStorage.setItem('userToken', userData.token);
    localStorage.setItem('userPassword', userData.password);
    localStorage.setItem('apiKey', userData.apiKey);
}

// VULNERABILITY: Open redirect (intentional for GHAS demo)
function redirect() {
    const urlParams = new URLSearchParams(window.location.search);
    const redirectUrl = urlParams.get('url');
    if (redirectUrl) {
        // No validation of redirect URL - open redirect vulnerability
        window.location.href = redirectUrl;
    }
}

// VULNERABILITY: Prototype pollution (intentional for GHAS demo)
function mergeObjects(target, source) {
    for (let key in source) {
        if (typeof source[key] === 'object') {
            target[key] = mergeObjects(target[key] || {}, source[key]);
        } else {
            target[key] = source[key]; // Can pollute prototype
        }
    }
    return target;
}

// VULNERABILITY: Insecure AJAX request (intentional for GHAS demo)
function fetchUserData(userId) {
    // Constructing URL with user input - potential for injection
    fetch('/api/users/' + userId, {
        credentials: 'include', // Sends cookies with request
        headers: {
            'X-Requested-With': 'XMLHttpRequest'
        }
    })
    .then(response => response.json())
    .then(data => {
        // VULNERABILITY: Logging sensitive data (intentional for GHAS demo)
        console.log('User data:', data);
        console.log('API Key:', data.apiKey);
        console.log('Password Hash:', data.password);
    });
}

// VULNERABILITY: PostMessage without origin check (intentional for GHAS demo)
window.addEventListener('message', function(event) {
    // No origin validation - security vulnerability
    if (event.data.action === 'execute') {
        executeCode(event.data.code);
    }
});

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    displayUserInput();
    redirect();
    
    // VULNERABILITY: Exposing internal functions globally (intentional for GHAS demo)
    window.appFunctions = {
        executeCode,
        storeUserData,
        fetchUserData,
        generateSessionId
    };
});