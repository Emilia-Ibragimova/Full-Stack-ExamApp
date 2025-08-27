/** 
 * @swagger 
 *   components:
 *     schemas:
 *       Classroom:
 *          type: object
 *          properties:
 *            id:
 *              type: number
 *              format: int64
 *            name:
 *              type: string   
 */
import express, { NextFunction, Request, Response } from 'express';
import classroomService from '../service/classroom.service';
import { Classroom } from '@prisma/client';
import { ClassroomInput } from '../types';

const classroomRouter = express.Router();

/**
 * @swagger
 * /classroom/{id}:
 *   get:
 *     summary: Get a classroom by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the classroom
 *         schema:
 *           type: integer
 *           format: int64
 *     responses:
 *       200:
 *         description: A classroom object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Classroom'
 *       404:
 *         description: Classroom not found
 */

classroomRouter.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const classroom = await classroomService.getClassroomById({ id: Number(req.params.id) });
        if (!classroom) {
            return res.status(404).json({ message: 'Classroom not found' });
        }
        res.json(classroom);
    } catch (error) {
        next(error);
    }
});

/**
 * @swagger
 * /classroom:
 *   post:
 *     summary: Create a new classroom
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Classroom'
 *     responses:
 *       201:
 *         description: Classroom created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Classroom'
 *       400:
 *         description: Invalid request
 */

classroomRouter.post('/', async (req: Request, res: Response, next: NextFunction) => {
    console.log("Received classroom input:", req.body);

    try {
        const classroomInput = <ClassroomInput>req.body;
        const response = await classroomService.createClassroom(classroomInput);
        console.log("Created classroom response:", response);

        res.status(201).json({ response });
    } catch (error) {
        if (error.code === 'CLASSROOM_EXISTS') {
            res.status(409).json({
                status: 'error',
                code: 'CLASSROOM_EXISTS',
            });
            console.log(error.message);
        } else {
            next(error); // voor andere errors 
        }
    }
});

/**
 * @swagger
 * /classroom/{name}:
 *   get:
 *     summary: Get a classroom by name
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         description: The name of the classroom
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A classroom object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Classroom'
 *       404:
 *         description: Classroom not found
 */

classroomRouter.get('/:name', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const classroom = await classroomService.getClassroomByName({ name: req.params.name });
        if (!classroom) {
            return res.status(404).json({ message: 'Classroom not found' });
        }
        res.json(classroom);
    } catch (error) {
        next(error);
    }
});

export { classroomRouter };
