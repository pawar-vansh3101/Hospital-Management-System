import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import doctorImage from "../assets/doctor.png";

import { getDoctors, getAppointments } from "../services/api";

import {
  Box,
  Paper,
  Typography,
  Card,
  CardContent,
  Avatar,
  Button,
  Divider,
} from "@mui/material";

import {
  LocalHospital,
  CalendarMonth,
  CheckCircle,
  Person,
  ArrowForward,
} from "@mui/icons-material";

export default function Home() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const doctorRes = await getDoctors();
      const appointmentRes = await getAppointments();

      setDoctors(doctorRes.data || []);
      setAppointments(appointmentRes.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const cards = [
    {
      title: "Doctors",
      value: doctors.length,
      subtitle: "Available Specialists",
      icon: <LocalHospital />,
      color: "#2563EB",
      change: "+12%",
    },
    {
      title: "Appointments",
      value: appointments.length,
      subtitle: "Total Bookings",
      icon: <CalendarMonth />,
      color: "#10B981",
      change: "+28%",
    },
    {
      title: "System Status",
      value: 100,
      subtitle: "Server Uptime",
      icon: <CheckCircle />,
      color: "#F59E0B",
      change: "Online",
    },
  ];

  return (
    <Box
      sx={{
        background: "#F8FAFC",
        minHeight: "100vh",
      }}
    >
      {/* HERO SECTION */}

      <Paper
        elevation={0}
        sx={{
          borderRadius: 5,
          p: { xs: 4, md: 6 },
          mb: 4,
          overflow: "hidden",
          background:
            "linear-gradient(135deg,#2563EB,#3B82F6)",
          color: "white",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1.2fr 0.8fr",
            },
            alignItems: "center",
            gap: 4,
          }}
        >
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h3"
              fontWeight="bold"
            >
              Welcome Back 👋
            </Typography>

            <Typography
              variant="h5"
              sx={{
                mt: 2,
                fontWeight: 500,
              }}
            >
              Hospital Management Dashboard
            </Typography>

            <Typography
              sx={{
                mt: 2,
                maxWidth: 550,
                opacity: 0.9,
                lineHeight: 1.8,
              }}
            >
              Manage doctors, appointments,
              patient records and hospital
              activities from one modern
              dashboard.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 2,
                mt: 4,
                flexWrap: "wrap",
              }}
            >
              <Button
                component={Link}
                to="/book"
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  bgcolor: "white",
                  color: "#2563EB",
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  fontWeight: "bold",
                  "&:hover": {
                    bgcolor: "#F1F5F9",
                  },
                }}
              >
                Book Appointment
              </Button>

              <Button
                component={Link}
                to="/doctors"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "white",
                  color: "white",
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  "&:hover": {
                    borderColor: "white",
                    bgcolor: "rgba(255,255,255,.12)",
                  },
                }}
              >
                View Doctors
              </Button>
            </Box>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Box
              component="img"
              src={doctorImage}
              alt="Doctor"
              sx={{
                width: "100%",
                maxWidth: 430,
                display: "block",
                mx: "auto",
              }}
            />
          </motion.div>
        </Box>
      </Paper>

      {/* STATISTICS */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2,1fr)",
            lg: "repeat(3,1fr)",
          },
          gap: 3,
          mb: 5,
        }}
      >
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            transition={{
              duration: 0.25,
            }}
          >
            <Card
              sx={{
                borderRadius: 5,
                overflow: "hidden",
                boxShadow:
                  "0 12px 35px rgba(0,0,0,.08)",
                transition: ".35s",
                height: "100%",
              }}
            >
              <Box
                sx={{
                  height: 8,
                  bgcolor: card.color,
                }}
              />

              <CardContent sx={{ p: 4 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: card.color,
                      width: 62,
                      height: 62,
                    }}
                  >
                    {card.icon}
                  </Avatar>

                  <Typography
                    sx={{
                      color: "#10B981",
                      fontWeight: "bold",
                      fontSize: 18,
                    }}
                  >
                    {card.change}
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    mt: 3,
                    color: "text.secondary",
                  }}
                >
                  {card.title}
                </Typography>

               <Typography
  variant="h3"
  fontWeight="bold"
