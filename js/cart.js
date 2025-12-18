// js/cart.js

document.addEventListener('DOMContentLoaded', () => {
    
    const cartItemsList = document.getElementById('cartItemsList');
    
    if (!cartItemsList) return; 

    const subtotalElement = document.getElementById('subtotal');
    const totalPriceElement = document.getElementById('totalPrice');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const checkoutButton = document.querySelector('.cart-summary button'); 
    
    function renderCart() {
        let cartItems = getData('cart'); 
        let totalSubtotal = 0;
        
        if (cartItems.length === 0) {
            cartItemsList.innerHTML = '';
            if (subtotalElement) subtotalElement.textContent = formatCurrency(0);
            if (totalPriceElement) totalPriceElement.textContent = formatCurrency(0);
            if (emptyCartMessage) emptyCartMessage.style.display = 'block'; 
            if (checkoutButton) checkoutButton.disabled = true;
            updateCartCount(); 
            return;
        }

        if (emptyCartMessage) emptyCartMessage.style.display = 'none';
        if (checkoutButton) checkoutButton.disabled = false;

        let cartHTML = '';

        cartItems.forEach(item => {
            // ⭐️ MUHIM: Hisoblashdan oldin narx va miqdorni raqamga o'tkazamiz va bo'sh bo'lsa 0 ga tenglaymiz.
            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 0;
            
            const itemTotal = price * quantity; 
            totalSubtotal += itemTotal;
            
            // Placeholder manzil to'g'rilangan
            const imageSrc = item.image || 'https://via.placeholder.com/100x100?text=Rasm';

            cartHTML += `
                <div class="cart-item-card" data-id="${item.id}">
                    <img src="${imageSrc}" alt="${item.name}" class="item-image">
                    <div class="item-details">
                        <h3>${item.name}</h3>
                        <p class="item-price">${formatCurrency(price)}</p>
                    </div>
                    <div class="item-actions">
                        <div class="quantity-controls">
                            <button onclick="changeItemQuantity(${item.id}, -1)">-</button>
                            <input type="text" value="${item.quantity}" readonly>
                            <button onclick="changeItemQuantity(${item.id}, 1)">+</button>
                        </div>
                        <p class="item-total-price">${formatCurrency(itemTotal)}</p>
                        <button class="remove-item" onclick="removeItemFromCart(${item.id})">❌</button>
                    </div>
                </div>
            `;
        });

        cartItemsList.innerHTML = cartHTML;
        
        if (subtotalElement) subtotalElement.textContent = formatCurrency(totalSubtotal);
        if (totalPriceElement) totalPriceElement.textContent = formatCurrency(totalSubtotal); 
        updateCartCount();
    }
    
    // --- Global Miqdor o'zgartirish va O'chirish (HTML orqali chaqiriladi) ---
    window.changeItemQuantity = (id, change) => {
        let cartItems = getData('cart');
        const item = cartItems.find(i => i.id === id);
        if (item) {
            const newQuantity = item.quantity + change;
            if (newQuantity > 0) {
                item.quantity = newQuantity;
                saveData('cart', cartItems);
            } else {
                removeItemFromCart(id, false); 
                return;
            }
            renderCart(); 
        }
    };

    window.removeItemFromCart = (id, removeConfirmed = true) => {
        if (!removeConfirmed || confirm("Mahsulotni savatdan o'chirishni xohlaysizmi?")) {
            let cartItems = getData('cart');
            cartItems = cartItems.filter(i => i.id !== id);
            saveData('cart', cartItems); 
            renderCart();
        }
    };
    
    // --- Buyurtmani rasmiylashtirishga o'tish ---
    if (checkoutButton) {
        checkoutButton.onclick = () => {
            if (getData('cart').length === 0) { alert("Savatingiz bo'sh. Xaridni boshlang!"); return; }
            window.location.href = "./register.html"; 
        };
    }
    
    renderCart();
});