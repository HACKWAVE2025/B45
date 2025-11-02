const pool = require("../database/db.js");

const hospitals = async (req, res) => {
  try {
    const response = await pool.query("SELECT * FROM hospital");
    // console.log(response)
    return res.status(200).json(response.rows);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

const analyse=async (req, res) => {
  try {
    const { assistant_id, patient_id, analysis_report } = req.body;   
    const response = await pool.query(
      "INSERT INTO analysis (assistant_id, patient_id, analysis_report) VALUES ($1, $2, $3) RETURNING *",
      [assistant_id, patient_id, analysis_report]
    );
    return res.status(201).json({ message: "Analysis report saved", data: response.rows[0] });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  } 
}

module.exports = { hospitals };
