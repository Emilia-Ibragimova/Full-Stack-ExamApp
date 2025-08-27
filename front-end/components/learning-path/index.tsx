import TeacherService from '@services/TeacherService';
import { useState } from 'react';
import { User } from '@types';

type Props = {
  teacherId: number;
  learningPath: string;
  readOnly?: boolean;
  loggedInUser?: User;
};

const LearningPath: React.FC<Props> = ({ teacherId, learningPath, readOnly = false, loggedInUser }: Props) => {
  const [currentLearningPath, setCurrentLearningPath] = useState(learningPath);

  const handleLearningPathChange = async (event: { target: { value: string } }) => {
    {
      const newLearningPath = event.target.value;
      
      /* Use TeacherService to update the learning path for the teacher */
      try {
        await TeacherService.updateLearningPath(teacherId, newLearningPath);
        setCurrentLearningPath(newLearningPath);
      } catch (error) {
        console.error('Error updating learning path:', error);
      }
    }
  };


  if (loggedInUser && loggedInUser.role === 'admin') {
      return (
        <select id="learningPath" value={currentLearningPath} onChange={handleLearningPathChange} disabled={readOnly}>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Software development">Software development</option>
          <option value="Cybersecurity">Cybersecurity</option>
        </select>
      );
  }

  return (
    <select className="ml-2 p-1 appearance-none bg-transparent" id="learningPath" value={currentLearningPath} onChange={handleLearningPathChange} disabled={readOnly}>
        <option value="Infrastructure">Infrastructure</option>
        <option value="Software development">Software development</option>
        <option value="Cybersecurity">Cybersecurity</option>
      </select>
  );
};

export default LearningPath;
