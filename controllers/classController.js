 const db = require('../config/db');

exports.createClass = async (req, res) => {
    try {
        const { class_name, course_code, lecturer, schedule_date } = req.body;
        
        const [existing] = await db.query('SELECT id FROM classes WHERE course_code = ?', [course_code]);
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'Course code already exists' });
        }
        
        const [result] = await db.query(
            'INSERT INTO classes (class_name, course_code, lecturer, schedule_date) VALUES (?, ?, ?, ?)',
            [class_name, course_code, lecturer, schedule_date]
        );
        
        const [newClass] = await db.query('SELECT * FROM classes WHERE id = ?', [result.insertId]);
        res.status(201).json({ success: true, data: newClass[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getAllClasses = async (req, res) => {
    try {
        const [classes] = await db.query('SELECT * FROM classes ORDER BY schedule_date DESC');
        res.json({ success: true, count: classes.length, data: classes });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getClassById = async (req, res) => {
    try {
        const [classData] = await db.query('SELECT * FROM classes WHERE id = ?', [req.params.id]);
        if (classData.length === 0) {
            return res.status(404).json({ success: false, message: 'Class not found' });
        }
        res.json({ success: true, data: classData[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateClass = async (req, res) => {
    try {
        const { class_name, course_code, lecturer, schedule_date } = req.body;
        const [result] = await db.query(
            'UPDATE classes SET class_name = ?, course_code = ?, lecturer = ?, schedule_date = ? WHERE id = ?',
            [class_name, course_code, lecturer, schedule_date, req.params.id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Class not found' });
        }
        
        const [updated] = await db.query('SELECT * FROM classes WHERE id = ?', [req.params.id]);
        res.json({ success: true, data: updated[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteClass = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM classes WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Class not found' });
        }
        res.json({ success: true, message: 'Class deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};