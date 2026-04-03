// Notes Management

let notesList = [];
let editingNoteId = null;

async function loadNotes() {
    try {
        const container = document.getElementById('notesContainer');
        container.innerHTML = '<p class="loading">Loading notes...</p>';

        notesList = await api.getNotes();

        if (!notesList || notesList.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <div class="empty-state">
                        <div class="empty-state-icon">📝</div>
                        <div class="empty-state-title">No Notes Yet</div>
                        <div class="empty-state-text">Create your first note to remember your thoughts and ideas.</div>
                        <button class="btn btn-primary" style="width: auto;" onclick="openNoteModal()">Add Your First Note</button>
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML = notesList.map(note => `
            <div class="note-card">
                <div class="note-user">By ${note.User ? escape(note.User.name) : 'Unknown'}</div>
                <div class="note-date">${formatDate(note.createdAt)}</div>
                <div class="note-content">${escape(note.content)}</div>
                <div class="card-actions" style="margin-top: 1rem;">
                    <button class="card-btn card-btn-edit" onclick="editNote(${note.id})">Edit</button>
                    <button class="card-btn card-btn-delete" onclick="deleteNoteConfirm(${note.id})">Delete</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading notes:', error);
        document.getElementById('notesContainer').innerHTML = '<p class="loading">Error loading notes</p>';
        showNotification('Error loading notes', 'error');
    }
}

function openNoteModal() {
    editingNoteId = null;
    document.getElementById('noteForm').reset();
    document.querySelector('#noteModal h2').textContent = 'Add New Note';
    document.getElementById('noteUserId').value = currentUserId;
    document.getElementById('noteModal').classList.add('active');
}

async function handleNoteSubmit(e) {
    e.preventDefault();

    const content = document.getElementById('noteContent').value;
    const userId = document.getElementById('noteUserId').value || currentUserId;

    if (!content) {
        showNotification('Note content is required', 'error');
        return;
    }

    if (!userId) {
        showNotification('User ID is required', 'error');
        return;
    }

    try {
        let response;
        if (editingNoteId) {
            response = await api.updateNote(editingNoteId, content);
        } else {
            response = await api.createNote(content, parseInt(userId));
        }

        if (response.id) {
            showNotification(editingNoteId ? 'Note updated successfully' : 'Note created successfully', 'success');
            document.getElementById('noteModal').classList.remove('active');
            await loadNotes();
        }
    } catch (error) {
        console.error('Error saving note:', error);
        showNotification(error.message || 'Error saving note', 'error');
    }
}

function editNote(noteId) {
    const note = notesList.find(n => n.id === noteId);
    if (!note) return;

    editingNoteId = noteId;
    document.getElementById('noteContent').value = note.content;
    document.getElementById('noteUserId').value = note.userId;
    document.querySelector('#noteModal h2').textContent = 'Edit Note';
    document.getElementById('noteModal').classList.add('active');
}

async function deleteNoteConfirm(noteId) {
    if (confirm('Are you sure you want to delete this note?')) {
        try {
            await api.deleteNote(noteId);
            showNotification('Note deleted successfully', 'success');
            await loadNotes();
        } catch (error) {
            console.error('Error deleting note:', error);
            showNotification('Error deleting note', 'error');
        }
    }
}

// Make functions global
window.loadNotes = loadNotes;
window.openNoteModal = openNoteModal;
window.editNote = editNote;
window.deleteNoteConfirm = deleteNoteConfirm;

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
