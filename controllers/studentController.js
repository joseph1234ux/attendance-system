 const db = require('../config/db');

exports.createStudent = async (req, res) => {
    try {
        const { full_name, email, matric_no, department } = req.body;
        
        const [existing] = await db.query('SELECT id FROM students WHERE email = ? OR matric_no = ?', [email, matric_no]);
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'Email or Matric number already exists' });
        }
        
        const [result] = await db.query(
            'INSERT INTO students (full_name, email, matric_no, department) VALUES (?, ?, ?, ?)',
            [full_name, email, matric_no, department]
        );
        
        const [newStudent] = await db.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
        res.status(201).json({ success: true, data: newStudent[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getAllStudents = async (req, res) => {
    try {
        const [students] = await db.query('SELECT * FROM students ORDER BY created_at DESC');
        res.json({ success: true, count: students.length, data: students });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getStudentById = async (req, res) => {
    try {
        const [student] = await db.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
        if (student.length === 0) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        res.json({ success: true, data: student[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const { full_name, email, matric_no, department } = req.body;
        const [result] = await db.query(
            'UPDATE students SET full_name = ?, email = ?, matric_no = ?, department = ? WHERE id = ?',
            [full_name, email, matric_no, department, req.params.id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        
        const [updated] = await db.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
        res.json({ success: true, data: updated[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM students WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        res.json({ success: true, message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};