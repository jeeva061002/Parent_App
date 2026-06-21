const express = require('express');
const pool = require('../config/db');

const router = express.Router();

router.post('/verify-admission', async (req, res) => {
  const { admissionNumber } = req.body;
  if (!admissionNumber) {
    return res.status(400).json({ success: false, message: 'Admission number is required.' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT student_id as id, name, admission_no FROM students WHERE admission_no = ?',
      [admissionNumber]
    );

    if (rows.length > 0) {
      return res.status(200).json({ success: true, student: rows[0] });
    } else {
      return res.status(404).json({ success: false, message: 'Invalid admission number.' });
    }
  } catch (error) {
    console.error('Verify Admission Error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
});

router.get('/profile/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query(
      'SELECT * FROM students WHERE student_id = ?',
      [id]
    );

    if (rows.length > 0) {
      return res.status(200).json({ success: true, profile: rows[0] });
    } else {
      return res.status(404).json({ success: false, message: 'Student profile not found.' });
    }
  } catch (error) {
    console.error('Get Student Profile Error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
});

module.exports = router;
