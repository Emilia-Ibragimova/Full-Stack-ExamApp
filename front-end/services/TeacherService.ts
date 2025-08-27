const getToken = (): string => {
  const loggedInUserString = sessionStorage.getItem('loggedInUser');
  return loggedInUserString ? JSON.parse(loggedInUserString).token : '';
};

const getAllTeachers = () => {
  /*
    Call the back-end API on the route /teachers to get all teachers.
    You will need to implement that route in the back-end.
  */
 console.log("Fetching all teachers" );
 return fetch(process.env.NEXT_PUBLIC_API_URL + "/teachers", {
   method: "GET",
   headers: {
     "Content-Type": "application/json",
     "Authorization": `Bearer ${getToken()}`
   },
 })
   .then((response) => {
     if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
   })
   .catch((error) => {
     console.error("Error fetching teachers:", error);
     return { error: "Failed to fetch teachers" };
   });
};

const updateLearningPath = (teacherId: number, learningPath: string) => {
  /*
    Call the back-end API on the route /teachers/:id/learningpath to update the learning path for the teacher.
    You will need to implement that route in the back-end.
  */
  return fetch(`${process.env.NEXT_PUBLIC_API_URL}/teachers/${teacherId}/learningpath?learningPath=${encodeURIComponent(learningPath)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .catch((error) => {
      console.error('Error updating learning path:', error);
      return { error: 'Failed to update learning path' };
    });
};

const TeacherService = {
  getAllTeachers,
  updateLearningPath,
};

export default TeacherService;
