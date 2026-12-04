import { Link } from "react-router-dom";
import { Box, Card, CardActionArea, CardContent, Typography, Alert } from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import useCategories from "../../Hooks/useCategories.js";
import Loader from "../../Shared/Loader";

export default function Categories() {
  const { categories, loading, error } = useCategories();

  if (loading) return <Loader text="Loading categories..." />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Categories
      </Typography>

      {categories.length === 0 ? (
        <Alert severity="info">No categories yet</Alert>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          {categories.map((category) => (
            <Card key={category.id}>
              <CardActionArea component={Link} to={`/products/category/${category.name}`}>
                <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                  <Box
                    sx={{
                      bgcolor: "primary.main",
                      color: "white",
                      width: 56,
                      height: 56,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <CategoryIcon />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={600}>
                      {category.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {category.description || "Browse products"}
                    </Typography>
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}