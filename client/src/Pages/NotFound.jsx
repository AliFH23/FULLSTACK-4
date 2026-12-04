import { Link } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";

export default function NotFound() {
  return (
    <Box sx={{ textAlign: "center", py: 8 }}>
      <Typography variant="h2" fontWeight={800}>
        404
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
        Page not found
      </Typography>
      <Button variant="contained" component={Link} to="/">
        Back to home
      </Button>
    </Box>
  );
}