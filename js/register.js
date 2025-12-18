// js/auth.js (Leaflet, Summa hisoblash va Buyurtmani saqlash mantiqi)

document.addEventListener('DOMContentLoaded', () => {

    // === 1. ASOSIY ELEMENTLARGA MUROJAATLAR ===
    const confirmOrderButton = document.getElementById('confirmOrderButton');
    const userInfoForm = document.getElementById('userInfoForm');
    const addressInput = document.getElementById('address'); 
    const selectedAddressText = document.getElementById('selectedAddressText');
    const cartCountElement = document.getElementById('cartCount');
    const totalItemsCountElement = document.getElementById('totalItemsCount');
    const finalTotalSumElement = document.getElementById('finalTotalSum');
    const cardError = document.getElementById('cardError');
    const orderSuccess = document.getElementById('orderSuccess');
    const paymentOptions = document.querySelectorAll('input[name="paymentType"]');
    const onlinePaymentDetails = document.getElementById('onlinePaymentDetails');
    
    // === 2. LEAFLET XARITA MANTIQI (GLOBAL O'ZGARUVCHILAR) ===
    let map;
    let marker;
    const defaultLat = 41.2995; // Toshkent (Boshlang'ich koordinata)
    const defaultLng = 69.2401;

    function initMap() {
        // Mapni yaratish va boshlang'ich joyni o'rnatish
        map = L.map('deliveryMap').setView([defaultLat, defaultLng], 12);

        // OpenStreetMap qatlamini qo'shish
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Dastlabki markerni yaratish
        marker = L.marker([defaultLat, defaultLng], { draggable: true }).addTo(map);
        
        // Dastlabki manzilni o'rnatish
        updateAddress(defaultLat, defaultLng);

        // Marker harakatlanganda manzilni yangilash
        marker.on('dragend', function (e) {
            const latLng = marker.getLatLng();
            updateAddress(latLng.lat, latLng.lng);
        });

        // Xarita bosilganda markerni joylashtirish
        map.on('click', function (e) {
            marker.setLatLng(e.latlng);
            updateAddress(e.latlng.lat, e.latlng.lng);
        });
    }
    
    // Reverse Geocoding funksiyasi (Koordinatani manzil matniga aylantirish)
    function updateAddress(lat, lng) {
        if (selectedAddressText) {
             selectedAddressText.innerHTML = '<span style="color: #007bff;">⏳ Manzil yuklanmoqda...</span>';
        }
        
        // Agar 5 soniyadan keyin javob kelmasa, koordinatani yozadi
        const timeout = setTimeout(() => {
             const defaultAddress = `Kordinata: ${lat.toFixed(4)}, ${lng.toFixed(4)} (Manzil aniqlanmadi)`;
             if (selectedAddressText) selectedAddressText.textContent = defaultAddress;
             if (addressInput) addressInput.value = defaultAddress;
             renderCartSummary(); 
        }, 5000); 

        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`)
            .then(response => {
                clearTimeout(timeout); 
                if (!response.ok) throw new Error('API serveridan xato javob.');
                return response.json();
            })
            .then(data => {
                const fullAddress = data.display_name || `Kordinata: ${lat.toFixed(4)}, ${lng.toFixed(4)} (Noma'lum manzil)`;
                
                if (selectedAddressText) selectedAddressText.textContent = fullAddress;
                if (addressInput) addressInput.value = fullAddress;
                
                renderCartSummary(); 
            })
            .catch(error => {
                clearTimeout(timeout);
                console.error("Geocoding xatosi:", error);
                
                const errorAddress = `Kordinata: ${lat.toFixed(4)}, ${lng.toFixed(4)} (Ulanish xatosi)`;
                if (selectedAddressText) selectedAddressText.textContent = errorAddress;
                if (addressInput) addressInput.value = errorAddress;
                renderCartSummary();
            });
    }

    // Xarita obyektini yuklash
    if (document.getElementById('deliveryMap') && typeof L !== 'undefined') {
        initMap();
    }
    
    // === 3. SAVAT VA SUMMA HISOBLASH MANTIQI ===
    
    function renderCartSummary() {
        const cartItems = getData('cart'); 
        
        const totalItems = cartItems.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
        const totalAmount = cartItems.reduce((sum, item) => 
            sum + ((Number(item.price) || 0) * (Number(item.quantity) || 0)), 0);

        // Savat elementlarini yangilash
        if (cartCountElement) cartCountElement.textContent = totalItems;
        if (totalItemsCountElement) totalItemsCountElement.textContent = totalItems;
        if (finalTotalSumElement) finalTotalSumElement.textContent = formatCurrency(totalAmount);
        
        // --- TUGMANI FAOL/BLOKLASH MANTIQI ---
        
        // Manzilni tekshirish
        const addressValue = addressInput?.value.trim() || '';
        const isAddressSelected = addressValue !== "" && 
                                  addressValue !== "Xaritada belgilang" &&
                                  !addressValue.includes("Manzil yuklanmoqda") &&
                                  !addressValue.includes("Manzil aniqlanmadi") &&
                                  !addressValue.includes("Ulanish xatosi");
        
        // Tugmani faollashtirish/bloklash
        if (confirmOrderButton) {
             // Faqat savatda mahsulot bo'lsa VA manzil tanlangan bo'lsa faollashadi.
             confirmOrderButton.disabled = (totalAmount === 0 || !isAddressSelected);
        }
        
        return { totalAmount, totalItems };
    }
    
    // Manzil o'zgarganda (masalan, initMap orqali) tugmani tekshirish
    if (addressInput) {
        // value o'zgarganda faollikni tekshirish uchun MutationObserver
        const observer = new MutationObserver(renderCartSummary);
        observer.observe(addressInput, { attributes: true, attributeFilter: ['value'] });
    }

    // To'lov turi o'zgarganda Online to'lov maydonlarini ko'rsatish
    paymentOptions.forEach(radio => {
        radio.addEventListener('change', () => {
            onlinePaymentDetails.style.display = (radio.value === 'online' ? 'block' : 'none');
        });
    });

    // Sahifa yuklanganda summani hisoblash
    renderCartSummary();

    // === 4. BUYURTMANI TASDIQLASH MANTIQI ===

    function validateOnlinePayment() {
        const cardNumber = document.getElementById('cardNumber')?.value.replace(/\s/g, '');
        const expiryDate = document.getElementById('expiryDate')?.value;
        
        // Oddiy karta raqami (16) va muddat (MM/YY) tekshiruvi
        if (cardNumber && (cardNumber.length >= 16) && expiryDate && expiryDate.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
            return true;
        }
        return false;
    }

    if (confirmOrderButton) {
        confirmOrderButton.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (cardError) cardError.style.display = 'none'; 
            if (orderSuccess) orderSuccess.style.display = 'none'; 
            
            const selectedAddress = addressInput?.value.trim() || ''; 
            const totalSum = renderCartSummary().totalAmount;

            // 1. Umumiy Majburiy maydonlarni tekshirish
            if (!userInfoForm || !userInfoForm.checkValidity()) {
                if (userInfoForm) userInfoForm.reportValidity(); 
                return;
            }
            if (totalSum === 0) {
                 alert("Savat bo'sh. Iltimos, mahsulot tanlang.");
                 return;
            }
            // Manzilni yana bir bor tekshirish (chunki tugma faol bo'lsa ham, oxirgi tekshiruv)
            const isAddressValid = selectedAddress !== "" && selectedAddress !== "Xaritada belgilang" && !selectedAddress.includes("Manzil yuklanmoqda");
            if (!isAddressValid) {
                alert("Iltimos, yetkazib berish manzilini xaritada belgilang va uning yuklanishini kuting!");
                return;
            }
            
            const selectedPayment = document.querySelector('input[name="paymentType"]:checked')?.value;

            // 2. Online to'lovni tekshirish
            if (selectedPayment === 'online') {
                if (!validateOnlinePayment()) {
                    if (cardError) {
                        cardError.textContent = "Iltimos, karta ma'lumotlarini to'g'ri kiriting.";
                        cardError.style.display = 'block';
                    }
                    return;
                }
            }
            
            // 3. Buyurtmani Local Storage'ga saqlash
            const selectedCardType = document.querySelector('input[name="cardType"]:checked')?.value || 'Nomalum Karta';
            const paymentText = (selectedPayment === 'online' ? `Online - ${selectedCardType}` : "Naqd Kuryerga");
            
            const orderData = getOrderData(paymentText, selectedAddress); 

            saveOrderToLocalStorage(orderData); 
            
            // Savatchani tozalash
            const isOrderCompleted = completeOrder(); 
            
            if (isOrderCompleted) {
                // Muvaffaqiyat xabarini ko'rsatish
                if (orderSuccess) {
                    orderSuccess.innerHTML = `✅ Buyurtmangiz **${orderData.id}** raqami bilan muvaffaqiyatli qabul qilindi! Operator siz bilan tez orada bog'lanadi.`;
                    orderSuccess.style.display = 'block';
                }
                
                // Formani tozalash
                confirmOrderButton.style.display = 'none'; 
                if (userInfoForm) userInfoForm.reset();
                if (addressInput) addressInput.value = '';
                if (selectedAddressText) selectedAddressText.textContent = 'Xaritada belgilang';
                
                // Xaritani boshlang'ich holatga qaytarish
                if(map) map.setView([defaultLat, defaultLng], 12);
                if(marker) marker.setLatLng([defaultLat, defaultLng]);
                
                renderCartSummary(); // Savatni 0 qilish
            }
        });
    }
});