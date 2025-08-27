import React from 'react';
import { useTranslation } from 'next-i18next';
import Header from '@components/header';
import { useState } from 'react';
import ClassroomService from '@services/ClassroomService';
import { Classroom } from '@types';
import { StatusMessage } from '@types';
import classNames from 'classnames';
import { moveMessagePortToContext } from 'worker_threads';
import error from 'next/error';


const ClassroomForm = () => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const validate = (): boolean => {
    let isValid = true;
    setNameError('');

    if (name.trim() === '') {
      setNameError(t('errors.classroomNameError'));
      isValid = false;
    }

    

    return isValid;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    if (!validate()) {
      return
    }

    const classroom = {name}
    
     try {
      const response = await ClassroomService.createClassroom(classroom);

       if (!response.ok) {
            const errorData = await response.json();

            const translatedError =

                errorData.code === 'CLASSROOM_EXISTS'
                ? t('errors.classroomAlreadyExists')
                : t('general.error');

            setMessage({ type: 'error', text: translatedError });
            return;
        }
        

      const data = await response.json();
      setMessage({
        type: 'success',
        text: t('header.nav.createSuccess', { name: classroom.name, id: data.response.id }),
      });
      setName('');

      console.log('Classroom created successfully:', response);

      
    } catch (error) {
        setMessage({
        type: 'error',
        text: t('header.nav.createError'),
      });
      console.error('Error creating classroom:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
    {message && (
      <div className={`mb-4 text-sm font-medium ${message.type === 'error' ? 'text-red-700' : 'text-green-700'}`}>
        {message.text}
      </div>
      )}
      <label htmlFor="classroomName" className="block mb-2 text-sm font-medium">{t('header.nav.name')}</label>
      <div className="block mb-2 text-sm font-medium">
        <input type="text" id="classroomName" name="classroomName" value={name} onChange={(event) => setName(event.target.value)}
          className="border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue:500 block w-full p-2.5" />
        {nameError && <div className="text-red-800 ">{nameError}</div>}
          </div>
      <div className="row">
         <button 
          className="text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
          type="submit">{t('header.nav.submit')}</button>
        </div>
    </form>
  );
};

export default ClassroomForm;
