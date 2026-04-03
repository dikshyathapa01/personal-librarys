// Profile Management

let currentUser = null;

async function loadProfile() {
    try {
        const userId = currentUserId;
        if (!userId) {
            showNotification('User ID not found', 'error');
            return;
        }

        currentUser = await api.getUser(userId);

        if (!currentUser) {
            showNotification('Could not load profile', 'error');
            return;
        }

        // Display profile information
        const profileInfo = document.getElementById('profileInfo');
        profileInfo.innerHTML = `
            <p class="profile-value">
                <span class="profile-label">Name</span>
                ${escape(currentUser.name)}
            </p>
            <p class="profile-value">
                <span class="profile-label">Email</span>
                ${escape(currentUser.email)}
            </p>
            <p class="profile-value">
                <span class="profile-label">Phone</span>
                ${currentUser.phone_number ? escape(currentUser.phone_number) : 'Not provided'}
            </p>
            <p class="profile-value" style="font-size: 0.85rem; color: var(--gray);">
                <span class="profile-label">Member Since</span>
                ${formatDate(currentUser.createdAt)}
            </p>
        `;

        // Fill form with current data
        document.getElementById('profileName').value = currentUser.name || '';
        document.getElementById('profileEmail').value = currentUser.email || '';
        document.getElementById('profilePhone').value = currentUser.phone_number || '';

        // Clear password fields
        document.getElementById('currentPassword').value = '';
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmPassword').value = '';

    } catch (error) {
        console.error('Error loading profile:', error);
        showNotification('Error loading profile', 'error');
    }
}

async function handleProfileSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('profileName').value;
    const phone_number = document.getElementById('profilePhone').value;
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!name) {
        showNotification('Name is required', 'error');
        return;
    }

    try {
        // Update basic info
        if (name !== currentUser.name || phone_number !== currentUser.phone_number) {
            await api.updateUser(currentUserId, {
                name: name,
                phone_number: phone_number
            });
            showNotification('Profile updated successfully', 'success');
        }

        // Change password if provided
        if (currentPassword && newPassword) {
            if (newPassword !== confirmPassword) {
                showNotification('New passwords do not match', 'error');
                return;
            }

            if (newPassword.length < 6) {
                showNotification('New password must be at least 6 characters', 'error');
                return;
            }

            await api.changePassword(currentPassword, newPassword);
            showNotification('Password changed successfully', 'success');

            // Clear password fields
            document.getElementById('currentPassword').value = '';
            document.getElementById('newPassword').value = '';
            document.getElementById('confirmPassword').value = '';
        }

        // Reload profile
        await loadProfile();

    } catch (error) {
        console.error('Error updating profile:', error);
        showNotification(error.message || 'Error updating profile', 'error');
    }
}

// Make functions global
window.loadProfile = loadProfile;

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
