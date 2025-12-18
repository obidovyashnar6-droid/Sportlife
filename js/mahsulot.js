// js/mahsulot.js

// 1. Mahsulotlar Ro'yxati (Avvalgi suhbatimizdan 20 ta mahsulot)
const ALL_PRODUCTS = [
    {
        id: 101,
        name: "Professional Dumba Seti",
        category: "Kuchsporti",
        price: 980000,
        image: "images/dumbell-set.jpg"
    },
    {
        id: 102,
        name: "Yugurish Yo'lakchasi (Treadmill)",
        category: "Kardio",
        price: 6500000,
        image: "images/treadmill-t600.jpg"
    },
    {
        id: 103,
        name: "Protein Oqsili - Whey Gold (2.2kg)",
        category: "Sport Ozuqasi",
        price: 550000,
        image: "images/whey-protein.jpg"
    },
    {
        id: 104,
        name: "Erkaklar Sport Poyabzali",
        category: "Aksessuarlar",
        price: 420000,
        image: "images/running-shoes.jpg"
    },
    {
        id: 105,
        name: "Yoga Mat",
        category: "Fitnes",
        price: 180000,
        image: "images/yoga-mat.jpg"
    },
    {
        id: 106,
        name: "Turnik va Brus",
        category: "Kuchsporti",
        price: 630000,
        image: "images/pullup-bar.jpg"
    },
    {
        id: 107,
        name: "Kardio Velosiped (Spin Bike)",
        category: "Kardio",
        price: 3200000,
        image: "images/spin-bike.jpg"
    },
    {
        id: 108,
        name: "Boks Qo'lqoplari (12oz)",
        category: "Jang San'atlari",
        price: 310000,
        image: "images/boxing-gloves.jpg"
    },
    {
        id: 109,
        name: "Kreatin Monogidrat (300g)",
        category: "Sport Ozuqasi",
        price: 210000,
        image: "images/creatine.jpg"
    },
    {
        id: 110,
        name: "Ayollar Fitnes Legginslari",
        category: "Kiyim",
        price: 290000,
        image: "images/leggings.jpg"
    },
    {
        id: 111,
        name: "Basketbol To'pi (Rasmiy o'lcham 7)",
        category: "Jamoaviy Sport",
        price: 450000,
        image: "images/basketball.jpg"
    },
    {
        id: 112,
        name: "Og'irlik Shtangasi va Disklar Seti",
        category: "Kuchsporti",
        price: 1850000,
        image: "images/barbell-set.jpg"
    },
    {
        id: 113,
        name: "Suv Shishasi (Smart Water Bottle)",
        category: "Aksessuarlar",
        price: 110000,
        image: "images/water-bottle.jpg"
    },
    {
        id: 114,
        name: "Qo'l Tutqichlari (Push-up Bars)",
        category: "Fitnes",
        price: 90000,
        image: "images/pushup-bars.jpg"
    },
    {
        id: 115,
        name: "Shokladli Protein Bar (12 dona)",
        category: "Sport Ozuqasi",
        price: 350000,
        image: "images/protein-bar.jpg"
    },
    {
        id: 116,
        name: "Erkaklar Termo Sport Kostyumi",
        category: "Kiyim",
        price: 780000,
        image: "images/tracksuit.jpg"
    },
    {
        id: 117,
        name: "Stol Tennis Raketkalari Seti",
        category: "Jamoaviy Sport",
        price: 195000,
        image: "images/ping-pong.jpg"
    },
    {
        id: 118,
        name: "Krossfit Arqoni (Speed Rope)",
        category: "Fitnes",
        price: 130000,
        image: "images/skipping-rope.jpg"
    },
    {
        id: 119,
        name: "Anklet Tiz Tutqichi (Tizza himoyasi)",
        category: "Aksessuarlar",
        price: 145000,
        image: "images/knee-support.jpg"
    },
    {
        id: 120,
        name: "Elektron Hantel (Adjustable Smart Dumbbell)",
        category: "Kuchsporti",
        price: 4500000,
        image: "images/smart-dumbell.jpg"
    }
];

// Funksiya: Narxni o'zbek so'miga formatlash (980000 -> 980 000 so'm)
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Funksiya: Bitta mahsulot uchun HTML kartochkasini yaratish
function createProductCard(product) {
    return `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
                <button class="btn btn-add-to-cart" onclick="addToCart(${product.id})">
                    🛒 Savatga qo'shish
                </button>
            </div>
        </div>
    `;
}

// Funksiya: Mahsulotlar ro'yxatini berilgan HTML elementga chiqarish
function renderProducts(products, targetElementId) {
    const container = document.getElementById(targetElementId);
    if (!container) return; // Agar element topilmasa, ishlamaydi

    let htmlContent = '';
    products.forEach(product => {
        htmlContent += createProductCard(product);
    });
    container.innerHTML = htmlContent;
}

// --- Savat (Cart) Funksiyalari (Minimal) ---
let cart = []; // Savat holati (bu real loyihada localStorage dan olinishi kerak)

function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cart.length;
    }
}

function addToCart(productId) {
    const product = ALL_PRODUCTS.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        alert(`${product.name} savatga qo'shildi!`);
    }
}

// --- Sahifa Yuklanganda Avtomatik Ishlash Mantiqiy ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Bosh sahifa (index.html) uchun eng yangi 6 ta mahsulotni chiqarish
    if (document.getElementById('productGrid')) {
        const latestProducts = ALL_PRODUCTS.slice(0, 6); // Dastlabki 6 tasini olamiz
        renderProducts(latestProducts, 'productGrid');
    }

    // 2. Katalog sahifasi (product.html) uchun barcha mahsulotlarni chiqarish (Agar element mavjud bo'lsa)
    // Eslatma: product.html da 'productGrid' yoki boshqa ID ishlatishingiz kerak.
    if (document.getElementById('fullProductList')) {
        renderProducts(ALL_PRODUCTS, 'fullProductList');
    }

    // Savat holatini yuklash
    updateCartCount();
});