>
  {card.title === "System Status"
    ? "100%"
    : Number(card.value)}
</Typography>
                <Typography
                  color="text.secondary"
                >
                  {card.subtitle}
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </Box>

      {/* PART 2 STARTS HERE */}

      {/* Bottom Section */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "2fr 1fr",
          },
          gap: 3,
        }}
      >
        {/* Recent Appointments */}

        <Paper
          sx={{
            p: 4,
            borderRadius: 5,
            boxShadow: "0 10px 30px rgba(0,0,0,.08)",
          }}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
          >
            Recent Appointments
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Latest patient bookings
          </Typography>

          <Divider sx={{ mb: 3 }} />

          {appointments.length === 0 ? (
            <Box
              sx={{
                py: 6,
                textAlign: "center",
              }}
            >
              <Typography color="text.secondary">
                No appointments available.
              </Typography>
            </Box>
          ) : (
            appointments.slice(0, 5).map((a, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                  p: 2,
                  borderRadius: 3,
                  transition: ".3s",

                  "&:hover": {
                    bgcolor: "#F8FAFC",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: "#2563EB",
                      width: 48,
                      height: 48,
                    }}
                  >
                    {(a.PatientName || a.patientName)
                      ?.charAt(0)
                      ?.toUpperCase()}
                  </Avatar>

                  <Box>
                    <Typography fontWeight="bold">
                      {a.PatientName || a.patientName}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Doctor ID :
                      {" "}
                      {a.DoctorId || a.doctor}
                    </Typography>
                  </Box>
                </Box>

                <Box textAlign="right">
                  <Typography fontWeight="bold">
                    {new Date(
                      a.AppointmentDate || a.date
                    ).toLocaleDateString()}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {a.AppointmentTime || a.time}
                  </Typography>
                </Box>
              </Box>
            ))
          )}
        </Paper>

        {/* Right Side */}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {/* Quick Actions */}

          <Paper
            sx={{
              p: 4,
              borderRadius: 5,
              boxShadow:
                "0 10px 30px rgba(0,0,0,.08)",
            }}
          >
            <Typography
              variant="h5"
              fontWeight="bold"
              gutterBottom
            >
              Quick Actions
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Button
              component={Link}
              to="/book"
              fullWidth
              variant="contained"
              size="large"
              sx={{
                mb: 2,
                borderRadius: 3,
                py: 1.5,
              }}
            >
              Book Appointment
            </Button>

            <Button
              component={Link}
              to="/appointments"
              fullWidth
              variant="contained"
              color="success"
              size="large"
              sx={{
                mb: 2,
                borderRadius: 3,
                py: 1.5,
              }}
            >
              View Appointments
            </Button>

            <Button
              component={Link}
              to="/doctors"
              fullWidth
              variant="outlined"
              size="large"
              sx={{
                borderRadius: 3,
                py: 1.5,
              }}
            >
              View Doctors
            </Button>
          </Paper>

          {/* Analytics */}

          <Paper
            sx={{
              p: 4,
              borderRadius: 5,
              boxShadow:
                "0 10px 30px rgba(0,0,0,.08)",
            }}
          >
            <Typography
              variant="h5"
              fontWeight="bold"
            >
              Hospital Status
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography>
                Doctors
              </Typography>

              <Typography fontWeight="bold">
                {doctors.length}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography>
                Appointments
              </Typography>

              <Typography fontWeight="bold">
                {appointments.length}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Typography>
                System
              </Typography>

              <Typography
                color="success.main"
                fontWeight="bold"
              >
                Online
              </Typography>
            </Box>
          </Paper>
        </Box>
      </Box>

    </Box>
  );
}