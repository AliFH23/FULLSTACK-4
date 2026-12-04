import { Link } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

export default function Unauthorized() {
  return (
    <Box sx={{ textAlign: "center", py: 8 }}>
      <LockIcon sx={{ fontSize: 80, color: "error.main", mb: 2 }} />
      <Typography variant="h3" fontWeight={700}>
        403
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
        You don't have permission to access this page
      </Typography>
      <Button variant="contained" component={Link} to="/">
        Back to home
      </Button>
    </Box>
  );
}