import { Link, useParams } from "react-router-dom";
import { Box, Typography, Alert, Chip, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import useProducts from "../../Hooks/useProducts";
import useCategories from "../../Hooks/useCategories";
import Loader from "../../Shared/Loader";
import ProductsGrid from "./ProductsGrid";

export default function ProductsCategories() {
  const { name } = useParams();
  const { products, loading, error } = useProducts(name);
  const { categories } = useCategories();

  return (
    <Box>
      <Button component={Link} to="/categories" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        All categories
      </Button>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
        {categories.map((category) => (
          <Chip
            key={category.id}
            label={category.name}
            component={Link}
            to={`/products/category/${category.name}`}
            clickable
            color="primary"
            variant={category.name.toLowerCase() === name.toLowerCase() ? "filled" : "outlined"}
          />
        ))}
      </Box>

      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        {name}
      </Typography>

      {loading ? (
        <Loader text="Loading products..." />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : products.length === 0 ? (
        <Alert severity="info">No products in this category</Alert>
      ) : (
        <ProductsGrid products={products} />
      )}
    </Box>
  );
}