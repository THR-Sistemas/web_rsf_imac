/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { TableProcessMovement } from 'components/Tables/TableProcessMovement';
// import Grid from 'components/styled/Containers/Grid';
import H3 from 'components/styled/Texts/H3';
import Img from 'components/styled/Images/Img';
import Div from 'components/styled/Containers/Div';
import DefaultButton from 'components/Buttons/DefaultButton';
import { useNavigate } from 'react-router-dom';

import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';

interface ITableObject {
  date?: string;
  text?: string;
  icon?: JSX.Element;
}

const Protocol = () => {
  const navigate = useNavigate();

  const tableHeaders = ['Setor de Origem', 'Setor de Destino'];
  const tableBody: ITableObject[][] = [
    [
      { date: '11/11/1111', text: 'Linha 1' },
      { date: '11/11/1111', text: 'Linha 2' },
      { date: '11/11/1111', text: 'Linha 3' },
    ],
    [
      { date: '11/11/1111', text: 'Linha -1' },
      { date: '11/11/1111', text: 'Linha -2' },
      { date: '11/11/1111', text: 'Linha -3' },
    ],
  ];
  const areColumnsEquallySized = true;
  const columnsSizesInPercentage = [45, 45, 5, 5];

  return (
    <Flex
      width="100%"
      flexDirection="column"
      justifyContent="center"
      pt={{
        xxsm: '0rem',
        xsm: '0rem',
        md: '2.5rem',
      }}
      px={{
        xxsm: '0rem',
        xsm: '0rem',
        md: '4rem',
        lg: '8rem',
        xl: '10rem',
        '2xl': '12rem',
      }}
      position="relative"
    >
      <Img src="/images/acre.svg" position="absolute" top="20%" left="0"></Img>
      <Flex
        padding="2rem"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        position="relative"
      >
        {/* <Flex
            alignSelf={{
              xxsm: 'center',
              xsm: 'center',
              md: 'start',
            }}
          >
            <DefaultButton
              mb="1rem"
              height="2.125rem"
              minWidth="5.75rem"
              backgroundColor="#D4D8DE"
              border="none"
              borderRadius="100px"
              onClick={() => navigate('/')}
              // style={{ alignSelf: 'start' }}
            >
              <Img
                src="/icons/arrow_left.svg"
                size="0.75rem"
                mr="0.25rem"
              ></Img>
              Voltar
            </DefaultButton>
          </Flex> */}

        <Flex
          mb="1.875rem"
          borderRadius="15px"
          style={{ placeItems: 'center' }}
        >
          <Text
            px={{
              xxsm: '1rem',
              xsm: '1rem',
              md: '3.75rem',
            }}
            fontSize="1.8rem"
            fontWeight="600"
            color="green-primary-700"
          >
            Processo: LO-001/2023
          </Text>
        </Flex>

        <Flex
          width="80%"
          // height="600px"
          border="2px solid #AFB7C2"
          flexDirection="column"
          borderRadius="6px"
          justifyContent="center"
          alignItems="center"
        >
          <Flex
            width="100%"
            p="1rem"
            justifyContent="space-between"
            alignItems="center"
            borderBottom="1px solid gray"
            borderRadius="6px"
            backgroundColor="dark-primary-50"
          >
            <Flex justifyContent="center" alignItems="center">
              <Text color="dark-primary-700">
                Data da abertura da Solicitação:{' '}
                <Text as="b" width="100%">
                  28/05/2023
                </Text>{' '}
              </Text>
            </Flex>

            <Flex justifyContent="center" alignItems="center">
              {' '}
              <Text color="dark-primary-700">
                Tipologia da Licença:{' '}
                <Text as="b" width="100%">
                  Licença de Operação
                </Text>{' '}
              </Text>
            </Flex>
          </Flex>

          <Flex
            width="100%"
            p="4rem"
            justifyContent="center"
            flexDirection="column"
            alignItems="center"
            borderBottom="1px solid gray"
            borderRadius="2rem"
          >
            <Flex width="100%" justifyContent="center" alignItems="center">
              <Text>Nome do Representante Legal:</Text>
            </Flex>

            <Flex
              mt="0.5rem"
              width="100%"
              justifyContent="center"
              alignItems="center"
            >
              <Text as="b">Raimundo Otacílio Dourado Neto</Text>
            </Flex>
          </Flex>

          <Flex></Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export { Protocol };
