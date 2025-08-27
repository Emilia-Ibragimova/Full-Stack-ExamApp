import {Classroom} from '../model/classroom';
import database from '../util/database';

const getClassroomById = async ({id}: {id: number}): Promise<Classroom | null> => {
    try {
        const classroomData = await database.classroom.findUnique({
            where: { id }
        });
        return classroomData ? Classroom.from(classroomData) : null;
    } catch (error) {
        console.error('Error fetching classroom by ID:', error);
        return null;
    }
};

const getClassroomByName = async ({ name }: { name: string }): Promise<Classroom | null> => {
    try {
        const classroomData = await database.classroom.findUnique({
            where: { name }
        });
        return classroomData ? Classroom.from(classroomData) : null;
    } catch (error) {
        console.error('Error fetching classroom by name:', error);
        return null;
    }
};

const createClassroom = async ({ name }: Classroom): Promise<Classroom> => {
    try {
        const classroomPrisma = await database.classroom.create({
            data: { name }
        });
        return Classroom.from(classroomPrisma);
    } catch (error) {
        console.error('Error creating classroom:', error);
        return null;
    }
};

export default {
    getClassroomById,
    createClassroom,
    getClassroomByName
}
