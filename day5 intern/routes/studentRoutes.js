import express from 'express';
import Student from '../models/Student.js';

const router = express.Router();

// CREATE student
router.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      message: 'Student created successfully',
      student
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// FIND all students
router.get('/students', async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// FIND one student by ID
router.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    res.status(200).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE student
router.put('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    res.status(200).json({
      message: 'Student updated successfully',
      student
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE student
router.delete('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    res.status(200).json({
      message: 'Student deleted successfully'
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;