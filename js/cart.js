// ============================================
// CART - Cart management and operations
// ============================================

let cart = [];
let cartCount = 0;

function addToCart(index) {
    const product = products[index];
    cart.push(product);
    cartCount++;
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    cartCount--;
    updateCartCount();
    renderCartPage();
}

function updateCartCount() {
    document.querySelector('.cart-count').textContent = cartCount;
}

function toggleCart() {
    const modal = document.querySelector('.cart-modal');
    modal.style.display = modal.style.display === 'none' ? 'block' : 'none';
    if(modal.style.display === 'block') renderCartModal();
}

function renderCartModal() {
    const modal = document.querySelector('.cart-modal');
    const itemsDiv = modal.querySelector('div');
    itemsDiv.innerHTML = '<h2>Shopping Cart</h2>';
    let total = 0;
    cart.forEach((item, idx) => {
        total += item.price;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>$${item.price}</p>
            </div>
            <button onclick="removeFromCart(${idx})" style="background: #e74c3c; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer;">Remove</button>
        `;
        itemsDiv.appendChild(cartItem);
    });
    const totalDiv = document.createElement('div');
    totalDiv.innerHTML = `<h3 style="margin-top: 15px; padding-top: 15px; border-top: 2px solid #eee;">Total: $${total.toFixed(2)}</h3>`;
    itemsDiv.appendChild(totalDiv);
}

function renderCartPage() {
    const cartPageContent = document.querySelector('#cart-page');
    cartPageContent.innerHTML = '<h2>My Cart</h2>';
    
    if(cart.length === 0) {
        cartPageContent.innerHTML += '<p>Your cart is empty</p>';
        return;
    }
    
    let total = 0;
    const cartList = document.createElement('div');
    cartList.style.marginBottom = '30px';
    
    cart.forEach((item, idx) => {
        total += item.price;
        const cartItem = document.createElement('div');
        cartItem.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 15px; background: white; border-radius: 8px; margin-bottom: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);';
        cartItem.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p style="color: #666; font-size: 14px; margin-top: 5px;">Price: $${item.price}</p>
            </div>
            <button onclick="removeFromCart(${idx})" style="background: #e74c3c; color: white; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; font-weight: 600;">Remove</button>
        `;
        cartList.appendChild(cartItem);
    });
    
    cartPageContent.appendChild(cartList);
    
    // Payment form
    const form = document.createElement('form');
    form.style.cssText = 'background: white; padding: 25px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); max-width: 500px;';
    form.innerHTML = `
        <div class="form-group">
            <label>Payment Method:</label>
            <select id="paymentMethod" onchange="toggleBankInput()">
                <option value="credit-card">Credit Card</option>
                <option value="bank-transfer">Bank Transfer</option>
                <option value="paypal">PayPal</option>
            </select>
        </div>
        
        <div id="bankInputDiv" class="form-group" style="display: none;">
            <label>Bank Account Number:</label>
            <input type="text" id="bankAccount" placeholder="Enter account number" required>
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; padding-top: 15px; border-top: 2px solid #eee;">
            <h3>Total: $${total.toFixed(2)}</h3>
            <button type="button" onclick="completePurchase()" class="form-submit" style="width: auto;">Purchase Now</button>
        </div>
    `;
    
    cartPageContent.appendChild(form);
}

function toggleBankInput() {
    const method = document.querySelector('#paymentMethod').value;
    document.querySelector('#bankInputDiv').style.display = method === 'bank-transfer' ? 'block' : 'none';
}
