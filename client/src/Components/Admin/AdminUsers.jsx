import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  IconButton,
  Alert,
  Stack,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import api, { getErrorMessage } from "../../api";
import useUsers from "../../Hooks/useUsers";
import useAuth from "../../Hooks/useAuth";
import Loader from "../../Shared/Loader";

const statusColors = { approved: "success", pending: "warning", rejected: "error" };

export default function AdminUsers() {
  const { users, loading, error, refetch } = useUsers();
  const { user: currentUser } = useAuth();
  const [message, setMessage] = useState(null);

  const changeStatus = async (id, newStatus) => {
    try {
      await api.patch(`/users/${id}/status`, { newStatus });
      setMessage({ type: "success", text: `Status changed to ${newStatus}` });
      refetch();
    } catch (err) {
      setMessage({ type: "error", text: getErrorMessage(err) });
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      setMessage({ type: "success", text: "User deleted" });
      refetch();
    } catch (err) {
      setMessage({ type: "error", text: getErrorMessage(err) });
    }
  };

  if (loading) return <Loader text="Loading users..." />;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Users
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {message && (
        <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} hover>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Chip label={user.role} size="small" variant="outlined" />
                </TableCell>
                <TableCell>
                  <Chip label={user.status} size="small" color={statusColors[user.status]} />
                </TableCell>
                <TableCell align="right">
                  {user.id !== currentUser.id && (
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      {user.status !== "approved" && (
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          onClick={() => changeStatus(user.id, "approved")}
                        >
                          Approve
                        </Button>
                      )}
                      {user.status !== "rejected" && (
                        <Button
                          size="small"
                          variant="outlined"
                          color="warning"
                          onClick={() => changeStatus(user.id, "rejected")}
                        >
                          Reject
                        </Button>
                      )}
                      <IconButton color="error" onClick={() => deleteUser(user.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}