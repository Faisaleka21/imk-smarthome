// ============================================
// NAVIGATION - SPA-like Navigation
// ============================================

// Mapping halaman berdasarkan role
const ownerPages = {
    'owner-dashboard.html': 'dashboard',
    'owner-energy.html': 'energy',
    'owner-schedule.html': 'schedule'
};

const userPages = {
    'user-dashboard.html': 'dashboard',
    'user-devices.html': 'devices',
    'user-status.html': 'status'
};

// Fungsi untuk mendapatkan halaman aktif
function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop();
    return filename;
}

// Fungsi untuk set active navigation
function setActiveNav() {
    const currentPage = getCurrentPage();
    const userRole = sessionStorage.getItem('userRole');
    
    // Remove semua active class (mobile & desktop)
    document.querySelectorAll('.nav-item, .sidebar-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Set active berdasarkan role dan halaman
    if (userRole === 'owner') {
        const pageKey = ownerPages[currentPage];
        if (pageKey) {
            // Set active untuk mobile nav
            const navItem = document.querySelector(`.nav-item[data-page="${pageKey}"]`);
            if (navItem) {
                navItem.classList.add('active');
            }
            // Set active untuk sidebar nav
            const sidebarItem = document.querySelector(`.sidebar-nav-item[data-page="${pageKey}"]`);
            if (sidebarItem) {
                sidebarItem.classList.add('active');
            }
        }
    } else {
        const pageKey = userPages[currentPage];
        if (pageKey) {
            // Set active untuk mobile nav
            const navItem = document.querySelector(`.nav-item[data-page="${pageKey}"]`);
            if (navItem) {
                navItem.classList.add('active');
            }
            // Set active untuk sidebar nav
            const sidebarItem = document.querySelector(`.sidebar-nav-item[data-page="${pageKey}"]`);
            if (sidebarItem) {
                sidebarItem.classList.add('active');
            }
        }
    }
}

// Fungsi untuk navigasi
function navigateTo(page) {
    const userRole = sessionStorage.getItem('userRole');
    
    if (userRole === 'owner') {
        const pageMap = {
            'dashboard': 'owner-dashboard.html',
            'energy': 'owner-energy.html',
            'schedule': 'owner-schedule.html'
        };
        
        if (pageMap[page]) {
            window.location.href = pageMap[page];
        }
    } else {
        const pageMap = {
            'dashboard': 'user-dashboard.html',
            'devices': 'user-devices.html',
            'status': 'user-status.html'
        };
        
        if (pageMap[page]) {
            window.location.href = pageMap[page];
        }
    }
}

// Initialize navigation saat DOM ready
document.addEventListener('DOMContentLoaded', function() {
    setActiveNav();
    
    // Setup navigation items (mobile bottom nav)
    document.querySelectorAll('.nav-item').forEach(item => {
        const page = item.getAttribute('data-page');
        if (page) {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                navigateTo(page);
            });
        }
    });
    
    // Setup sidebar navigation items (desktop)
    document.querySelectorAll('.sidebar-nav-item').forEach(item => {
        const page = item.getAttribute('data-page');
        if (page) {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                navigateTo(page);
            });
        }
    });
    
    // Setup logout button (mobile)
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Apakah Anda yakin ingin logout?')) {
                logout();
            }
        });
    }
    
    // Setup sidebar logout button (desktop) - handled in individual pages
});

