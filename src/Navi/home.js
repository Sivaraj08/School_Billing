import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  CssBaseline,
  Paper,
  Alert,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";
import home from "./homepic.jpg";

// Firebase configuration
const firebaseConfig = {
  apiKey: "your_api_key",
  authDomain: "your_auth_domain",
  projectId: "your_project_id",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState({
    username: false,
    password: false,
  });
  const [loginError, setLoginError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError({ ...error, [name]: false });
    setLoginError("");
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("User Info:", result.user);
      navigate("/home");
    } catch (error) {
      console.error("Error during Google login:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation for empty fields
    let validationErrors = {};
    if (!formData.username) validationErrors.username = true;
    if (!formData.password) validationErrors.password = true;

    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
      setIsLoading(false);
      return;
    }

    const predefinedUsername = "admin";
    const predefinedPassword = "school@123";

    setTimeout(() => {
      setIsLoading(false);
      if (
        formData.username === predefinedUsername &&
        formData.password === predefinedPassword
      ) {
        alert("Login successful!");

        if (rememberMe) {
          localStorage.setItem("user", JSON.stringify(formData));
        }

        navigate("/home");
      } else {
        setLoginError("Invalid username or password. Please try again.");
      }
    }, 2000);
  };

  return (
    <div
      style={{
        backgroundImage: `url(${home})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
        height: "100vh",
        position: "relative",
        backgroundBlendMode: "luminosity",
      }}
    >
      <Container
        component="main"
        maxWidth="xs"
        sx={{
          position: "absolute",
          left: "15%",
          top: "45%",
          transform: "translateY(-50%)",
        }}
      >
        <CssBaseline />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Paper
            elevation={10}
            sx={{
              padding: 4,
              background: "linear-gradient(135deg, #090979, #00d4ff)",
              borderRadius: "15px",
              opacity: 0.9,
            }}
          >
            <Typography
              component="h1"
              variant="h5"
              sx={{
                color: "#ffffff",
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 2,
                textShadow: "4px 4px 8px rgba(0, 0, 0, 1)",
              }}
            >
              KVS CENTENARY SCHOOL
            </Typography>
            {loginError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {loginError}
              </Alert>
            )}
            <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="username"
                label="Username"
                name="username"
                autoComplete="username"
                autoFocus
                value={formData.username}
                onChange={handleChange}
                error={error.username}
                helperText={error.username && "Username is required"}
                sx={{
                  input: { color: "#000" },
                  label: { color: "#000" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#ffffff",
                    },
                    "&:hover fieldset": {
                      borderColor: "#ffcccb",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#ff6f61",
                    },
                  },
                  background: "rgba(255, 255, 255, 0.8)",
                  borderRadius: "5px",
                }}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                id="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                error={error.password}
                helperText={error.password && "Password is required"}
                sx={{
                  input: { color: "#000" },
                  label: { color: "#000" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#ffffff",
                    },
                    "&:hover fieldset": {
                      borderColor: "#ffcccb",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#ff6f61",
                    },
                  },
                  background: "rgba(255, 255, 255, 0.8)",
                  borderRadius: "5px",
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{ color: "#ffffff" }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    sx={{ color: "#ffffff" }}
                  />
                }
                label="Remember Me"
                sx={{ color: "#ffffff" }}
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 3,
                  mb: 2,
                  backgroundColor: "#ff6f61",
                  color: "#ffffff",
                  fontWeight: "bold",
                  "&:hover": {
                    backgroundColor: "#ff4a40",
                  },
                }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color: "#ffffff" }} />
                ) : (
                  "Login"
                )}
              </Button>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "center",
                  marginTop: 1,
                  color: "#ffffff",
                  textDecoration: "underline",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </Typography>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleGoogleLogin}
                sx={{
                  mt: 2,
                  borderColor: "#ffffff",
                  color: "#ffffff",
                  "&:hover": {
                    borderColor: "#ffcccb",
                  },
                }}
              >
                Login with Google
              </Button>
            </Box>
          </Paper>
        </Box>
      </Container>
    </div>
  );
};

export default Login;
