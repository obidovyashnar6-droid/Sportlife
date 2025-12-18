// js/admin.js - Admin panel
document.addEventListener('DOMContentLoaded', () => {
    console.log('Admin panel yuklandi');
    
    // Database borligini tekshirish
    if (typeof db === 'undefined') {
        console.error('Database not found!');
        return;
    }
    
    const contentArea = document.getElementById('admin-content-area');
    const pageTitle = document.getElementById('page-title');
    
    // Sahifalar obyekti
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
                                        <td><span class="badge">${p.category}</span></td>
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
    
    // Modal funksiyalari (global)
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
            db.addProduct(productData);
            
            utils.showNotification(`✅ "${productData.name}" qo'shildi!`);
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
            
            utils.showNotification(`✅ Mahsulot yangilandi!`);
            closeModal();
            loadPage('products');
        });
    };
    
    window.deleteProduct = function(productId) {
        const product = db.getProducts().find(p => p.id === productId);
        if (!product) return;
        
        if (!confirm(`"${product.name}" ni o'chirishni tasdiqlaysizmi?`)) return;
        
        db.deleteProduct(productId);
        
        utils.showNotification(`🗑️ "${product.name}" o'chirildi!`);
    };
    
    window.closeModal = function() {
        document.querySelectorAll('.modal').forEach(modal => modal.remove());
    };
    
    // Sahifa yuklash funksiyasi
    function loadPage(pageName) {
        const page = pages[pageName];
        if (page) {
            pageTitle.textContent = page.title;
            contentArea.innerHTML = page.html();
            updateNavigation(pageName);
            window.location.hash = pageName;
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
    
    // Navigatsiya
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            loadPage(link.dataset.page);
        });
    });
    
    // Dastlabki yuklash
    loadPage(window.location.hash.substring(1) || 'dashboard');
});