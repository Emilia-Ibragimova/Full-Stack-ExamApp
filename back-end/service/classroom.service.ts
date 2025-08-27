import { Classroom } from '../model/classroom';
import classroomDB from '../repository/classroom.db';
import { ClassroomInput } from '../types';

const getClassroomById = async ({ id }: { id: number }): Promise<Classroom | null> => {
const classroom = await classroomDB.getClassroomById({ id });
    return classroom;
};

const createClassroom = async ({ name }: ClassroomInput): Promise<Classroom> => {
    const existingClassroom = await classroomDB.getClassroomByName({ name });

    if (existingClassroom) {
        const error = new Error();
        (error as any).code = 'CLASSROOM_EXISTS';
        throw error;
    }


    const newClassroom = new Classroom({ name });
    const classroom = await classroomDB.createClassroom(newClassroom);
    return classroom;
};

const getClassroomByName = async ({ name }: { name: string }): Promise<Classroom | null> => {
    const classroom = await classroomDB.getClassroomByName({ name });
    return classroom;
};

export default {
    getClassroomById,
    createClassroom,
    getClassroomByName
};
