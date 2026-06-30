import { useEffect, useState } from "react";
import { getAppointments, getDoctors } from "../services/api";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  Avatar,
  TextField,
  Box,
} from "@mui/material";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const app = await getAppointments();
      const doc = await getDoctors();

      console.log(doc.data); // check doctor data

      setAppointments(app.data);
      setDoctors(doc.data);
    } catch (err) {
      console.log(err);
    }
  };

  const getDoctorName = (doctorId) => {
    const doctor = doctors.find(
      (d) => Number(d.Id) === Number(doctorId)
    );

    return doctor ? doctor.Name : "Unknown";
  };

  const filteredAppointments = appointments.filter((a) => {
    const patient = (a.PatientName || "").toLowerCase();

    const doctor = getDoctorName(a.DoctorId).toLowerCase();

    return (
      patient.includes(search.toLowerCase()) ||
      doctor.includes(search.toLowerCase())
    );
  });

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Appointments
      </Typography>

      <TextField
        fullWidth
        placeholder="Search Patient / Doctor"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>
              <TableCell><b>Patient</b></TableCell>
              <TableCell><b>Doctor</b></TableCell>
              <TableCell><b>Date</b></TableCell>
              <TableCell><b>Time</b></TableCell>
              <TableCell><b>Status</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>

            {filteredAppointments.map((a) => (

              <TableRow key={a.Id}>

                <TableCell>

                  <Box
                    display="flex"
                    alignItems="center"
                    gap={2}
                  >

                    <Avatar>
                      {a.PatientName?.charAt(0).toUpperCase()}
                    </Avatar>

                    {a.PatientName}

                  </Box>

                </TableCell>

                <TableCell>
                  {getDoctorName(a.DoctorId)}
                </TableCell>

                <TableCell>
                  {new Date(
                    a.AppointmentDate
                  ).toLocaleDateString()}
                </TableCell>

                <TableCell>
                  {a.AppointmentTime}
                </TableCell>

                <TableCell>

                  <Chip
                    color="success"
                    label="Confirmed"
                  />

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>
      </TableContainer>
    </Box>
  );
}