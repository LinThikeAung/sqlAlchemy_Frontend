import React from "react";
import { Stack, Paper, Box, Typography, Button } from "@mui/material";

function UserList({ users, onEdit, onDelete }) {
  return (
    <Stack spacing={2}>
      {users.map((user) => (
        <Paper
          key={user.id}
          sx={{
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          elevation={1}
        >
          <Box>
            <Typography>
              {user.id}. {user.name} ({user.email})
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              variant="outlined"
              color="warning"
              size="small"
              onClick={() => onEdit(user)}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => onDelete(user.id)}
            >
              Delete
            </Button>
          </Stack>
        </Paper>
      ))}
    </Stack>
  );
}

export default UserList;
