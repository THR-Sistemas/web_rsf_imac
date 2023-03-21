import React from 'react';
import Div from 'components/styled/Containers/Div';
import './style.css';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import { Link } from 'react-router-dom';

const RegistrationsScreen = () => {
  return (
    <Div py="2rem" minHeight="90vh" overflowY="hidden">
      <Text
        as="h1"
        my="2rem"
        mb="3rem"
        textAlign="center"
        fontSize={{
          xxsm: '1.2rem',
          xsm: '1.5rem',
          md: '1.75rem',
        }}
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Cadastros e Parametrizações
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center" py="2rem">
        <Flex
          justifyContent="center"
          alignItems="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          style={{ columnGap: '5rem' }}
        >
          <Link
            to="/registrations/register"
            style={{
              textDecoration: 'none',
              color: '#909AAA',
              fontWeight: '700',
            }}
          >
            <Flex
              className="registration_hover"
              justifyContent="center"
              alignItems="center"
              flexDirection="column"
              width={{
                xxsm: '12rem',
                xsm: '17rem',
                md: '19rem',
                lg: '25rem',
              }}
              height={{
                xxsm: '12rem',
                xsm: '18rem',
                md: '19rem',
                lg: '25rem',
              }}
              mb={{
                xxsm: '2rem',
                xsm: '2rem',
                md: '0rem',
              }}
              backgroundColor="green-primary-800"
              borderRadius="1.75rem"
              cursor="pointer"
            >
              <Img src="/icons/white_registration_icon.svg" />

              <Text
                fontSize={{
                  xxsm: '0.9rem',
                  xsm: '1rem',
                  md: '1.5rem',
                  lg: '2.2rem',
                }}
                fontWeight="400"
                color="white"
                mt="1rem"
              >
                CADASTROS
              </Text>
            </Flex>
          </Link>

          <Link
            to="/registrations/parameterizations"
            style={{
              textDecoration: 'none',
              color: '#909AAA',
              fontWeight: '700',
            }}
          >
            <Flex
              className="parameterization_hover"
              justifyContent="center"
              alignItems="center"
              flexDirection="column"
              width={{
                xxsm: '12rem',
                xsm: '17rem',
                md: '19rem',
                lg: '25rem',
              }}
              height={{
                xxsm: '12rem',
                xsm: '18rem',
                md: '19rem',
                lg: '25rem',
              }}
              backgroundColor="#559ED7"
              borderRadius="1.75rem"
              cursor="pointer"
            >
              <Img src="/icons/white_parameterization_icon.svg" />

              <Text
                fontSize={{
                  xxsm: '0.9rem',
                  xsm: '1rem',
                  md: '1.5rem',
                  lg: '2.2rem',
                }}
                fontWeight="400"
                color="white"
                mt="1rem"
              >
                PARAMETRIZAÇÕES
              </Text>
            </Flex>
          </Link>
        </Flex>
      </Flex>
    </Div>
  );
};

export default RegistrationsScreen;
