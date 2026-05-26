 const express = require('express');
const router = express.Router();
const classController = require('../controllers/classController');

/**
 * @swagger
 * /api/classes:
 *   post:
 *     summary: Create a new class
 *     tags: [Classes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - class_name
 *               - course_code
 *               - lecturer
 *               - schedule_date
 *             properties:
 *               class_name:
 *                 type: string
 *               course_code:
 *                 type: string
 *               lecturer:
 *                 type: string
 *               schedule_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Class created successfully
 *       400:
 *         description: Course code already exists
 */
router.post('/', classController.createClass);

/**
 * @swagger
 * /api/classes:
 *   get:
 *     summary: Get all classes
 *     tags: [Classes]
 *     responses:
 *       200:
 *         description: List of all classes
 */
router.get('/', classController.getAllClasses);

/**
 * @swagger
 * /api/classes/{id}:
 *   get:
 *     summary: Get class by ID
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Class details
 *       404:
 *         description: Class not found
 */
router.get('/:id', classController.getClassById);

/**
 * @swagger
 * /api/classes/{id}:
 *   put:
 *     summary: Update class
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               class_name:
 *                 type: string
 *               course_code:
 *                 type: string
 *               lecturer:
 *                 type: string
 *               schedule_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Class updated successfully
 *       404:
 *         description: Class not found
 */
router.put('/:id', classController.updateClass);

/**
 * @swagger
 * /api/classes/{id}:
 *   delete:
 *     summary: Delete class
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Class deleted successfully
 *       404:
 *         description: Class not found
 */
router.delete('/:id', classController.deleteClass);

module.exports = router;