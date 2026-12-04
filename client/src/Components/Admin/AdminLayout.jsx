import { Outlet } from "react-router-dom";
import { Box, ThemeProvider, CssBaseline } from "@mui/material";
import adminTheme from "../../Theme/adminTheme";
import Sidebar from "../../Shared/Sidebar";

export default function AdminLayout() {
  return (
    <ThemeProvider theme={adminTheme}>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />
        <Box component="main" sx={{ flex: 1, p: 4 }}>
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
}