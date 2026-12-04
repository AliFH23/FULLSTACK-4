import { Box, Typography, Alert } from "@mui/material";
import useProducts from "../../Hooks/useProducts";
import Loader from "../../Shared/Loader";
import ProductsGrid from "./ProductsGrid.jsx";

export default function Products() {
  const { products, loading, error } = useProducts();

  if (loading) return <Loader text="Loading products..." />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        All Products
      </Typography>
      {products.length === 0 ? (
        <Alert severity="info">No products yet</Alert>
      ) : (
        <ProductsGrid products={products} />
      )}
    </Box>
  );
}