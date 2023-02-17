import { AuthContext } from 'contexts/Auth/AuthContext';
import React, { useContext } from 'react';
import Div from 'components/styled/Containers/Div';
import Text from 'components/styled/Texts/Text';
import HomeAdmin from './HomeAdmin';
import HomeRequester from './HomeRequester';

const Home = () => {
  const { getUser } = useContext(AuthContext);

  return (
    <Div px="1rem">
      <Text
        as="h1"
        mt={{
          xxsm: '1rem',
          xsm: '1rem',
          sm: '2rem',
          md: '3rem',
          lg: '3rem',
          xl: '3rem',
          '2xl': '3rem',
        }}
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Bem-Vindo à IMAC
      </Text>

      {getUser()?.is_collaborator ? (
        <HomeAdmin></HomeAdmin>
      ) : (
        <HomeRequester></HomeRequester>
      )}
    </Div>
  );
};

export default Home;
