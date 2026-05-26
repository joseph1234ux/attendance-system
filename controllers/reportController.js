const db = require('../config/db');

exports.getStudentAttendancePercentage = async (req, res) => {
    try {
        const studentId = req.params.id;
        
        const [student] = await db.query('SELECT * FROM students WHERE id = ?', [studentId]);
        if (student.length === 0) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        
        const [result] = await db.query(`
            SELECT 
                COUNT(DISTINCT c.id) as total_classes,
                SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) as present_count,
                SUM(CASE WHEN a.status = 'late' THEN 1 ELSE 0 END) as late_count,
                SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END) as absent_count
            FROM classes c
            LEFT JOIN attendance a ON c.id = a.class_id AND a.student_id = ?
            WHERE c.schedule_date <= CURDATE()
        `, [studentId]);
        
        const total = result[0].total_classes;
        const present = result[0].present_count || 0;
        const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;
        
        res.json({
            success: true,
            data: {
                student: student[0],
                summary: {
                    total_classes: total,
                    present: present,
                    late: result[0].late_count || 0,
                    absent: result[0].absent_count || 0,
                    attendance_percentage: parseFloat(percentage)
                }
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}; 
