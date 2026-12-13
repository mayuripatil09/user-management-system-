
const API_URL = "http://localhost:8080/api/users";

// Get HTML elements
const userForm = document.getElementById("userForm");
const userId = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phoneNumber");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const userTableBody = document.getElementById("userTableBody");

const totalUsers = document.getElementById("totalUsers");
const registeredUsers = document.getElementById("registeredUsers");

const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");

// All three views
const views = {
    dashboard: document.getElementById("dashboard-view"),
    "add-user": document.getElementById("add-user-view"),
    "manage-users": document.getElementById("manage-users-view")
};

// Sidebar navigation links
const menuItems = document.querySelectorAll(".menu-item");

// Switch between dashboard views
function showView(viewName) {

    // Hide all views
    Object.values(views).forEach(view => {
        view.hidden = true;
    });

    // Show selected view
    if (views[viewName]) {
        views[viewName].hidden = false;
    }

    // Highlight the correct sidebar item
    menuItems.forEach(item => {
        const activeView = viewName === "add-user" && userId.value
            ? "manage-users"
            : viewName;

        item.classList.toggle(
            "active",
            item.dataset.view === activeView
        );
    });

    // Update page heading
    const pageDetails = {
        dashboard: {
            title: "Dashboard",
            subtitle: "Welcome! Manage your users in one place."
        },
        "add-user": {
            title: "Add User",
            subtitle: "Register a new user in your system."
        },
        "manage-users": {
            title: "Manage Users",
            subtitle: "View, edit and delete registered users."
        }
    };

    pageTitle.textContent = pageDetails[viewName].title;
    pageSubtitle.textContent = pageDetails[viewName].subtitle;

    // Start at the top of the selected view
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Sidebar click events
menuItems.forEach(item => {
    item.addEventListener("click", function (event) {
        event.preventDefault();

        const selectedView = this.dataset.view;

        // Clear previous edit state when opening Add User
        if (selectedView === "add-user") {
            resetForm();
        }

        showView(selectedView);
    });
});

// Load users when page opens
document.addEventListener("DOMContentLoaded", function () {
    showView("dashboard");
    loadUsers();
});

// Fetch all users
async function loadUsers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        displayUsers(users);
        updateStatistics(users.length);

    } catch (error) {
        console.error("Error loading users:", error);
        alert("Unable to load users. Please check the backend.");
    }
}

// Display users in table
function displayUsers(users) {
    userTableBody.innerHTML = "";

    if (users.length === 0) {
        userTableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;">
                    No users found.
                </td>
            </tr>
        `;
        return;
    }

    users.forEach(user => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${user.id}</td>
            <td>${escapeHTML(user.name)}</td>
            <td>${escapeHTML(user.email)}</td>
            <td>${escapeHTML(user.phoneNumber)}</td>
            <td>
                <button class="action-btn edit-btn"
                    onclick="editUser(${user.id})" title="Edit">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>

                <button class="action-btn delete-btn"
                    onclick="deleteUser(${user.id})" title="Delete">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;

        userTableBody.appendChild(row);
    });
}

// Escape user-provided text before inserting it into HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Update dashboard statistics
function updateStatistics(count) {
    totalUsers.textContent = count;
    registeredUsers.textContent = count;
}

// Add or update user
userForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const user = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phoneNumber: phoneInput.value.trim()
    };

    // Name validation
    if (user.name.length < 2) {
        alert("Name must contain at least 2 characters.");
        return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(user.phoneNumber)) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    const id = userId.value;
    const isEditing = Boolean(id);

    const url = isEditing ? `${API_URL}/${id}` : API_URL;
    const method = isEditing ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        // Handle backend errors
        if (!response.ok) {
            const errorText = await response.text();

            let errorMessage = "Unable to save user";

            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.message || errorMessage;
            } catch {
                errorMessage = errorText || errorMessage;
            }

            throw new Error(errorMessage);
        }

        alert(
            isEditing
                ? "User updated successfully!"
                : "User added successfully!"
        );

        resetForm();
        await loadUsers();

        // Redirect based on the action
        if (isEditing) {
            showView("manage-users");
        } else {
            showView("dashboard");
        }

    } catch (error) {
        console.error("Error saving user:", error);
        alert(error.message);
    }
});

// Edit user
async function editUser(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Unable to fetch user details");
        }

        const user = await response.json();

        userId.value = user.id;
        nameInput.value = user.name;
        emailInput.value = user.email;
        phoneInput.value = user.phoneNumber;

        formTitle.textContent = "Edit User";
        formSubtitle.textContent =
            "Update the selected user's information.";

        submitBtn.innerHTML =
            '<i class="fa-solid fa-floppy-disk"></i> Update User';

        showView("add-user");

        pageTitle.textContent = "Edit User";
        pageSubtitle.textContent =
            "Modify the user's details below.";

    } catch (error) {
        console.error("Error editing user:", error);
        alert(error.message);
    }
}

// Delete user
async function deleteUser(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete user");
        }

        alert("User deleted successfully!");

        await loadUsers();

        // Stay on Manage Users view
        showView("manage-users");

    } catch (error) {
        console.error("Error deleting user:", error);
        alert(error.message);
    }
}

// Reset form
function resetForm() {
    userForm.reset();
    userId.value = "";

    formTitle.textContent = "Add New User";
    formSubtitle.textContent =
        "Enter the details to register a new user.";

    submitBtn.innerHTML =
        '<i class="fa-solid fa-plus"></i> Add User';
}

// Reset button
resetBtn.addEventListener("click", resetForm);
