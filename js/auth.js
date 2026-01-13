// ============================================
// AUTHENTICATION & ROLE MANAGEMENT
// ============================================

// Simulasi data user (dalam aplikasi nyata, ini dari server)
const users = {
    owner: {
        username: 'owner',
        password: 'owner123',
        role: 'owner',
        name: 'Pemilik Rumah'
    },
    user: {
        username: 'user',
        password: 'user123',
        role: 'user',
        name: 'Anggota Keluarga'
    }
};

// Fungsi untuk menampilkan alert
function showAlert(message, type = 'error') {
    const alertContainer = document.getElementById('alert-container');
    if (!alertContainer) return;
    
    // Hapus alert sebelumnya
    alertContainer.innerHTML = '';
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    alertContainer.appendChild(alert);
    
    // Auto remove setelah 5 detik
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// Handle login form
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;
            
            // Validasi
            if (!username || !password || !role) {
                showAlert('Mohon lengkapi semua field!', 'error');
                return;
            }
            
            // Cek user berdasarkan role
            const user = users[role];
            
            if (!user) {
                showAlert('Role tidak valid!', 'error');
                return;
            }
            
            // Validasi credentials
            if (username === user.username && password === user.password) {
                // Simpan session
                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('userRole', user.role);
                sessionStorage.setItem('userName', user.name);
                sessionStorage.setItem('username', username);
                
                // Redirect berdasarkan role
                if (role === 'owner') {
                    window.location.href = 'owner-dashboard.html';
                } else {
                    window.location.href = 'user-dashboard.html';
                }
            } else {
                showAlert('Username atau password salah!', 'error');
            }
        });
    }
    
    // Check if already logged in
    checkAuth();
});

// Fungsi untuk check authentication
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userRole = sessionStorage.getItem('userRole');
    
    if (isLoggedIn === 'true') {
        // Redirect ke dashboard sesuai role
        if (userRole === 'owner') {
            if (!window.location.pathname.includes('owner-')) {
                window.location.href = 'owner-dashboard.html';
            }
        } else {
            if (!window.location.pathname.includes('user-')) {
                window.location.href = 'user-dashboard.html';
            }
        }
    } else {
        // Jika tidak login tapi di halaman dashboard, redirect ke login
        if (window.location.pathname !== '/index.html' && 
            window.location.pathname !== '/' &&
            !window.location.pathname.includes('index.html')) {
            window.location.href = 'index.html';
        }
    }
}

// Fungsi logout
function logout() {
    sessionStorage.clear();
    window.location.href = 'index.html';
}

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { checkAuth, logout, showAlert };
}


