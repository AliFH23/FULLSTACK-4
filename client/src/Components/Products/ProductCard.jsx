import { Card, CardContent, CardMedia, Typography, Chip, Box } from "@mui/material";
import Inventory2Icon from "@mui/icons-material/Inventory2";

export default function ProductCard({ product }) {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "0.2s",
        "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
      }}
    >
      {product.image_url ? (
        <CardMedia component="img" height="180" image={product.image_url} alt={product.name} />
      ) : (
        <Box
          sx={{
            height: 180,
            bgcolor: "grey.100",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Inventory2Icon sx={{ fontSize: 64, color: "grey.400" }} />
        </Box>
      )}

      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <Chip
          label={product.category_name}
          size="small"
          color="primary"
          variant="outlined"
          sx={{ mb: 1, alignSelf: "flex-start" }}
        />
        <Typography variant="h6" fontWeight={600}>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
          {product.description}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6" color="primary" fontWeight={700}>
            ${Number(product.price).toFixed(2)}
          </Typography>
          <Typography
            variant="caption"
            color={product.stock > 0 ? "success.main" : "error.main"}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}