// Dashboard Main Functionality

let currentUserId = null;

document.addEventListener('DOMContentLoaded', async () => {
    // Check authentication
    if (!api.getToken()) {
        redirectToLogin();
        return;
    }

    currentUserId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');
    
    // Set user name
    document.getElementById('userName').textContent = userName || 'User';

    // Initialize navigation
    initializeNavigation();
    
    // Initialize modals
    initializeModals();

    // Load dashboard
    await loadDashboard();

    // Setup logout
    document.getElementById('logoutBtn').addEventListener('click', logout);
});

function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            const pageName = item.dataset.page;
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(`${pageName}Page`).classList.add('active');
            
            // Load page data
            loadPageData(pageName);
        });
    });
}

function initializeModals() {
    // Close buttons for modals
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
        });
    });

    // Click outside modal to close
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });

    // Form submissions
    document.getElementById('bookForm')?.addEventListener('submit', handleBookSubmit);
    document.getElementById('genreForm')?.addEventListener('submit', handleGenreSubmit);
    document.getElementById('noteForm')?.addEventListener('submit', handleNoteSubmit);
    document.getElementById('profileForm')?.addEventListener('submit', handleProfileSubmit);

    // Add buttons
    document.getElementById('addBookBtn')?.addEventListener('click', openBookModal);
    document.getElementById('addGenreBtn')?.addEventListener('click', openGenreModal);
    document.getElementById('addNoteBtn')?.addEventListener('click', openNoteModal);

    // Quick action buttons
    document.getElementById('quickAddBook')?.addEventListener('click', openBookModal);
    document.getElementById('quickAddGenre')?.addEventListener('click', openGenreModal);
    document.getElementById('quickAddNote')?.addEventListener('click', openNoteModal);
}

async function loadPageData(pageName) {
    switch(pageName) {
        case 'dashboard':
            await loadDashboard();
            break;
        case 'books':
            await loadBooks();
            break;
        case 'genres':
            await loadGenres();
            break;
        case 'notes':
            await loadNotes();
            break;
        case 'profile':
            await loadProfile();
            break;
    }
}

async function loadDashboard() {
    try {
        // Load stats
        const books = await api.getBooks();
        const genres = await api.getGenres();
        const notes = await api.getNotes();

        // Calculate total pages
        const totalPages = books.reduce((sum, book) => sum + (book.pages || 0), 0);

        // Update stats
        document.getElementById('totalBooks').textContent = books.length;
        document.getElementById('totalGenres').textContent = genres.length;
        document.getElementById('totalNotes').textContent = notes.length;
        document.getElementById('totalPages').textContent = totalPages;

        // Load recent items
        loadRecentBooks(books.slice(-3).reverse());
        loadRecentNotes(notes.slice(-3).reverse());

    } catch (error) {
        console.error('Error loading dashboard:', error);
        showNotification('Error loading dashboard', 'error');
    }
}

function loadRecentBooks(books) {
    const container = document.getElementById('recentBooks');
    
    if (!books || books.length === 0) {
        container.innerHTML = '<p class="empty-state">No books yet</p>';
        return;
    }

    container.innerHTML = books.map(book => `
        <div class="item-row">
            <div>
                <strong>${book.title}</strong>
                <p style="color: var(--gray); font-size: 0.85rem;">${book.pages} pages</p>
            </div>
        </div>
    `).join('');
}

function loadRecentNotes(notes) {
    const container = document.getElementById('recentNotes');
    
    if (!notes || notes.length === 0) {
        container.innerHTML = '<p class="empty-state">No notes yet</p>';
        return;
    }

    container.innerHTML = notes.map(note => `
        <div class="item-row">
            <div>
                <strong>${note.content.substring(0, 30)}...</strong>
                <p style="color: var(--gray); font-size: 0.85rem;">${formatDate(note.createdAt)}</p>
            </div>
        </div>
    `).join('');
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function redirectToLogin() {
    window.location.href = '../index.html';
}

// Export for use in other scripts
window.showNotification = showNotification;
window.formatDate = formatDate;
window.currentUserId = currentUserId;
