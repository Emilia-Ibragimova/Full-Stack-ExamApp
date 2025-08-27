import {Classroom as ClassroomPrisma} from '@prisma/client';

export class Classroom {
  id?: number;
  name: string;

  constructor(classroom: { id?: number; name: string }) {
    this.validate(classroom);

    this.id = classroom.id;
    this.name = classroom.name;
  }

  validate(classroom: {
    name: string;
  }) {
    if (!classroom.name) {
      throw new Error('Classroom name is required');
    }
  }

  equals({id, name}: Classroom) {
    return this.id === id && this.name === name;
  }

  static from({id, name}: ClassroomPrisma) {
    return new Classroom({id, name});
  }
}
