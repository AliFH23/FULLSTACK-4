import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import CategoryIcon from "@mui/icons-material/Category";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import useUsers from "../../Hooks/useUsers";
import useCategories from "../../Hooks/useCategories";
import useProducts from "../../Hooks/useProducts";
import Loader from "../../Shared/Loader";

function StatCard({ title, value, icon, color }) {
  return (
    <Paper sx={{ p: 3, display: "flex", alignItems: "center", gap: 2 }}>
      <Box
        sx={{
          bgcolor: color,
          color: "white",
          width: 56,
          height: 56,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h5" fontWeight={700}>
          {value}
        </Typography>
      </Box>
    </Paper>
  );
}

export default function AdminDashboard() {
  const { users, loading: usersLoading, error: usersError } = useUsers();
  const { categories, loading: categoriesLoading } = useCategories();
  const { products, loading: productsLoading } = useProducts();

  if (usersLoading || categoriesLoading || productsLoading) {
    return <Loader text="Loading dashboard..." />;
  }

  const pendingTraders = users.filter(
    (user) => user.role === "trader" && user.status === "pending"
  ).length;
  const latestProducts = [...products].reverse().slice(0, 5);

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Dashboard
      </Typography>

      {usersError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {usersError}
        </Alert>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
          gap: 3,
          mb: 4,
        }}
      >
        <StatCard title="Users" value={users.length} icon={<PeopleIcon />} color="#3b82f6" />
        <StatCard title="Categories" value={categories.length} icon={<CategoryIcon />} color="#8b5cf6" />
        <StatCard title="Products" value={products.length} icon={<Inventory2Icon />} color="#22c55e" />
        <StatCard title="Pending traders" value={pendingTraders} icon={<HourglassEmptyIcon />} color="#f59e0b" />
      </Box>

      <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
        Latest products
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Trader</TableCell>
              <TableCell align="right">Price</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {latestProducts.map((product) => (
              <TableRow key={product.id} hover>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.category_name}</TableCell>
                <TableCell>{product.created_by_name}</TableCell>
                <TableCell align="right">${Number(product.price).toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}