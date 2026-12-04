import { Link } from "react-router-dom";
import { Box, Paper, Typography, Button, Chip } from "@mui/material";
import useCategories from "../Hooks/useCategories.js";
import useProducts from "../Hooks/useProducts.js";
import Loader from "../Shared/Loader";
import ProductsGrid from "../Components/Products/ProductsGrid";

export default function Home() {
  const { categories, loading: categoriesLoading } = useCategories();
  const { products, loading: productsLoading } = useProducts();
  const latestProducts = [...products].reverse().slice(0, 4);

  return (
    <Box>
      <Paper
        sx={{
          p: { xs: 4, md: 8 },
          mb: 5,
          color: "white",
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
        }}
      >
        <Typography variant="h3" fontWeight={800} sx={{ mb: 2 }}>
          Everything you need, in one place
        </Typography>
        <Typography sx={{ mb: 4, opacity: 0.9, maxWidth: 520 }}>
          Discover products from trusted traders across many categories.
        </Typography>
        <Button variant="contained" color="secondary" size="large" component={Link} to="/products">
          Shop now
        </Button>
      </Paper>

      <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
        Shop by category
      </Typography>
      {categoriesLoading ? (
        <Loader />
      ) : (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 5 }}>
          {categories.map((category) => (
            <Chip
              key={category.id}
              label={category.name}
              component={Link}
              to={`/products/category/${category.name}`}
              clickable
              color="primary"
              variant="outlined"
            />
          ))}
        </Box>
      )}

      <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
        Latest products
      </Typography>
      {productsLoading ? <Loader /> : <ProductsGrid products={latestProducts} />}
    </Box>
  );
}