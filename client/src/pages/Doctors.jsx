import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDoctors } from "../services/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Chip,
  TextField,
  Paper,
} from "@mui/material";

export default function Doctors() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await getDoctors();

      console.log("Doctors:", res.data);

      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredDoctors = doctors.filter((doctor) =>
    (doctor.Name || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <Box
      sx={{
        background: "#f5f7fb",
        minHeight: "100vh",
        p: 4,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 3,
          background:
            "linear-gradient(to right,#2563EB,#4F46E5)",
          color: "#fff",
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Doctors
        </Typography>

        <Typography sx={{ mt: 1 }}>
          Find experienced specialists.
        </Typography>
      </Paper>

      <TextField
        fullWidth
        placeholder="Search doctor..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          mb: 4,
          background: "#fff",
        }}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2,1fr)",
            lg: "repeat(3,1fr)",
          },
          gap: 3,
        }}
      >
        {filteredDoctors.map((doctor) => (
          <Card
            key={doctor.Id}
            sx={{
              borderRadius: 3,
              transition: ".3s",
              "&:hover": {
                transform: "translateY(-5px)",
              },
            }}
          >
            <CardContent sx={{ textAlign: "center" }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: "#1976d2",
                  mx: "auto",
                  mb: 2,
                }}
              >
                {doctor.Name?.charAt(0)}
              </Avatar>

              <Typography variant="h5" fontWeight="bold">
                {doctor.Name}
              </Typography>

              <Chip
                sx={{ mt: 2 }}
                color="primary"
                label={doctor.Specialization}
              />

              <Typography sx={{ mt: 2 }}>
                Experience : 10 Years
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  color: "green",
                  fontWeight: "bold",
                  fontSize: 22,
                }}
              >
                ₹ {doctor.Fee}
              </Typography>

              <Button
                fullWidth
                variant="contained"
                sx={{ mt: 3 }}
                onClick={() =>
                  navigate("/book", {
                    state: { doctor },
                  })
                }
              >
                Book Appointment
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>

      {filteredDoctors.length === 0 && (
        <Typography
          align="center"
          sx={{ mt: 4 }}
        >
          No Doctors Found
        </Typography>
      )}
    </Box>
  );
}