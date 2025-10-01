import React, { useState, useEffect } from "react";
import { Container, Typography, Divider, Snackbar, Alert } from "@mui/material";
import { getUsers, createUser, updateUser, deleteUser } from "./route/api.jsx";
import UserForm from "./components/UserForm.jsx";
import UserList from "./components/UserList.jsx";

function App() {
    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const fetchUsers = async () => {
        try {
            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            console.error(err);
            showSnackbar("Failed to fetch users", "error");
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const showSnackbar = (message, severity = "success") => {
        setSnackbar({ open: true, message, severity });
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleSubmit = async (userData) => {
        try {
            if (editingUser) {
                await updateUser(editingUser.id, userData);
                setEditingUser(null);
                showSnackbar("User updated successfully", "success");
            } else {
                await createUser(userData);
                showSnackbar("User created successfully", "success");
            }
            fetchUsers();
        } catch (err) {
            console.error(err);
            showSnackbar(err.response?.data?.detail || "Action failed", "error");
        }
    };

    const handleEdit = (user) => setEditingUser(user);

    const handleDelete = async (id) => {
        try {
            await deleteUser(id);
            fetchUsers();
            showSnackbar("User deleted successfully", "info");
        } catch (err) {
            console.error(err);
            showSnackbar(err.response?.data?.detail || "Delete failed", "error");
        }
    };

    const clearEditing = () => setEditingUser(null);

    return (
        <Container maxWidth="md" sx={{ mt: 5 }}>
            <Typography variant="h3" align="center" gutterBottom color="primary">
                User Management
            </Typography>

            <UserForm
                onSubmit={handleSubmit}
                editingUser={editingUser}
                clearEditing={clearEditing}
            />

            <Divider sx={{ mb: 3 }} />

            <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
}

export default App;
