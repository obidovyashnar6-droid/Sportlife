/*
 * SPORT LIFE Onlayn Do'kon - Asosiy Sahifa, Katalog va Savat Logikasi
 * js/script.js (Yakuniy Birlashgan Fayl)
 */

// === 0. GLOBAL MAHSULOTLAR MASSIVI (ALL_PRODUCTS) ===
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
    
    // 16-32. Qo'shimcha Mahsulotlar (Katalog uchun to'ldirilgan)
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

window.ALL_PRODUCTS = ALL_PRODUCTS; // Global kirishni ta'minlash

// === YORDAMCHI FUNKSIYALAR (Local Storage, Format, Savat) ===

function getData(key) {
    const data = localStorage.getItem(key);
    try {
        return data ? JSON.parse(data) : [];
    } catch (e) {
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

let cart = getData('cart') || [];
const ORDERS = getData('orders') || []; 

function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
        cartCountElement.textContent = totalItems;
    }
}

// Savatga qo'shish funksiyasi (Rasm ma'lumotini saqlaydi)
function addToCart(productId) {
    const product = window.ALL_PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image 
        });
    }

    saveData('cart', cart);
    updateCartCount();
    alert(`✅ "${product.name}" savatga qo'shildi!`);
}

function completeOrder() {
    // Buyurtma mantiqi kiritilgan...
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
}


// === DOMContentLoaded MANTIQI (Render, Filter, Sort, Mobil) ===

document.addEventListener('DOMContentLoaded', () => {
    
    const productGrid = document.getElementById('productGrid');
    const productsListArea = document.querySelector('.products-list-area'); 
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
    
    let currentFilters = {
        categories: new Set(),
        minPrice: 0,
        maxPrice: Infinity,
        sortBy: 'default'
    };

    // --- 1. Mahsulot Kartasini Yaratish ---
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
        
        card.querySelector('.btn-primary').addEventListener('click', () => {
            addToCart(product.id);
        });
        return card;
    };


    // --- 2. Mahsulotlarni DOM ga Chizish ---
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

    // --- 3. Filtrlash va Saralash Mantiqi ---
    const applyFiltersAndSort = () => {
        let filteredProducts = ALL_PRODUCTS;

        if (currentFilters.categories.size > 0) {
            filteredProducts = filteredProducts.filter(product => 
                currentFilters.categories.has(product.category)
            );
        }

        filteredProducts = filteredProducts.filter(product => 
            product.price >= currentFilters.minPrice && product.price <= currentFilters.maxPrice
        );

        const sortValue = currentFilters.sortBy;
        filteredProducts.sort((a, b) => {
            if (sortValue === 'price-asc') return a.price - b.price;
            if (sortValue === 'price-desc') return b.price - a.price;
            if (sortValue === 'name-asc') return a.name.localeCompare(b.name);
            return 0;
        });

        renderProducts(filteredProducts);
    };

    // Kategoriya Filtr Elementlarini Yaratish
    const setupCategoryFilters = () => {
        if (!categoryFiltersDiv) return;

        const categories = [...new Set(ALL_PRODUCTS.map(p => p.category))].sort();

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
    
    // --- 4. Hodisa Eshituvchilari ---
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

    window.resetFilters = () => { /* Reset mantiqi */ };

    // --- 5. Sahifani Ishga Tushirish Mantiqi ---
    
    if (productsListArea) {
        // products.html (Katalog) uchun
        setupCategoryFilters();
        applyFiltersAndSort(); 
    } else if (productGrid) {
        // index.html (Asosiy Sahifa) uchun
        // Faqat birinchi 8 ta mahsulotni chiqaramiz
        const newArrivals = ALL_PRODUCTS.slice(0, 8); 
        renderProducts(newArrivals);
    }
    
    updateCartCount();
});

