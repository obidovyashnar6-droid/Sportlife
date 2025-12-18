/*
 * SPORT LIFE Onlayn Do'kon - Asosiy Sahifa va Katalog Logikasi
 * js/script.js (Yagona, Birlashgan Fayl)
 */

// === 0. GLOBAL MAHSULOTLAR MASSIVI (ALL_PRODUCTS) ===
// Katalog va asosiy sahifa uchun yagona ma'lumot manbai
const ALL_PRODUCTS = [
    // 1-8. Futbol / Kross (Yugurish)
    { id: 1, name: "Adidas Predator Butsa", price: 1200000, category: "Futbol", image: 'assets/1.jpg' },
    { id: 2, name: "Nike Pegasus Krossi", price: 950000, category: "Yugurish", image: 'assets/2.jpg' },
    { id: 3, name: "Puma Ultra La Liga Topi", price: 380000, category: "Futbol", image: 'assets/3.jpg' },
    { id: 4, name: "Asics Gel-Nimbus 25", price: 1350000, category: "Yugurish", image: 'assets/4.jpg' },
    { id: 5, name: "Joma Futsal Krossi", price: 620000, category: "Futbol", image: 'assets/5.jpg' },
    { id: 6, name: "Hoka Clifton 9", price: 1550000, category: "Yugurish", image: 'assets/6.jpg' },
    { id: 7, name: "Umbro Kalta Shim (Qora)", price: 180000, category: "Kiyim", image: 'assets/7.jpg' },
    { id: 8, name: "Goalkeepr Qo'lqop (Pro)", price: 510000, category: "Futbol", image: 'assets/8.jpg' },

    // 9-16. Trenajyorlar / Fitnes
    { id: 9, name: "Yugurish Yo'lakchasi (X-10)", price: 7800000, category: "Trenajyor", image: 'assets/9.jpg' },
    { id: 10, name: "Fitness Gantellari (10kg)", price: 450000, category: "Fitnes", image: 'assets/10.jpg' },
    { id: 11, name: "Velotrenajyor (Vertikal)", price: 3200000, category: "Trenajyor", image: 'assets/11.jpg' },
    { id: 12, name: "Rezina Kengaytirgich (Set)", price: 85000, category: "Fitnes", image: 'assets/12.jpg' },
    { id: 13, name: "G'ildirak (Ab Roller)", price: 110000, category: "Fitnes", image: 'assets/13.jpg' },
    { id: 14, name: "Esish Arqoni (Smart)", price: 150000, category: "Fitnes", image: 'assets/14.jpg' },
    { id: 15, name: "Og'ir Atletika Shtanga", price: 1900000, category: "Trenajyor", image: 'assets/15.jpg' },
    
    // 16-32. Qo'shimcha Mahsulotlar
    { id: 16, name: "Yoga Mat (Qalin)", price: 170000, category: "Fitnes", image: 'assets/16.jpg' },
    { id: 17, name: "Molten Basketbol Topi (7)", price: 580000, category: "Basketbol", image: 'assets/17.jpg' },
    { id: 18, name: "Nike Sportiv Kostyum", price: 850000, category: "Kiyim", image: 'assets/18.jpg' },
    { id: 19, name: "Suv Ko'zoynagi (Professional)", price: 210000, category: "Suv Sporti", image: 'assets/19.jpg' },
    { id: 20, name: "Basketbol Forma (LeBron)", price: 350000, category: "Kiyim", image: 'assets/20.jpg' },
    { id: 21, name: "Kardio Eshpadril (Ayollar)", price: 720000, category: "Yugurish", image: 'assets/21.jpg' },
    { id: 22, name: "Suzish Plavkasi (Erkaklar)", price: 130000, category: "Suv Sporti", image: 'assets/22.jpg' },
    { id: 23, name: "Tosh Otish Diski (2kg)", price: 290000, category: "Yengil Atletika", image: 'assets/23.jpg' },
    { id: 24, name: "Futbol Paypoqlari (3 juft)", price: 90000, category: "Kiyim", image: 'assets/24.jpg' },
    { id: 25, name: "Sport Sumkasi (Katta)", price: 420000, category: "Aksessuar", image: 'assets/25.jpg' },
    { id: 26, name: "Termos Idish (750ml)", price: 160000, category: "Aksessuar", image: 'assets/26.jpg' },
    { id: 27, name: "Tennis Raketkasi (Boshlang'ich)", price: 650000, category: "Raketka Sporti", image: 'assets/27.jpg' },
    { id: 28, name: "Badminton Raketkalari (Set)", price: 300000, category: "Raketka Sporti", image: 'assets/28.jpg' },
    { id: 29, name: "Havo Nasosi (Toplar uchun)", price: 75000, category: "Aksessuar", image: 'assets/29.jpg' },
    { id: 30, name: "Protector Bandaj (Tizza)", price: 140000, category: "Tibbiy", image: 'assets/30.jpg' },
    { id: 31, name: "Qo'lqop (Zal uchun)", price: 95000, category: "Fitnes", image: 'assets/31.jpg' },
    { id: 32, name: "Smart Soat (Fitness Tracker)", price: 1100000, category: "Aksessuar", image: 'assets/32.jpg' },
];
// ALL_PRODUCTS ni global qilamiz, bu savatcha va filtr mantiqlari uchun kerak.
window.ALL_PRODUCTS = ALL_PRODUCTS;


