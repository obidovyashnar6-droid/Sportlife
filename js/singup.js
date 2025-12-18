/*
 * Sport Do'kon - Ro'yxatdan O'tish Sahifasi Logikasi
 * js/script.js
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signupForm');
    const togglePasswordButton = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    // --- 1. Parolni Ko'rsatish/Yashirish Logikasi ---
    togglePasswordButton.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        // Ikonkani o'zgartirish
        togglePasswordButton.querySelector('.icon').textContent = type === 'password' ? '👁️' : '🔒';
    });

    // --- 2. Validatsiya Logikasi ---

    // Validatsiya funksiyasi (xatolarni ko'rsatish va yashirish)
    const displayError = (input, message) => {
        const formGroup = input.closest('.form-group');
        const errorText = formGroup.querySelector(`.error-text[data-field="${input.name}"]`);

        if (message) {
            formGroup.classList.remove('valid');
            formGroup.classList.add('invalid');
            errorText.textContent = message;
        } else {
            formGroup.classList.remove('invalid');
            formGroup.classList.add('valid');
            errorText.textContent = '';
        }
    };

    // Har bir kiritish maydoni uchun asosiy validatsiya (UX ni yaxshilash uchun)
    const inputs = form.querySelectorAll('input:not([type="submit"]):not([type="checkbox"])');
    inputs.forEach(input => {
        // Blur (maydondan chiqib ketish) hodisasida validatsiya
        input.addEventListener('blur', () => {
            validateInput(input);
        });

        // Kiritish paytida xato matnini tozalash
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                displayError(input, '');
                input.closest('.form-group').classList.remove('invalid'); // Xato ramkasini olib tashlash
            }
        });
    });

    // Bitta maydonni tekshirish
    const validateInput = (input) => {
        const value = input.value.trim();
        const name = input.name;

        // Ism
        if (name === 'fullName') {
            if (value.length < 5) {
                displayError(input, "To'liq ism kamida 5 belgi bo'lishi kerak.");
                return false;
            }
        }

        // Email
        if (name === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                displayError(input, "Noto'g'ri email manzil kiritildi.");
                return false;
            }
        }

        // Parol
        if (name === 'password') {
            if (value.length < 8) {
                displayError(input, "Parol kamida 8 belgi bo'lishi kerak.");
                return false;
            }
        }

        // Shartlar
        if (name === 'terms') {
            if (!input.checked) {
                displayError(input, "Shartlar bilan rozi bo'lishingiz shart.");
                return false;
            }
        }

        displayError(input, '');
        return true;
    };

    // --- 3. Forma Yuborish Logikasi ---
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isFormValid = true;
        let userData = {};

        // Barcha maydonlarni tekshirish (majburiy maydonlar)
        const requiredInputs = form.querySelectorAll('[required]');
        requiredInputs.forEach(input => {
            if (!validateInput(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Ma'lumotlarni yig'ish
            requiredInputs.forEach(input => {
                if (input.type !== 'checkbox') {
                    userData[input.name] = input.value.trim();
                }
            });

            // Parolni xavfsizlik uchun yashirish (aslida xeshlanadi, ammo bu lokal misol uchun)
            userData['password'] = '********';

            // Ma'lumotni localStorage ga saqlash (Serverga yuborish o'rniga)
            const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
            
            // Email takrorlanishini tekshirish
            if (users.some(user => user.email === userData.email)) {
                alert("Xato: Ushbu email allaqachon ro'yxatdan o'tgan.");
                const emailInput = document.getElementById('email');
                displayError(emailInput, "Bu email allaqachon ro'yxatdan o'tgan.");
                return;
            }
            
            users.push(userData);
            localStorage.setItem('registeredUsers', JSON.stringify(users));

            // Muvaaffaqiyatli xabar
            alert('Tabriklaymiz, ro\'yxatdan muvaffaqiyatli o\'tdingiz!');
            console.log('Saqlangan foydalanuvchilar:', users);

            // Formani tozalash va kirish sahifasiga yo'naltirish (simulyatsiya)
            form.reset();
            // window.location.href = 'login.html'; // Haqiqiy loyihada yo'naltiriladi
        } else {
            alert('Formani to\'g\'ri to\'ldiring. Qizil bilan belgilangan xatolarni tuzating.');
        }
    });
    // js/auth.js (yoki auth.html ichidagi <script> bloki)

// --- Local Storage'ga adminni kiritish (faqat sinov uchun!) ---
function initializeAdminUser() {
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Agar 'admin@sportlife.uz' ro'yxatda bo'lmasa, qo'shamiz
    if (!existingUsers.some(user => user.email === 'admin@sportlife.uz')) {
        const adminUser = {
            id: 999,
            name: "SportLife Admin",
            email: "admin@sportlife.uz", // ⬅️ Admin emaili
            password: "admin",           // ⬅️ Admin paroli (Real loyihada hashlanadi)
            role: "admin",               // ⬅️ Adminlik huquqi
            joined: new Date().toLocaleDateString('uz-UZ')
        };
        existingUsers.push(adminUser);
        localStorage.setItem('users', JSON.stringify(existingUsers));
    }
}
// Sahifa yuklanganda adminni yaratish
initializeAdminUser();

// ... qolgan auth.js kodi davom etadi ...
});