// Global funksiyalarni window obyekti orqali ochish
window.addToCart = addToCart;
window.completeOrder = completeOrder; 
window.formatCurrency = formatCurrency;
window.getData = getData;
window.saveData = saveData;
window.updateCartCount = updateCartCount;
// admin.js - Real-time admin panel

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 Admin panel yuklandi');
    
    // Database borligini tekshirish
    if (typeof db === 'undefined') {
        console.error('Database not found! Loading...');
        window.db = new SportLifeDB();
    }
    
    const contentArea = document.getElementById('admin-content-area');
    const pageTitle = document.getElementById('page-title');
    
    // ============ SAHIFALAR ============
    
    const pages = {
        'dashboard': {
            title: "Dashboard",
            html: () => {
                const products = db.getProducts();
                const stats = {
                    total: products.length,
                    totalValue: products.reduce((sum, p) => sum + p.price, 0),
                    lowStock: products.filter(p => (p.stock || 0) < 5).length
                };
                
                return `
                    <div class="stats-grid">
                        <div class="stat-card">
                            <h3>Jami Mahsulotlar</h3>
                            <div class="value">${stats.total}</div>
                        </div>
                        <div class="stat-card">
                            <h3>Umumiy Qiymat</h3>
                            <div class="value">${utils.formatCurrency(stats.totalValue)}</div>
                        </div>
                        <div class="stat-card">
                            <h3>Kam Zaxira</h3>
                            <div class="value">${stats.lowStock}</div>
                        </div>
                    </div>
                    
                    <h2>Oxirgi qo'shilganlar</h2>
                    <div class="recent-products">
                        ${products.slice(-5).reverse().map(p => `
                            <div class="product-item">
                                <img src="${p.image}" alt="${p.name}" onerror="this.src='assets/default.jpg'">
                                <div>
                                    <h4>${p.name}</h4>
                                    <p>${utils.formatCurrency(p.price)} • ${p.category}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
            }
        },
        
        'products': {
            title: "Mahsulotlar Boshqaruvi",
            html: () => {
                const products = db.getProducts();
                
                return `
                    <div class="section-header">
                        <h2>Barcha Mahsulotlar (${products.length})</h2>
                        <button class="btn-primary" onclick="showAddProductModal()">
                            + Yangi Mahsulot
                        </button>
                    </div>
                    
                    <div class="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nomi</th>
                                    <th>Kategoriya</th>
                                    <th>Narxi</th>
                                    <th>Zaxira</th>
                                    <th>Amallar</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${products.map(p => `
                                    <tr>
                                        <td>${p.id}</td>
                                        <td>
                                            <div class="product-info">
                                                <img src="${p.image}" alt="${p.name}" 
                                                     onerror="this.src='assets/default.jpg'">
                                                <span>${p.name}</span>
                                            </div>
                                        </td>
                                        <td><span class="badge category-${p.category}">${p.category}</span></td>
                                        <td>${utils.formatCurrency(p.price)}</td>
                                        <td>
                                            <span class="stock ${(p.stock || 0) < 5 ? 'low' : ''}">
                                                ${p.stock || 0} ta
                                            </span>
                                        </td>
                                        <td>
                                            <button class="btn-sm btn-edit" onclick="editProduct(${p.id})">
                                                Tahrir
                                            </button>
                                            <button class="btn-sm btn-danger" onclick="deleteProduct(${p.id})">
                                                O'chirish
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
            }
        }
    };
    
    // ============ SAHIFA YUKLASH ============
    
    function loadPage(pageName) {
        const page = pages[pageName];
        if (page) {
            pageTitle.textContent = page.title;
            contentArea.innerHTML = page.html();
            
            // URL hash yangilash
            window.location.hash = pageName;
            
            // Navigatsiyani yangilash
            updateNavigation(pageName);
        }
    }
    
    function updateNavigation(activePage) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === activePage) {
                link.classList.add('active');
            }
        });
    }
    
    // ============ REAL-TIME YANGILASH ============
    
    // Mahsulotlar yangilanganda sahifani avtomatik yangilash
    db.on('products-updated', (products) => {
        console.log('🔄 Admin: Mahsulotlar yangilandi!');
        
        // Agar products sahifasida bo'lsak, yangilash
        if (window.location.hash.includes('products') || 
            window.location.hash.includes('dashboard')) {
            loadPage(window.location.hash.substring(1) || 'dashboard');
        }
        
        // Notification ko'rsatish
        showNotification('Mahsulotlar yangilandi!', 'info');
    });
    
    // ============ MODAL FUNKSIYALARI ============
    
    window.showAddProductModal = function() {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <h2>➕ Yangi Mahsulot</h2>
                <form id="addProductForm">
                    <div class="form-group">
                        <label>Mahsulot nomi *</label>
                        <input type="text" id="prodName" required>
                    </div>
                    <div class="form-group">
                        <label>Kategoriya *</label>
                        <select id="prodCategory" required>
                            <option value="Futbol">Futbol</option>
                            <option value="Yugurish">Yugurish</option>
                            <option value="Fitnes">Fitnes</option>
                            <option value="Trenajyor">Trenajyor</option>
                            <option value="Kiyim">Kiyim</option>
                            <option value="Aksessuar">Aksessuar</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Narxi (so'm) *</label>
                        <input type="number" id="prodPrice" required>
                    </div>
                    <div class="form-group">
                        <label>Rasm URL</label>
                        <input type="text" id="prodImage" placeholder="assets/product.jpg">
                    </div>
                    <div class="form-group">
                        <label>Zaxira soni</label>
                        <input type="number" id="prodStock" value="10">
                    </div>
                    <div class="form-buttons">
                        <button type="submit" class="btn-primary">Saqlash</button>
                        <button type="button" class="btn-secondary" onclick="closeModal()">Bekor</button>
                    </div>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Form submit
        modal.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const productData = {
                name: document.getElementById('prodName').value,
                category: document.getElementById('prodCategory').value,
                price: parseInt(document.getElementById('prodPrice').value),
                image: document.getElementById('prodImage').value || 'assets/default.jpg',
                stock: parseInt(document.getElementById('prodStock').value) || 10
            };
            
            // Database ga qo'shish
            const newProduct = db.addProduct(productData);
            
            showNotification(`✅ "${newProduct.name}" qo'shildi!`);
            closeModal();
            loadPage('products');
        });
    };
    
    window.editProduct = function(productId) {
        const product = db.getProducts().find(p => p.id === productId);
        if (!product) return;
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <h2>✏️ Tahrirlash</h2>
                <form id="editProductForm">
                    <input type="hidden" id="editId" value="${productId}">
                    <div class="form-group">
                        <label>Mahsulot nomi</label>
                        <input type="text" id="editName" value="${product.name}" required>
                    </div>
                    <div class="form-group">
                        <label>Narxi</label>
                        <input type="number" id="editPrice" value="${product.price}" required>
                    </div>
                    <div class="form-group">
                        <label>Zaxira</label>
                        <input type="number" id="editStock" value="${product.stock || 0}">
                    </div>
                    <div class="form-buttons">
                        <button type="submit" class="btn-primary">Yangilash</button>
                        <button type="button" class="btn-secondary" onclick="closeModal()">Bekor</button>
                    </div>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const updates = {
                name: document.getElementById('editName').value,
                price: parseInt(document.getElementById('editPrice').value),
                stock: parseInt(document.getElementById('editStock').value) || 0
            };
            
            db.updateProduct(productId, updates);
            
            showNotification(`✅ Mahsulot yangilandi!`);
            closeModal();
            loadPage('products');
        });
    };
    
    window.deleteProduct = function(productId) {
        const product = db.getProducts().find(p => p.id === productId);
        if (!product) return;
        
        if (!confirm(`"${product.name}" ni o'chirishni tasdiqlaysizmi?`)) return;
        
        db.deleteProduct(productId);
        
        showNotification(`🗑️ "${product.name}" o'chirildi!`);
        loadPage('products');
    };
    
    window.closeModal = function() {
        document.querySelectorAll('.modal').forEach(modal => modal.remove());
    };
    
    // ============ YORDAMCHI FUNKSIYALAR ============
    
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = 'notification ' + type;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            background: ${type === 'success' ? '#28a745' : '#17a2b8'};
            color: white;
            border-radius: 6px;
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // ============ INIT ============
    
    // URL hash bo'yicha sahifa yuklash
    function handleHashChange() {
        const page = window.location.hash.substring(1) || 'dashboard';
        loadPage(page);
    }
    
    window.addEventListener('hashchange', handleHashChange);
    
    // Navigatsiya listenerlari
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            loadPage(page);
        });
    });
    
    // Dastlabki yuklash
    handleHashChange();
    
    // Auto-refresh (har 10 soniyada)
    setInterval(() => {
        const currentPage = window.location.hash.substring(1);
        if (currentPage === 'products' || currentPage === 'dashboard') {
            loadPage(currentPage);
        }
    }, 10000);
});