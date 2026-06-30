import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

import loginBg from "../assets/login-bg.jpg";
import hospitalLogo from "../assets/hospital-logo.png";

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
  Alert,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import MuiLink from "@mui/material/Link";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const res = await loginUser(form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      setMessage("Login Successful");

      setTimeout(() => {
        navigate("/home");
      }, 1000);
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `linear-gradient(rgba(37,99,235,.7),rgba(37,99,235,.7)),url(${loginBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        p: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card
          sx={{
            width: 430,
            borderRadius: 5,
            background: "rgba(255,255,255,.18)",
            backdropFilter: "blur(15px)",
            border: "1px solid rgba(255,255,255,.3)",
            boxShadow: "0 15px 40px rgba(0,0,0,.25)",
          }}
        >
          <CardContent sx={{ p: 5 }}>
            <Box textAlign="center" mb={3}>
              <img
                src={hospitalLogo}
                alt="logo"
                width={80}
              />

              <Typography
                variant="h3"
                fontWeight="bold"
                color="white"
                mt={2}
              >
                Welcome Back
              </Typography>

              <Typography color="#E3F2FD">
                Sign in to MedCare Portal
              </Typography>
            </Box>

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                name="email"
                label="Email Address"
                type="email"
                margin="normal"
                value={form.email}
                onChange={handleChange}
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    bgcolor: "#fff",
                    borderRadius: 3,
                  },
                }}
              />

              <TextField
                fullWidth
                name="password"
                label="Password"
                margin="normal"
                value={form.password}
                onChange={handleChange}
                variant="outlined"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                sx={{
                  "& .MuiOutlinedInput-root": {
                    bgcolor: "#fff",
                    borderRadius: 3,
                  },
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowPassword(
                            !showPassword
                          )
                        }
                      >
                        {showPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <FormControlLabel
                control={<Checkbox />}
                label={
                  <Typography color="white">
                    Remember Me
                  </Typography>
                }
                sx={{ mt: 1 }}
              />

              <Button
                fullWidth
                variant="contained"
                type="submit"
                disabled={loading}
                sx={{
                  mt: 3,
                  py: 1.5,
                  borderRadius: 3,
                  fontWeight: "bold",
                  fontSize: 17,
                  background:
                    "linear-gradient(90deg,#2563EB,#0EA5E9)",
                }}
              >
                {loading
                  ? "Signing In..."
                  : "Login"}
              </Button>

              <Box textAlign="center" mt={3}>
                <Typography color="white">
                  Don't have an account?{" "}
                  <MuiLink
                    component={Link}
                    to="/register"
                    underline="hover"
                    sx={{
                      color: "#fff",
                      fontWeight: "bold",
                    }}
                  >
                    Register
                  </MuiLink>
                </Typography>
              </Box>
            </form>

            {message && (
              <Alert
                severity={
                  message ===
                  "Login Successful"
                    ? "success"
                    : "error"
                }
                sx={{
                  mt: 3,
                  borderRadius: 2,
                }}
              >
                {message}
              </Alert>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
}