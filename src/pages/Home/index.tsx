import React from 'react';
import Div from '../../components/styled/Containers/Div';
import Flex from '../../components/styled/Containers/Flex';
import Text from '../../components/styled/Texts/Text';

const Home = () => {
  return (
    <>
      <Div px="3rem">
        <Text
          as="h3"
          fontSize="28px"
          fontWeight="700"
          lineHeight="34px"
          mt={{
            xsm: '1rem',
            sm: '2rem',
            md: '3rem',
            lg: '4rem',
            xl: '4rem',
            '2xl': '8rem',
          }}
        >
          Bem-Vindo ao IMAC
        </Text>

        <Flex
          width="100%"
          mt={{
            xsm: '0',
            sm: '1rem',
            md: '2rem',
          }}
          mb="2rem"
          justifyContent={{
            xsm: 'center',
            sm: 'space-between',
          }}
          flexWrap="wrap"
        >
          <Div
            width={{
              xsm: '90%',
              sm: '40%',
              lg: '24%',
            }}
            height={{
              xsm: '22rem',
              lg: '25rem',
            }}
            mt={{
              xsm: '2rem',
              sm: '0',
            }}
            bg="dark-primary-50"
            borderRadius="12px"
            cursor="pointer"
          ></Div>

          <Div
            width={{
              xsm: '90%',
              sm: '40%',
              lg: '24%',
            }}
            height={{
              xsm: '22rem',
              lg: '25rem',
            }}
            mt={{
              xsm: '2rem',
              sm: '0',
            }}
            bg="dark-primary-50"
            borderRadius="12px"
            cursor="pointer"
          ></Div>

          <Div
            width={{
              xsm: '90%',
              sm: '40%',
              lg: '24%',
            }}
            height={{
              xsm: '22rem',
              lg: '25rem',
            }}
            mt={{
              xsm: '2rem',
              sm: '3rem',
              lg: '0',
            }}
            bg="dark-primary-50"
            borderRadius="12px"
            cursor="pointer"
          ></Div>

          <Div
            width={{
              xsm: '90%',
              sm: '40%',
              lg: '24%',
            }}
            height={{
              xsm: '22rem',
              lg: '25rem',
            }}
            mt={{
              xsm: '2rem',
              sm: '3rem',
              lg: '0',
            }}
            bg="dark-primary-50"
            borderRadius="12px"
            cursor="pointer"
          ></Div>
        </Flex>
      </Div>
    </>
  );
};

export default Home;
