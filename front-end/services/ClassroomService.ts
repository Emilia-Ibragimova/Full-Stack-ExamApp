import {Classroom} from '@types';

const getToken = (): string => {
  const loggedInUserString = sessionStorage.getItem('loggedInUser');
  console.log('loggedInUserString:', loggedInUserString);
  return loggedInUserString ? JSON.parse(loggedInUserString).token : '';
};

const createClassroom = (classroom: Classroom) => {
    console.log('Creating classroom:', classroom);
    return fetch(process.env.NEXT_PUBLIC_API_URL + '/classroom', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify(classroom),
    });
};

export default {
    createClassroom,
};