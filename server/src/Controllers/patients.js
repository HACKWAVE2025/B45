const express = require("express");
const router = express.Router();

// POST /api/patients/save
router.post("/save", async (req, res) => {
  try {
    const {
      patientName,
      hospitalName,
      age,
      gender,
      analysis,
    } = req.body;

    // Validate required fields
    if (
      !patientName ||
      !hospitalName ||
      !age ||
      !gender ||
      !analysis ||
      !analysis.cellCounts
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Insert into patient_records table
    const query = `
      INSERT INTO patient_records
        (patient_name, age, gender, hospital_name, analysis_result)
      VALUES
        ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const values = [
      patientName,
      parseInt(age, 10),
      gender,
      hospitalName,
      JSON.stringify(analysis),
    ];

    const result = await pool.query(query, values);

    return res.json({
      status: "success",
      message: "Patient record saved",
      record: result.rows[0],
    });
  } catch (err) {
    console.log("Error saving patient record:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
