import { Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box, Container } from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import useAuth from "../Hooks/useAuth";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <AppBar position="sticky" elevation={0}>
      <Container>
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <StorefrontIcon />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ color: "inherit", textDecoration: "none", fontWeight: 700 }}
          >
            ShopHub
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Button color="inherit" component={Link} to="/categories">
            Categories
          </Button>
          <Button color="inherit" component={Link} to="/products">
            Products
          </Button>

          {user?.role === "admin" && (
            <Button color="secondary" variant="contained" component={Link} to="/admin">
              Dashboard
            </Button>
          )}

          {user ? (
            <>
              <Typography variant="body2" sx={{ mx: 1, display: { xs: "none", sm: "block" } }}>
                Hi, {user.name}
              </Typography>
              <Button color="inherit" variant="outlined" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">
                Login
              </Button>
              <Button color="secondary" variant="contained" component={Link} to="/register">
                Register
              </Button>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}