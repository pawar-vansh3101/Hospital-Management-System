const { sql } = require("../config/db");

// Get all appointments
exports.getAppointments = async (req, res) => {
  try {
    const result = await sql.query`
      SELECT *
      FROM Appointments
      ORDER BY Id DESC
    `;

    res.json(result.recordset);
  } catch (err) {
    console.error("Error fetching appointments:", err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Book appointment
exports.bookAppointment = async (req, res) => {
  try {
    console.log("Incoming Request:");
    console.log(req.body);

    const {
      patientName,
      doctor,
      date,
      time,
    } = req.body;

    // Validation
    if (!patientName || !doctor || !date || !time) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Insert into SQL Server
    await sql.query`
      INSERT INTO Appointments
      (
        PatientName,
        DoctorId,
        AppointmentDate,
        AppointmentTime
      )
      VALUES
      (
        ${patientName},
        ${doctor},
        ${date},
        ${time}
      )
    `;

    console.log("Appointment inserted successfully.");

    res.status(201).json({
      message: "Appointment booked successfully",
    });

  } catch (err) {

    console.error("================================");
    console.error("Appointment Insert Error");
    console.error(err);
    console.error("================================");

    res.status(500).json({
      message: err.message,
    });
  }
};