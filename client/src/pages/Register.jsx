import { useState } from "react";
import { registerUser } from "../services/api";
import { Link } from "react-router-dom";

import loginBg from "../assets/login-bg.jpg";
import hospitalLogo from "../assets/hospital-logo.png";

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  Avatar,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Lock,
} from "@mui/icons-material";

import MuiLink from "@mui/material/Link";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (form.name.trim().length < 3) {
      setMessageType("error");
      setMessage("Name must be at least 3 characters");
      return false;
    }

    if (!form.email.includes("@")) {
      setMessageType("error");
      setMessage("Please enter a valid email");
      return false;
    }

    if (form.password.length < 6) {
      setMessageType("error");
      setMessage("Password must be at least 6 characters");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await registerUser(form);

      setMessageType("success");
      setMessage(res.data.message);

      setForm({
        name: "",
        email: "",
        password: "",
      });

    } catch (err) {
      setMessageType("error");
      setMessage(
        err.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(15,108,189,.72), rgba(15,108,189,.72)), url(${loginBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Card
        sx={{
          width: 470,
          borderRadius: 5,
          backdropFilter: "blur(15px)",
          background: "rgba(255,255,255,.92)",
          boxShadow: "0 25px 60px rgba(0,0,0,.25)",
        }}
      >
        <CardContent sx={{ p: 5 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <Avatar
              src={hospitalLogo}
              sx={{
                width: 90,
                height: 90,
                bgcolor: "white",
              }}
            />
          </Box>

          <Typography
            variant="h4"
            fontWeight="bold"
            align="center"
          >
            Create Account
          </Typography>

          <Typography
            align="center"
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            Join MedCare Hospital Management
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="primary" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email color="primary" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock color="primary" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowPassword(!showPassword)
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

            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{
                mt: 4,
                py: 1.5,
                fontSize: 17,
                borderRadius: 3,
                textTransform: "none",
                fontWeight: "bold",
              }}
            >
              Create Account
            </Button>

            <Box sx={{ textAlign: "center", mt: 3 }}>
              <Typography variant="body2">
                Already have an account?{" "}
                <MuiLink
                  component={Link}
                  to="/login"
                  underline="hover"
                  fontWeight="bold"
                >
                  Login
                </MuiLink>
              </Typography>
            </Box>
          </form>

          {message && (
            <Alert
              severity={messageType}
              sx={{ mt: 3 }}
            >
              {message}
            </Alert>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}