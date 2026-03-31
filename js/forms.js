// ============================================
// FORMS - Form submission and validation
// ============================================

let currentUser = {
    username: '',
    email: '',
    memberSince: ''
};

let purchaseHistory = [];
let isLoginMode = true;

function submitLogin(event) {
    event.preventDefault();
    
    const username = document.querySelector('#username').value.trim();
    const email = document.querySelector('#email').value.trim();
    const password = document.querySelector('#password').value.trim();
    const button = event.target.querySelector('button');
    
    // Validation
    if(!username || !email || !password) {
        alert('All fields are required');
        return;
    }
    
    if(!validateEmail(email)) {
        alert('Please enter a valid email');
        return;
    }
    
    if(password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    // Login or Register
    if(button.textContent === 'Login') {
        currentUser = {
            username: username,
            email: email,
            memberSince: new Date().toLocaleDateString()
        };
        alert('Login successful!');
        showPage('home');
    } else if(button.textContent === 'Register') {
        currentUser = {
            username: username,
            email: email,
            memberSince: new Date().toLocaleDateString()
        };
        alert('Registration successful! Welcome to SOLΞ!');
        showPage('home');
    }
    
    // Reset form
    document.querySelector('#loginForm').reset();
}

function toggleLoginRegister() {
    isLoginMode = !isLoginMode;
    const button = document.querySelector('#toggleBtn');
    const submitBtn = document.querySelector('#loginForm button[type="submit"]');
    const formTitle = document.querySelector('#loginForm h3');
    
    if(isLoginMode) {
        button.textContent = 'Create Account';
        submitBtn.textContent = 'Login';
        formTitle.textContent = 'Login to SOLΞ';
    } else {
        button.textContent = 'Back to Login';
        submitBtn.textContent = 'Register';
        formTitle.textContent = 'Create Your Account';
    }
}

function submitContact(event) {
    event.preventDefault();
    
    const name = document.querySelector('#contactName').value.trim();
    const email = document.querySelector('#contactEmail').value.trim();
    const message = document.querySelector('#contactMessage').value.trim();
    
    if(!name || !email || !message) {
        alert('All fields are required');
        return;
    }
    
    if(!validateEmail(email)) {
        alert('Please enter a valid email');
        return;
    }
    
    alert(`Thank you ${name}! We received your message and will get back to you soon.`);
    document.querySelector('#contactForm').reset();
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function logout() {
    currentUser = {
        username: '',
        email: '',
        memberSince: ''
    };
    cart = [];
    cartCount = 0;
    updateCartCount();
    alert('Logged out successfully');
    showPage('home');
}

function completePurchase() {
    if(cart.length === 0) {
        alert('Cart is empty');
        return;
    }
    
    const paymentMethod = document.querySelector('#paymentMethod').value;
    
    // Validate bank account if needed
    if(paymentMethod === 'bank-transfer') {
        const accountNumber = document.querySelector('#bankAccount').value.trim();
        if(!accountNumber) {
            alert('Please enter bank account number');
            return;
        }
        if(accountNumber.length < 10) {
            alert('Please enter a valid account number');
            return;
        }
    }
    
    // Calculate total
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    
    // Add to purchase history
    const purchase = {
        date: new Date().toLocaleString(),
        items: [...cart],
        total: total,
        paymentMethod: paymentMethod === 'credit-card' ? 'Credit Card' : 
                       paymentMethod === 'bank-transfer' ? 'Bank Transfer' : 'PayPal'
    };
    
    purchaseHistory.push(purchase);
    
    // Clear cart
    cart = [];
    cartCount = 0;
    updateCartCount();
    
    alert('Purchase successful! Thank you for shopping at SOLΞ Premium Kicks!');
    showPage('profile');
}
