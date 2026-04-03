// Genres Management

let genresList = [];
let editingGenreId = null;

async function loadGenres() {
    try {
        const container = document.getElementById('genresContainer');
        container.innerHTML = '<p class="loading">Loading genres...</p>';

        genresList = await api.getGenres();

        if (!genresList || genresList.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <div class="empty-state">
                        <div class="empty-state-icon">🏷️</div>
                        <div class="empty-state-title">No Genres Yet</div>
                        <div class="empty-state-text">Create your first genre to organize your books.</div>
                        <button class="btn btn-primary" style="width: auto;" onclick="openGenreModal()">Add Your First Genre</button>
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML = genresList.map(genre => `
            <div class="genre-card">
                <div class="genre-icon">🏷️</div>
                <div class="genre-name">${escape(genre.name)}</div>
                <div class="genre-count">${genre.books ? genre.books.length : 0}</div>
                <div class="genre-label">Books in this genre</div>
                <div class="card-actions" style="margin-top: 1rem;">
                    <button class="card-btn card-btn-edit" onclick="editGenre(${genre.id}, '${escape(genre.name)}')">Edit</button>
                    <button class="card-btn card-btn-delete" onclick="deleteGenreConfirm(${genre.id})">Delete</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading genres:', error);
        document.getElementById('genresContainer').innerHTML = '<p class="loading">Error loading genres</p>';
        showNotification('Error loading genres', 'error');
    }
}

function openGenreModal() {
    editingGenreId = null;
    document.getElementById('genreForm').reset();
    document.querySelector('#genreModal h2').textContent = 'Add New Genre';
    document.getElementById('genreModal').classList.add('active');
}

async function handleGenreSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('genreName').value;

    if (!name) {
        showNotification('Genre name is required', 'error');
        return;
    }

    try {
        let response;
        if (editingGenreId) {
            response = await api.updateGenre(editingGenreId, name);
        } else {
            response = await api.createGenre(name);
        }

        if (response.id || response.name) {
            showNotification(editingGenreId ? 'Genre updated successfully' : 'Genre created successfully', 'success');
            document.getElementById('genreModal').classList.remove('active');
            await loadGenres();
        }
    } catch (error) {
        console.error('Error saving genre:', error);
        showNotification(error.message || 'Error saving genre', 'error');
    }
}

function editGenre(genreId, genreName) {
    editingGenreId = genreId;
    document.getElementById('genreName').value = genreName;
    document.querySelector('#genreModal h2').textContent = 'Edit Genre';
    document.getElementById('genreModal').classList.add('active');
}

async function deleteGenreConfirm(genreId) {
    if (confirm('Are you sure you want to delete this genre? Books in this genre will need to be reassigned.')) {
        try {
            await api.deleteGenre(genreId);
            showNotification('Genre deleted successfully', 'success');
            await loadGenres();
        } catch (error) {
            console.error('Error deleting genre:', error);
            showNotification('Error deleting genre', 'error');
        }
    }
}

// Make functions global
window.loadGenres = loadGenres;
window.openGenreModal = openGenreModal;
window.editGenre = editGenre;
window.deleteGenreConfirm = deleteGenreConfirm;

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
