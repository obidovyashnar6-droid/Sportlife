// database.js - Real-time sinxronizatsiya uchun

class SportLifeDB {
    constructor() {
        this.productsKey = 'sportlife_products_sync';
        this.cartKey = 'sportlife_cart';
        this.events = {};
        this.init();
    }
    
    init() {
        console.log('📦 Database ishga tushdi');
        
        // Storage o'zgarishlarini kuzatish
        window.addEventListener('storage', (e) => this.handleStorageChange(e));
        
        // Sahifalar o'rtasida mesaj almashish
        window.addEventListener('message', (e) => this.handleMessage(e));
    }
    
    // ============ MAHSULOTLAR ============
    
    getProducts() {
        const data = localStorage.getItem(this.productsKey);
        if (!data) {
            // Agar ma'lumot yo'q bo'lsa, asosiy mahsulotlarni yuklash
            if (window.ALL_PRODUCTS) {
                this.saveProducts(window.ALL_PRODUCTS);
                return window.ALL_PRODUCTS;
            }
            return [];
        }
        return JSON.parse(data);
    }
    
    saveProducts(products) {
        localStorage.setItem(this.productsKey, JSON.stringify(products));
        
        // Storage hodisasini qo'lda yaratish (boshqa tablar uchun)
        const event = new Event('storage');
        event.key = this.productsKey;
        event.newValue = JSON.stringify(products);
        window.dispatchEvent(event);
        
        // Broadcast message (agar boshqa sahifalar ochiq bo'lsa)
        this.broadcastUpdate('products-updated', products);
        
        console.log('✅ Mahsulotlar yangilandi:', products.length);
        return true;
    }
    
    addProduct(product) {
        const products = this.getProducts();
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        
        const newProduct = {
            id: newId,
            ...product,
            createdAt: new Date().toISOString(),
            stock: product.stock || 10
        };
        
        products.push(newProduct);
        this.saveProducts(products);
        
        // Global ma'lumotlarni yangilash
        if (window.ALL_PRODUCTS) {
            window.ALL_PRODUCTS.push(newProduct);
        }
        
        return newProduct;
    }
    
    updateProduct(id, updates) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === id);
        
        if (index === -1) return null;
        
        products[index] = {
            ...products[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        
        this.saveProducts(products);
        
        // Global ma'lumotlarni yangilash
        if (window.ALL_PRODUCTS) {
            const globalIndex = window.ALL_PRODUCTS.findIndex(p => p.id === id);
            if (globalIndex !== -1) {
                window.ALL_PRODUCTS[globalIndex] = products[index];
            }
        }
        
        return products[index];
    }
    
    deleteProduct(id) {
        const products = this.getProducts();
        const filtered = products.filter(p => p.id !== id);
        this.saveProducts(filtered);
        
        // Global ma'lumotlarni yangilash
        if (window.ALL_PRODUCTS) {
            window.ALL_PRODUCTS = window.ALL_PRODUCTS.filter(p => p.id !== id);
        }
        
        return true;
    }
    
    // ============ SAVAT ============
    
    getCart() {
        const data = localStorage.getItem(this.cartKey);
        return data ? JSON.parse(data) : [];
    }
    
    saveCart(cart) {
        localStorage.setItem(this.cartKey, JSON.stringify(cart));
        
        // Cart count yangilash
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        
        // Barcha sahifalarda cart count yangilash
        this.updateCartCount(totalItems);
        
        return true;
    }
    
    addToCart(productId, quantity = 1) {
        const cart = this.getCart();
        const product = this.getProducts().find(p => p.id === productId);
        
        if (!product) return false;
        
        const existing = cart.find(item => item.id === productId);
        
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        
        this.saveCart(cart);
        return true;
    }
    
    // ============ REAL-TIME SINXRONIZATSIYA ============
    
    broadcastUpdate(type, data) {
        try {
            // LocalStorage orqali
            const syncEvent = {
                type: 'sync-event',
                timestamp: Date.now(),
                eventType: type,
                data: data
            };
            
            localStorage.setItem('sync_broadcast', JSON.stringify(syncEvent));
            
            // Tez o'chirish (cleanup)
            setTimeout(() => {
                localStorage.removeItem('sync_broadcast');
            }, 100);
            
            // Message Channel orqali (agar mavjud bo'lsa)
            if (window.BroadcastChannel) {
                const channel = new BroadcastChannel('sportlife_sync');
                channel.postMessage(syncEvent);
                channel.close();
            }
            
        } catch (e) {
            console.warn('Broadcast error:', e);
        }
    }
    
    handleStorageChange(event) {
        // Mahsulotlar yangilanganda
        if (event.key === this.productsKey) {
            const products = event.newValue ? JSON.parse(event.newValue) : [];
            this.triggerEvent('products-updated', products);
            
            // Global ma'lumotlarni yangilash
            if (window.ALL_PRODUCTS && products.length > 0) {
                window.ALL_PRODUCTS = products;
            }
        }
        
        // Broadcast messageda
        if (event.key === 'sync_broadcast') {
            try {
                const syncEvent = JSON.parse(event.newValue || '{}');
                if (syncEvent.type === 'sync-event') {
                    this.triggerEvent(syncEvent.eventType, syncEvent.data);
                }
            } catch (e) {
                console.warn('Sync event parse error:', e);
            }
        }
    }
    
    handleMessage(event) {
        // Agar boshqa sahifadan message kelganda
        if (event.data && event.data.type === 'sync-event') {
            this.triggerEvent(event.data.eventType, event.data.data);
        }
    }
    
    updateCartCount(count) {
        // Barcha sahifalarda cart count yangilash
        document.querySelectorAll('.cart-count').forEach(element => {
            element.textContent = count;
        });
        
        // Storage event yaratish
        const event = new CustomEvent('cart-updated', { detail: { count } });
        window.dispatchEvent(event);
    }
    
    // ============ HODISA BOSHQARUVI ============
    
    on(eventName, callback) {
        if (!this.events[eventName]) {
            this.events[eventName] = [];
        }
        this.events[eventName].push(callback);
    }
    
    triggerEvent(eventName, data) {
        if (this.events[eventName]) {
            this.events[eventName].forEach(callback => {
                try {
                    callback(data);
                } catch (e) {
                    console.error('Event error:', e);
                }
            });
        }
    }
}

// Global database instance
window.db = new SportLifeDB();