// === YORDAMCHI FUNKSIYALAR (Local Storage va Format) ===

function getData(key) {
    const data = localStorage.getItem(key);
    try {
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error(`Local Storage'dan ${key} ma'lumotlarini yuklashda xato:`, e);
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

const formatCurrency = (amount) => {
    const numericAmount = Number(amount);
    if (isNaN(numericAmount)) return '0 so\'m';
    return numericAmount.toLocaleString('uz-UZ', { maximumFractionDigits: 0 }).replace(/,/g, ' ') + ' so\'m';
}

// Global savat o'zgaruvchisi
let cart = getData('cart') || [];
const ORDERS = getData('orders') || [];

// Savatchadagi mahsulotlar sonini yangilash
function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
        cartCountElement.textContent = totalItems;
    }
}

// Mahsulotni savatga qo'shish funksiyasi (Tuzatilgan: Rasm kiritilgan)
function addToCart(productId) {
    const product = window.ALL_PRODUCTS.find(p => p.id === productId);

    if (!product) {
        console.error("Mahsulot topilmadi: " + productId);
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image // 🔥 Rasm ma'lumoti qo'shildi!
        });
    }

    saveData('cart', cart);
    updateCartCount();
    alert(`✅ "${product.name}" savatga qo'shildi! Savatchada ${cart.reduce((sum, item) => sum + item.quantity, 0)} dona`);
}

// Buyurtmani yakunlash funksiyasi
function completeOrder() {
    if (cart.length === 0) {
        alert("Savatingiz bo'sh. Buyurtma bera olmaysiz.");
        return;
    }
    
    const orders = getData('orders');
    const orderId = 'ORD' + (orders.length + 1).toString().padStart(3, '0');
    const totalSum = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('uz-UZ'),
        total: totalSum,
        status: 'Yakunlangan', 
        items: cart, 
        userId: localStorage.getItem('currentUser') ? JSON.parse(localStorage.getItem('currentUser')).id : 'guest'
    };
    
    orders.push(newOrder);
    saveData('orders', orders);

    cart = [];
    saveData('cart', cart);
    updateCartCount();

    alert(`🎉 Buyurtmangiz ${orderId} raqami bilan muvaffaqiyatli qabul qilindi! Jami: ${formatCurrency(totalSum)}.`);
    
    // window.location.href = "index.html"; 
}


