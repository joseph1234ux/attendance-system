const db = require('../config/db');

exports.markAttendance = async (req, res) => {
    try {
        const { student_id, class_id, status, attendance_date } = req.body;
        
        const [existing] = await db.query(
            'SELECT id FROM attendance WHERE student_id = ? AND class_id = ? AND attendance_date = ?',
            [student_id, class_id, attendance_date]
        );
        
        if (existing.length > 0) {
            return res.status(400).json({ 
                success: false, 
                message: 'Attendance already marked for this student, class, and date' 
            });
        }
        
        const [result] = await db.query(
            'INSERT INTO attendance (student_id, class_id, status, attendance_date) VALUES (?, ?, ?, ?)',
            [student_id, class_id, status || 'present', attendance_date]
        );
        
        const [newAttendance] = await db.query(
            `SELECT a.*, s.full_name, s.matric_no, c.class_name, c.course_code 
             FROM attendance a 
             JOIN students s ON a.student_id = s.id 
             JOIN classes c ON a.class_id = c.id 
             WHERE a.id = ?`,
            [result.insertId]
        );
        
        res.status(201).json({ success: true, data: newAttendance[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getAllAttendance = async (req, res) => {
    try {
        const [attendance] = await db.query(
            `SELECT a.*, s.full_name, s.matric_no, s.department, 
                    c.class_name, c.course_code, c.lecturer
             FROM attendance a 
             JOIN students s ON a.student_id = s.id 
             JOIN classes c ON a.class_id = c.id 
             ORDER BY a.attendance_date DESC`
        );
        res.json({ success: true, count: attendance.length, data: attendance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getAttendanceByStudent = async (req, res) => {
    try {
        const [attendance] = await db.query(
            `SELECT a.*, c.class_name, c.course_code, c.lecturer, c.schedule_date
             FROM attendance a 
             JOIN classes c ON a.class_id = c.id 
             WHERE a.student_id = ?
             ORDER BY a.attendance_date DESC`,
            [req.params.studentId]
        );
        res.json({ success: true, count: attendance.length, data: attendance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getAttendanceByClass = async (req, res) => {
    try {
        const [attendance] = await db.query(
            `SELECT a.*, s.full_name, s.matric_no, s.department
             FROM attendance a 
             JOIN students s ON a.student_id = s.id 
             WHERE a.class_id = ?
             ORDER BY a.attendance_date DESC`,
            [req.params.classId]
        );
        res.json({ success: true, count: attendance.length, data: attendance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}; 
