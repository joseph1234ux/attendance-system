const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

/**
 * @swagger
 * /api/reports/student/{id}:
 *   get:
 *     summary: Get student attendance percentage report
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student attendance percentage
 *       404:
 *         description: Student not found
 */
router.get('/student/:id', reportController.getStudentAttendancePercentage);

module.exports = router; 
