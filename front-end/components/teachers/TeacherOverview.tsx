import LearningPath from '@components/learning-path';
import TeacherService from '@services/TeacherService';
import { Teacher, User } from '@types';
import { useEffect, useState } from 'react';

type Props = {
  teachers: Teacher[];
};

const TeacherOverview: React.FC<Props> = ({ teachers }: Props) => {
  const [loggedInUser, setLoggedInUser] = useState<User>(null);



  useEffect(() => {
     const userJson = sessionStorage.getItem('loggedInUser');
    if (userJson) {
      try {
        setLoggedInUser(JSON.parse(userJson));
      } catch (error) {
        console.error('Fout bij parsen van loggedInUser:', error);
        setLoggedInUser(null);
      }
    } else {
      setLoggedInUser(null);
    }
  }, []);

  const isAdmin = loggedInUser?.role === 'admin';
 

  return (
    <>
      <section className="mt-5">
        <table>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col" style={{ paddingLeft: '35px' }}>Learning path</th>
            </tr>
          </thead>
          <tbody>
            {/* Render a row for each teacher containing name and learning path */}
            {/* For question 1.c, you can use the LearningPath component. */}
            {teachers && teachers.length > 0 ? (
              teachers.map((teacher, index) => (
                <tr key={index}>
                  <td>{teacher.user.firstName} {teacher.user.lastName}</td>
                  <td>
                    <LearningPath
                      learningPath={teacher.learningPath}
                      teacherId={teacher.id}
                      readOnly={!isAdmin}
                      loggedInUser={loggedInUser}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2}>No teachers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </>
  );
};

export default TeacherOverview;
function setError(error: any) {
  throw new Error('Function not implemented.');
}

