import { useState } from "react";
import { Link } from "react-router-dom";
import { Box, Paper, Typography, TextField, Button, Alert, MenuItem } from "@mui/material";
import useAuth from "../../Hooks/useAuth";
import { getErrorMessage } from "../../api";

const initialForm = { name: "", email: "", password: "", role: "user" };

export default function Register() {
  const { register } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      const data = await register(form);
      setSuccess(data.message);
      setForm(initialForm);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
      <Paper sx={{ p: 4, width: "100%", maxWidth: 420 }}>
        <Typography variant="h5" fontWeight={700}>
          Create account
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Join ShopHub today
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success} — <Link to="/login">Login</Link>
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField label="Name" name="name" value={form.name} onChange={handleChange} required fullWidth />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            helperText="At least 8 characters, letters and numbers"
            required
            fullWidth
          />
          <TextField
            select
            label="Account type"
            name="role"
            value={form.role}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="user">Customer</MenuItem>
            <MenuItem value="trader">Trader</MenuItem>
          </TextField>
          <Button type="submit" variant="contained" size="large" disabled={submitting}>
            {submitting ? "Creating..." : "Register"}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
          Already have an account? <Link to="/login">Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
}