import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import { Navigate, useNavigate } from "react-router-dom";
import { isDemoAuthenticated, setDemoAuthenticated } from "../demoAuth";

const Login = () => {
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");

  if (isDemoAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = event => {
    event.preventDefault();

    try {
      setDemoAuthenticated(true);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Unable to start demo login session.", error);
      setNotice("Unable to start a login session. Check browser storage and try again.");
    }
  };

  return (
    <Box
      sx={{
        display: "grid",
        placeItems: "center",
        minHeight: "100vh",
        p: 2,
        bgcolor: "background.default"
      }}
    >
      <Paper sx={{ width: "100%", maxWidth: 420, p: 4 }}>
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Shopping Cart
        </Typography>
        <Typography color="text.secondary" mb={2}>
          Sign in to continue to the store
        </Typography>

        <Alert severity="info" sx={{ mb: 3 }}>
          Demo login only: any username and password are accepted. No real
          authentication is connected.
        </Alert>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            required
            fullWidth
            type="text"
            label="Username"
            autoComplete="username"
            sx={{ mb: 2 }}
          />
          <TextField
            required
            fullWidth
            type="password"
            label="Password"
            autoComplete="current-password"
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" fullWidth>
            Sign in
          </Button>
        </Box>

        {notice && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {notice}
          </Alert>
        )}
      </Paper>
    </Box>
  );
};

export default Login;
