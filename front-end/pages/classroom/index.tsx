import Head from 'next/head';
import Header from '@components/header';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import React, { useEffect, useState } from 'react';
import { User } from '@types';
import ClassroomForm from '@components/classroom/ClassroomForm'; 

const ClassroomPage = () => {
  const { t } = useTranslation();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = sessionStorage.getItem('loggedInUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);
  return (
    <>
      <Head>
        <title>Add Classroom</title>
      </Head>

      <Header />
        <main className="p-6 min-h-screen flex flex-col items-center">
        {isLoading ? (
            <p>{t('loading')}</p>
        ) : !user || user.role !== 'admin' ? (
            <p className="text-red-500">{t('errors.noAccess')}</p>
        ) : (
            <>
            <h1 className="text-2xl mb-4">{t('header.nav.classrooms')}</h1>
            <ClassroomForm />
            </>
        )}
        </main>
    </>
  );
};

export const getServerSideProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? 'en', ['common'])),
    },
  };
};

export default ClassroomPage;
