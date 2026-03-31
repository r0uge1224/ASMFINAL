// ============================================
// APP - Main application logic and routing
// ============================================

function showPage(page) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
    
    // Close cart modal
    const cartModal = document.querySelector('.cart-modal');
    cartModal.style.display = 'none';
    
    // Show selected page
    const selectedPage = document.querySelector(`#${page}-page`);
    if(selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Render specific pages
    if(page === 'home') {
        showProducts();
    } else if(page === 'profile') {
        renderProfilePage();
    } else if(page === 'cart') {
        renderCartPage();
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function renderProfilePage() {
    const profilePage = document.querySelector('#profile-page');
    
    if(!currentUser.username) {
        profilePage.innerHTML = `
            <h2>Profile</h2>
            <div class="card" style="padding: 40px; text-align: center;">
                <p style="font-size: 18px; margin-bottom: 20px;">You are not logged in</p>
                <button class="form-submit" onclick="showPage('login')">Go to Login</button>
            </div>
        `;
        return;
    }
    
    const now = new Date().toLocaleDateString();
    profilePage.innerHTML = `
        <h2>My Profile</h2>
        <div id="profile-info">
            <h3>Account Information</h3>
            <p><strong>Username:</strong> ${currentUser.username}</p>
            <p><strong>Email:</strong> ${currentUser.email}</p>
            <p><strong>Member Since:</strong> ${currentUser.memberSince}</p>
            <button id="logout-btn" class="form-submit" onclick="logout()" style="background: #e74c3c;">Logout</button>
        </div>
        
        <div id="purchase-history">
            <h3>Purchase History</h3>
            <div id="purchaseList"></div>
        </div>
    `;
    
    // Render purchase history
    const purchaseList = document.querySelector('#purchaseList');
    if(purchaseHistory.length === 0) {
        purchaseList.innerHTML = '<p style="color: #666;">No purchases yet</p>';
    } else {
        purchaseHistory.forEach((purchase, idx) => {
            const historyItem = document.createElement('div');
            historyItem.style.cssText = 'background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #2ecc71;';
            
            const itemsList = purchase.items.map(item => item.name).join(', ');
            historyItem.innerHTML = `
                <p><strong>Date:</strong> ${purchase.date}</p>
                <p><strong>Items:</strong> ${itemsList}</p>
                <p><strong>Total:</strong> $${purchase.total.toFixed(2)}</p>
                <p><strong>Payment Method:</strong> ${purchase.paymentMethod}</p>
            `;
            purchaseList.appendChild(historyItem);
        });
    }
}

function initApp() {
    // Initialize on page load
    showProducts();
    updateCartCount();
    
    // Search functionality
    const searchBar = document.querySelector('#searchBar');
    if(searchBar) {
        searchBar.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(query)
            );
            showProducts(filtered);
        });
    }
}

// Run on page load
document.addEventListener('DOMContentLoaded', initApp);
