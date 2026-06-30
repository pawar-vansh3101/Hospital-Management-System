import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getDoctors, bookAppointment } from "../services/api";

import doctorImage from "../assets/doctor.png";

import {
  Box,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Button,
  Typography,
  Alert,
  Chip,
  Divider,
} from "@mui/material";

import {
  LocalHospital,
  CalendarMonth,
  Verified,
} from "@mui/icons-material";

export default function BookAppointment() {
  const location = useLocation();

  const selectedDoctor = location.state?.doctor;

  const [doctors, setDoctors] = useState([]);

  const [form, setForm] = useState({
    patientName: "",
    doctor: selectedDoctor?.Id || "",
    date: "",
    time: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const res = await getDoctors();
      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (form.patientName.trim().length < 3) {
      setMessageType("error");
      setMessage("Enter patient name.");
      return false;
    }

    if (
      !form.doctor ||
      !form.date ||
      !form.time
    ) {
      setMessageType("error");
      setMessage("Please fill all fields.");
      return false;
    }

    if (form.date < today) {
      setMessageType("error");
      setMessage("Select a future date.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      await bookAppointment(form);

      setMessageType("success");
      setMessage("Appointment Booked Successfully!");

      setForm({
        patientName: "",
        doctor: selectedDoctor?.Id || "",
        date: "",
        time: "",
      });
    } catch (err) {
      setMessageType("error");
      setMessage("Booking Failed");
    }

    setLoading(false);
  };

  const doctorInfo =
    doctors.find(
      (d) => d.Id === Number(form.doctor)
    ) || selectedDoctor;

  return (
    <Box
      sx={{
        background: "#F5F7FB",
        minHeight: "100vh",
        p: 4,
      }}
    >
      <Card
        sx={{
          maxWidth: 1100,
          mx: "auto",
          borderRadius: 4,
        }}
      >
        <CardContent
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 4,
          }}
        >
          {/* Left */}

          <Box>
            <Box
              sx={{
                bgcolor: "#2563EB",
                color: "white",
                borderRadius: 4,
                p: 4,
                textAlign: "center",
              }}
            >
              <img
                src={doctorImage}
                alt="Doctor"
                style={{
                  width: 230,
                  maxWidth: "100%",
                }}
              />

              <Typography
                variant="h4"
                fontWeight="bold"
                mt={2}
              >
                Book Appointment
              </Typography>

              <Typography mt={2}>
                Schedule your visit with our
                experienced doctors.
              </Typography>
            </Box>

            <Card
              sx={{
                mt: 3,
                bgcolor: "#F8FAFC",
              }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                >
                  Why Choose Us?
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography sx={{ mb: 2 }}>
                  <Verified
                    color="success"
                    sx={{ mr: 1 }}
                  />
                  Certified Doctors
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  <CalendarMonth
                    color="primary"
                    sx={{ mr: 1 }}
                  />
                  Easy Online Booking
                </Typography>

                <Typography>
                  <LocalHospital
                    color="error"
                    sx={{ mr: 1 }}
                  />
                  Modern Facilities
                </Typography>
              </CardContent>
            </Card>
          </Box>

          {/* Right */}

          <Box>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              Appointment Form
            </Typography>

            <Typography
              color="text.secondary"
              mb={3}
            >
              Fill the details below.
            </Typography>

            <form onSubmit={handleSubmit}>

              <TextField
                fullWidth
                label="Patient Name"
                name="patientName"
                value={form.patientName}
                onChange={handleChange}
                margin="normal"
              />

              <TextField
                select
                fullWidth
                label="Doctor"
                name="doctor"
                value={form.doctor}
                onChange={handleChange}
                margin="normal"
              >
                {doctors.map((doc) => (
                  <MenuItem
                    key={doc.Id}
                    value={doc.Id}
                  >
                    {doc.Name}
                  </MenuItem>
                ))}
              </TextField>

              {doctorInfo && (
                <Alert
                  severity="info"
                  sx={{ mt: 2 }}
                >
                  <Typography fontWeight="bold">
                    {doctorInfo.Name}
                  </Typography>

                  <Typography>
                    {doctorInfo.Specialization}
                  </Typography>

                  <Chip
                    label={`₹ ${doctorInfo.Fee}`}
                    color="primary"
                    sx={{ mt: 1 }}
                  />
                </Alert>
              )}

              <TextField
                fullWidth
                type="date"
                label="Date"
                name="date"
                value={form.date}
                onChange={handleChange}
                margin="normal"
                InputLabelProps={{
                  shrink: true,
                }}
                inputProps={{
                  min: today,
                }}
              />

              <TextField
                fullWidth
                type="time"
                label="Time"
                name="time"
                value={form.time}
                onChange={handleChange}
                margin="normal"
                InputLabelProps={{
                  shrink: true,
                }}
              />

              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  mt: 3,
                  py: 1.5,
                }}
                disabled={loading}
              >
                {loading
                  ? "Booking..."
                  : "Book Appointment"}
              </Button>

            </form>

            {message && (
              <Alert
                severity={messageType}
                sx={{ mt: 3 }}
              >
                {message}
              </Alert>
            )}

          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}