 const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

/**
 * @swagger
 * /api/attendance:
 *   post:
 *     summary: Mark attendance for a student
 *     tags: [Attendance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_id
 *               - class_id
 *               - attendance_date
 *             properties:
 *               student_id:
 *                 type: integer
 *               class_id:
 *                 type: integer
 *               status:
 *                 type: string
 *                 enum: [present, absent, late]
 *                 default: present
 *               attendance_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Attendance marked successfully
 *       400:
 *         description: Duplicate attendance
 */
router.post('/', attendanceController.markAttendance);

/**
 * @swagger
 * /api/attendance:
 *   get:
 *     summary: Get all attendance records
 *     tags: [Attendance]
 *     responses:
 *       200:
 *         description: List of all attendance records
 */
router.get('/', attendanceController.getAllAttendance);

/**
 * @swagger
 * /api/attendance/student/{studentId}:
 *   get:
 *     summary: Get attendance by student ID
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student attendance records
 */
router.get('/student/:studentId', attendanceController.getAttendanceByStudent);

/**
 * @swagger
 * /api/attendance/class/{classId}:
 *   get:
 *     summary: Get attendance by class ID
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: classId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Class attendance records
 */
router.get('/class/:classId', attendanceController.getAttendanceByClass);

module.exports = router;