// js/utils.js

// Local Storage'dan ma'lumotni olish
function getData(key) {
    const data = localStorage.getItem(key);
    try {
        // Agar ma'lumot bo'lmasa yoki xato bo'lsa, bo'sh massiv qaytariladi
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error(`Local Storage'dan ${key} ma'lumotlarini yuklashda xato:`, e);
        return [];
    }
}

// Local Storage'ga ma'lumotni saqlash
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Narxni formatlash funksiyasi
function formatCurrency(price) {
    const numericPrice = Number(price);
    if (isNaN(numericPrice)) return '0 so\'m';
    return numericPrice.toLocaleString('uz-UZ').replace(/,/g, ' ') + " so'm";
}

// Buyurtma ma'lumotlarini Local Storage'dagi 'orders' massiviga saqlash
function saveOrderToLocalStorage(orderData) {
    const existingOrders = getData('orders') || [];
    // Eng yangisi tepada bo'lishi uchun unshift ishlatamiz
    existingOrders.unshift(orderData); 
    saveData('orders', existingOrders);
}

// Buyurtma uchun to'liq ma'lumot ob'ektini yig'ish
function getOrderData(paymentText, selectedAddress) {
    const cartItems = getData('cart'); 
    
    // Jami summani hisoblash
    const totalAmount = cartItems.reduce((sum, item) => sum + ((Number(item.price) || 0) * (Number(item.quantity) || 0)), 0);
    
    // HTML elementlaridan foydalanuvchi ma'lumotlarini olish
    const fullName = document.getElementById('fullName')?.value || 'Nomaʼlum Mijoz';
    const phone = document.getElementById('phone')?.value || 'Nomaʼlum Telefon';
    
    // Buyurtma ID sini yaratish
    const ordersCount = getData('orders').length + 1;
    const orderId = `ORD${String(ordersCount).padStart(4, '0')}`;

    return {
        id: orderId,
        user: { fullName, phone },
        address: selectedAddress,
        items: cartItems.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
        })),
        payment_type: paymentText,
        total_amount: totalAmount,
        status: "Yangi",
        order_date: new Date().toISOString()
    };
}

// Buyurtma muvaffaqiyatli bo'lgandan so'ng savatni tozalash
function completeOrder() {
    const cartItems = getData('cart');
    if (cartItems.length === 0) return false;
    saveData('cart', []);
    return true;
}