// === DOMContentLoaded: BARCHA MANTIQNI BASHIDA BIRLASHTIRAMIZ ===
document.addEventListener('DOMContentLoaded', () => {

    // HTML elementlarga murojaat
    const productGrid = document.getElementById('productGrid');
    const productsListArea = document.querySelector('.products-list-area'); // Katalog uchun konteyner
    const productCountInfo = document.getElementById('productCountInfo');
    const sortBySelect = document.getElementById('sortBy');
    const categoryFiltersDiv = document.getElementById('categoryFilters');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const applyPriceFilterButton = document.getElementById('applyPriceFilter');
    const noResultsMessage = document.getElementById('noResults');
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Filtrlash holati
    let currentFilters = {
        categories: new Set(),
        minPrice: 0,
        maxPrice: Infinity,
        sortBy: 'default'
    };

    // --- 1. Mahsulot Kartasini Yaratish Funksiyasi ---
    const createProductCard = (product) => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/280x200?text=Sport+Product'">
            <h3>${product.name}</h3>
            <p class="product-category">${product.category}</p>
            <span class="price">${formatCurrency(product.price)}</span>
            <button class="btn btn-primary" data-product-id="${product.id}">🛒 Savatchaga</button>
        `;
        
        // Savatchaga qo'shish logikasi
        card.querySelector('.btn-primary').addEventListener('click', () => {
            addToCart(product.id);
        });
        return card;
    };


    // --- 2. Mahsulotlarni Filtrlash va Saralash Logikasi ---
    
    const applyFiltersAndSort = () => {
        let filteredProducts = ALL_PRODUCTS;

        // Kategoriya bo'yicha filtrlash
        if (currentFilters.categories.size > 0) {
            filteredProducts = filteredProducts.filter(product => 
                currentFilters.categories.has(product.category)
            );
        }

        // Narx bo'yicha filtrlash
        filteredProducts = filteredProducts.filter(product => 
            product.price >= currentFilters.minPrice && product.price <= currentFilters.maxPrice
        );

        // Saralash
        const sortValue = currentFilters.sortBy;
        filteredProducts.sort((a, b) => {
            if (sortValue === 'price-asc') return a.price - b.price;
            if (sortValue === 'price-desc') return b.price - a.price;
            if (sortValue === 'name-asc') return a.name.localeCompare(b.name);
            return 0;
        });

        renderProducts(filteredProducts);
    };

    const renderProducts = (products) => {
        if (!productGrid) return;
        
        productGrid.innerHTML = ''; 
        
        if (products.length === 0) {
            if(noResultsMessage) noResultsMessage.style.display = 'block';
            if(productCountInfo) productCountInfo.textContent = `0 ta mahsulot topildi.`;
            return;
        }

        if(noResultsMessage) noResultsMessage.style.display = 'none';

        products.forEach(product => {
            productGrid.appendChild(createProductCard(product));
        });

        if(productCountInfo) productCountInfo.textContent = `${products.length} ta mahsulot topildi.`;
    };

    // --- 3. Filtr Elementlarini Yaratish (Kategoriya) ---
    const setupCategoryFilters = () => {
        if (!categoryFiltersDiv) return;

        const categories = [...new Set(ALL_PRODUCTS.map(p => p.category))];

        categories.forEach(category => {
            const checkbox = document.createElement('label');
            checkbox.classList.add('checkbox-item');
            checkbox.innerHTML = `
                <input type="checkbox" data-category="${category}">
                ${category}
            `;
            categoryFiltersDiv.appendChild(checkbox);

            checkbox.querySelector('input').addEventListener('change', (e) => {
                if (e.target.checked) {
                    currentFilters.categories.add(category);
                } else {
                    currentFilters.categories.delete(category);
                }
                applyFiltersAndSort();
            });
        });
    };
    
    // --- 4. Hodisa Eshituvchilarini O'rnatish ---
    if (sortBySelect) sortBySelect.addEventListener('change', (e) => { currentFilters.sortBy = e.target.value; applyFiltersAndSort(); });
    if (applyPriceFilterButton) applyPriceFilterButton.addEventListener('click', () => { 
        const minVal = parseInt(minPriceInput.value) || 0;
        const maxVal = parseInt(maxPriceInput.value) || Infinity;
        currentFilters.minPrice = minVal;
        currentFilters.maxPrice = maxVal;
        applyFiltersAndSort();
    });

    // Mobil Menyu va Filtrlar
    if (menuToggle && navLinks) menuToggle.addEventListener('click', () => { navLinks.classList.toggle('active-mobile-menu'); });
    const openFilterMobile = document.getElementById('openFilterMobile');
    const closeFilterMobile = document.querySelector('.filter-toggle-mobile'); 

    if (openFilterMobile && sidebar && closeFilterMobile) {
        openFilterMobile.addEventListener('click', () => { sidebar.classList.add('active'); });
        closeFilterMobile.addEventListener('click', () => { sidebar.classList.remove('active'); });
    }
    
    // Filtrlarni tozalash (Global funksiya)
    window.resetFilters = () => {
        currentFilters = { categories: new Set(), minPrice: 0, maxPrice: Infinity, sortBy: 'default' };
        document.querySelectorAll('#categoryFilters input[type="checkbox"]').forEach(cb => cb.checked = false);
        if(minPriceInput) minPriceInput.value = '0';
        if(maxPriceInput) maxPriceInput.value = '';
        if(sortBySelect) sortBySelect.value = 'default';
        applyFiltersAndSort();
    };


    // --- 5. Sahifani Dastlabki Ishga Tushirish ---
    
    if (productsListArea) {
        // Agar bu Katalog sahifasi bo'lsa
        setupCategoryFilters();
        applyFiltersAndSort(); 
    } else if (productGrid) {
         // Agar bu Asosiy sahifa bo'lsa (faqat birinchi 8 ta mahsulotni ko'rsatamiz)
         renderProducts(ALL_PRODUCTS.slice(0, 8)); 
    }
    
    // Savatcha holatini yangilash (hamma joyda)
    updateCartCount();
});

// === Global Funksiyalar (HTML dan to'g'ridan-to'g'ri chaqirish uchun) ===
window.addToCart = addToCart;
window.completeOrder = completeOrder; 
window.formatCurrency = formatCurrency;
window.updateCartCount = updateCartCount;