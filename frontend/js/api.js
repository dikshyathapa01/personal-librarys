// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';

class API {
    constructor() {
        this.baseURL = API_BASE_URL;
        this.token = localStorage.getItem('token');
    }

    // Set token after login
    setToken(token) {
        this.token = token;
        localStorage.setItem('token', token);
    }

    // Get token
    getToken() {
        return localStorage.getItem('token');
    }

    // Clear token on logout
    clearToken() {
        this.token = null;
        localStorage.removeItem('token');
    }

    // Helper function for API calls
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        // Add token to headers if available
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        try {
            const response = await fetch(url, {
                ...options,
                headers
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || `HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // ============ USER ENDPOINTS ============
    
    // Login
    async login(email, password) {
        return this.request('/users/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    }

    // Sign up
    async signup(name, email, password, phone_number) {
        return this.request('/users', {
            method: 'POST',
            body: JSON.stringify({ name, email, password, phone_number })
        });
    }

    // Get all users
    async getAllUsers() {
        return this.request('/users', {
            method: 'GET'
        });
    }

    // Get single user
    async getUser(userId) {
        return this.request(`/users/${userId}`, {
            method: 'GET'
        });
    }

    // Update user
    async updateUser(userId, data) {
        return this.request(`/users/${userId}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    // Delete user
    async deleteUser(userId) {
        return this.request(`/users/${userId}`, {
            method: 'DELETE'
        });
    }

    // Change password
    async changePassword(currentPassword, newPassword) {
        return this.request('/users/change-password', {
            method: 'PATCH',
            body: JSON.stringify({ currentPassword, newPassword })
        });
    }

    // Update profile
    async updateProfile(formData) {
        return this.request('/users/update-profile', {
            method: 'PATCH',
            headers: {}, // Remove Content-Type to let FormData set it
            body: formData
        });
    }

    // ============ BOOK ENDPOINTS ============
    
    // Get all books
    async getBooks() {
        return this.request('/books', {
            method: 'GET'
        });
    }

    // Get single book
    async getBook(bookId) {
        return this.request(`/books/${bookId}`, {
            method: 'GET'
        });
    }

    // Create book
    async createBook(formData) {
        return this.request('/books', {
            method: 'POST',
            headers: {}, // Remove Content-Type to let FormData set it
            body: formData
        });
    }

    // Delete book
    async deleteBook(bookId) {
        return this.request(`/books/${bookId}`, {
            method: 'DELETE'
        });
    }

    // ============ GENRE ENDPOINTS ============
    
    // Get all genres
    async getGenres() {
        return this.request('/genre', {
            method: 'GET'
        });
    }

    // Get single genre
    async getGenre(genreId) {
        return this.request(`/genre/${genreId}`, {
            method: 'GET'
        });
    }

    // Create genre
    async createGenre(name) {
        return this.request('/genre', {
            method: 'POST',
            body: JSON.stringify({ name })
        });
    }

    // Update genre
    async updateGenre(genreId, name) {
        return this.request(`/genre/${genreId}`, {
            method: 'PUT',
            body: JSON.stringify({ name })
        });
    }

    // Delete genre
    async deleteGenre(genreId) {
        return this.request(`/genre/${genreId}`, {
            method: 'DELETE'
        });
    }

    // ============ NOTE ENDPOINTS ============
    
    // Get all notes
    async getNotes() {
        return this.request('/notes', {
            method: 'GET'
        });
    }

    // Get single note
    async getNote(noteId) {
        return this.request(`/notes/${noteId}`, {
            method: 'GET'
        });
    }

    // Create note
    async createNote(content, userId) {
        return this.request('/notes', {
            method: 'POST',
            body: JSON.stringify({ content, userId })
        });
    }

    // Update note
    async updateNote(noteId, content) {
        return this.request(`/notes/${noteId}`, {
            method: 'PUT',
            body: JSON.stringify({ content })
        });
    }

    // Delete note
    async deleteNote(noteId) {
        return this.request(`/notes/${noteId}`, {
            method: 'DELETE'
        });
    }
}

// Create global API instance
const api = new API();
