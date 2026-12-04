import { createTheme } from "@mui/material/styles";

const adminTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#22c55e" },
    secondary: { main: "#38bdf8" },
    background: { default: "#0f172a", paper: "#1e293b" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "'Segoe UI', Roboto, Arial, sans-serif",
    button: { textTransform: "none", fontWeight: 600 },
  },
});

export default adminTheme;