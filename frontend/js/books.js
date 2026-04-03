// Books Management

let books = [];
let genres = [];
let editingBookId = null;

async function loadBooks() {
    try {
        const container = document.getElementById('booksContainer');
        container.innerHTML = '<p class="loading">Loading books...</p>';

        books = await api.getBooks();
        genres = await api.getGenres();

        if (!books || books.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <div class="empty-state">
                        <div class="empty-state-icon">📚</div>
                        <div class="empty-state-title">No Books Yet</div>
                        <div class="empty-state-text">Start building your library by adding your first book.</div>
                        <button class="btn btn-primary" style="width: auto;" onclick="openBookModal()">Add Your First Book</button>
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML = books.map(book => `
            <div class="book-card">
                <div class="book-cover">
                    ${book.cover_image ? `<img src="http://localhost:3000${book.cover_image}" alt="${book.title}">` : '📖'}
                </div>
                <div class="book-info">
                    <div class="book-title">${escape(book.title)}</div>
                    ${book.Genre ? `<div class="book-genre">${escape(book.Genre.name)}</div>` : ''}
                    <div class="book-pages">📄 ${book.pages} pages</div>
                    <div class="book-blurb">${escape(book.Blurb)}</div>
                    <div class="card-actions">
                        <button class="card-btn card-btn-view" onclick="viewBookDetails(${book.id})">View</button>
                        <button class="card-btn card-btn-edit" onclick="editBook(${book.id})">Edit</button>
                        <button class="card-btn card-btn-delete" onclick="deleteBookConfirm(${book.id})">Delete</button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading books:', error);
        document.getElementById('booksContainer').innerHTML = '<p class="loading">Error loading books</p>';
        showNotification('Error loading books', 'error');
    }
}

function openBookModal() {
    editingBookId = null;
    document.getElementById('bookForm').reset();
    document.querySelector('#bookModal h2').textContent = 'Add New Book';
    
    // Load genres for dropdown
    loadGenreOptions();
    
    document.getElementById('bookModal').classList.add('active');
}

function loadGenreOptions() {
    const select = document.getElementById('bookGenre');
    select.innerHTML = '<option value="">Select a genre</option>' + 
        (genres.map(genre => `<option value="${genre.id}">${escape(genre.name)}</option>`).join(''));
}

async function handleBookSubmit(e) {
    e.preventDefault();

    const title = document.getElementById('bookTitle').value;
    const pages = document.getElementById('bookPages').value;
    const publishedDate = document.getElementById('bookDate').value;
    const genresId = document.getElementById('bookGenre').value;
    const Blurb = document.getElementById('bookBlurb').value;
    const coverImage = document.getElementById('bookCover').files[0];

    if (!title || !pages || !publishedDate || !genresId || !Blurb) {
        showNotification('All fields are required', 'error');
        return;
    }

    try {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('pages', pages);
        formData.append('publishedDate', publishedDate);
        formData.append('genresId', genresId);
        formData.append('Blurb', Blurb);
        formData.append('authorsId', JSON.stringify([])); // No authors support yet
        
        if (coverImage) {
            formData.append('cover_image', coverImage);
        }

        let response;
        if (editingBookId) {
            // For now, delete and recreate since update isn't available
            await api.deleteBook(editingBookId);
            response = await api.createBook(formData);
        } else {
            response = await api.createBook(formData);
        }

        if (response.id) {
            showNotification(editingBookId ? 'Book updated successfully' : 'Book created successfully', 'success');
            document.getElementById('bookModal').classList.remove('active');
            await loadBooks();
        }
    } catch (error) {
        console.error('Error saving book:', error);
        showNotification(error.message || 'Error saving book', 'error');
    }
}

function editBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    editingBookId = bookId;
    document.getElementById('bookTitle').value = book.title;
    document.getElementById('bookPages').value = book.pages;
    document.getElementById('bookDate').value = new Date(book.published_date).toISOString().split('T')[0];
    document.getElementById('bookGenre').value = book.genresId;
    document.getElementById('bookBlurb').value = book.Blurb;
    document.querySelector('#bookModal h2').textContent = 'Edit Book';
    
    document.getElementById('bookModal').classList.add('active');
}

function viewBookDetails(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    const modal = document.getElementById('bookModal');
    const content = modal.querySelector('.modal-content');
    
    const detailsHTML = `
        <span class="close" onclick="this.parentElement.parentElement.classList.remove('active')">&times;</span>
        <div style="text-align: center;">
            ${book.cover_image ? `<img src="http://localhost:3000${book.cover_image}" alt="${book.title}" style="max-width: 300px; margin-bottom: 1rem; border-radius: 8px;">` : '<div style="font-size: 3rem; margin-bottom: 1rem;">📖</div>'}
            <h2>${escape(book.title)}</h2>
            ${book.Genre ? `<p style="color: var(--primary); margin-bottom: 1rem;"><strong>${escape(book.Genre.name)}</strong></p>` : ''}
            <p style="margin-bottom: 1rem;"><strong>${book.pages} pages</strong></p>
            <p style="color: var(--gray); margin-bottom: 1rem; line-height: 1.6;">${escape(book.Blurb)}</p>
            <p style="color: var(--gray); font-size: 0.9rem;">Published: ${formatDate(book.published_date)}</p>
        </div>
    `;
    
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = detailsHTML;
    
    // Save original content
    const originalContent = content.innerHTML;
    
    // Show details
    content.innerHTML = detailsHTML;
    
    modal.classList.add('active');
}

async function deleteBookConfirm(bookId) {
    if (confirm('Are you sure you want to delete this book?')) {
        try {
            await api.deleteBook(bookId);
            showNotification('Book deleted successfully', 'success');
            await loadBooks();
        } catch (error) {
            console.error('Error deleting book:', error);
            showNotification('Error deleting book', 'error');
        }
    }
}

// Make functions global
window.loadBooks = loadBooks;
window.openBookModal = openBookModal;
window.editBook = editBook;
window.deleteBookConfirm = deleteBookConfirm;
window.viewBookDetails = viewBookDetails;

// Helper to escape HTML
function escape(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
