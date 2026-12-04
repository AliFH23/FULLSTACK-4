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
  IconButton,
  Alert,
  Chip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import api, { getErrorMessage } from "../../api";
import useProducts from "../../Hooks/useProducts";
import Loader from "../../Shared/Loader";

export default function AdminProducts() {
  const { products, loading, error, refetch } = useProducts();
  const [message, setMessage] = useState(null);

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setMessage({ type: "success", text: "Product deleted" });
      refetch();
    } catch (err) {
      setMessage({ type: "error", text: getErrorMessage(err) });
    }
  };

  if (loading) return <Loader text="Loading products..." />;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Products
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
              <TableCell>Category</TableCell>
              <TableCell>Trader</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} hover>
                <TableCell>{product.name}</TableCell>
                <TableCell>
                  <Chip label={product.category_name} size="small" variant="outlined" />
                </TableCell>
                <TableCell>{product.created_by_name}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell align="right">${Number(product.price).toFixed(2)}</TableCell>
                <TableCell align="right">
                  <IconButton color="error" onClick={() => deleteProduct(product.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}