import React, { useState, useEffect } from "react";
import { TextField, Button, Stack, Paper } from "@mui/material";

function UserForm({ onSubmit, editingUser, clearEditing }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
    } else {
      setName("");
      setEmail("");
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email });
    setName("");
    setEmail("");
  };

  const handleCancel = () => {
    clearEditing();
    setName("");
    setEmail("");
  };

  return (
    <Paper sx={{ p: 3, mb: 4 }} elevation={3}>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            required
          />
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained" color="primary">
              {editingUser ? "Update User" : "Create User"}
            </Button>
            {editingUser && (
              <Button variant="outlined" color="secondary" onClick={handleCancel}>
                Cancel
              </Button>
            )}
          </Stack>
        </Stack>
      </form>
    </Paper>
  );
}

export default UserForm;
