const { sql } = require("../config/db");

// Get all doctors
exports.getDoctors = async (req, res) => {
  try {
    const result = await sql.query`
      SELECT *
      FROM Doctors
      ORDER BY Id
    `;

    res.json(result.recordset);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};