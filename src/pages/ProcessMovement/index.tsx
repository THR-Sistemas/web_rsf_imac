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

const ProcessMovement = () => {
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
    >
      <Flex
        padding="2rem"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        position="relative"
      >
        <Flex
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
            <Img src="/icons/arrow_left.svg" size="0.75rem" mr="0.25rem"></Img>
            Voltar
          </DefaultButton>
        </Flex>

        <Text mb="0.375rem" textAlign="center">
          Número do Processo
        </Text>
        <Flex
          minHeight="4.125rem"
          backgroundColor="#ECEDF1"
          maxWidth={{
            xxsm: '200px',
            xsm: '291px',
            md: '291px',
          }}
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
            fontSize="1.5rem"
          >
            LO-001/2023
          </Text>
        </Flex>

        <Flex
          justifyContent="space-between"
          alignItems="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
            lg: 'row',
          }}
          width={{
            xxsm: '90%',
            xsm: '90%',
            md: '90%',
            lg: '70%',
          }}
          mb="4rem"
          border="2px solid #D9D9D9"
          p={{
            xxsm: '0.5rem',
            xsm: '0.5rem',
            md: '0.5rem',
            lg: '2rem',
          }}
          borderRadius="1rem"
          backgroundColor="#F0F0F0"
          style={{ wordWrap: 'break-word' }}
        >
          <Flex
            width="100%"
            justifyContent="center"
            alignItems={{
              xxsm: 'center',
              xsm: 'center',
              md: 'center',
              lg: 'start',
            }}
            flexDirection="column"
          >
            <Text
              mb="0.875rem"
              width="75%"
              fontSize={{
                xxsm: '0.8rem',
                xsm: '0.9rem',
                md: '1rem',
              }}
            >
              Tipo de Processo:{' '}
              <Text as="b" width="100%">
                Licenciamento
              </Text>{' '}
            </Text>
            <Text
              mb="0.875rem"
              width="75%"
              fontSize={{
                xxsm: '0.8rem',
                xsm: '0.9rem',
                md: '1rem',
              }}
            >
              Interessado:{' '}
              <Text as="b">Interessado: Almeirim Industrial LTDA </Text>{' '}
            </Text>
          </Flex>

          <Flex justifyContent="center" alignItems="center" width="100%">
            <Div
              as="hr"
              width={{
                xxsm: '0%',
                xsm: '0%',
                md: '25%',
                lg: '25%',
              }}
              transform="rotate(90deg)"
              display={{
                xxsm: 'none',
                xsm: 'none',
                md: 'block',
                lg: 'block',
              }}
              color="#CED4DB"
            />
          </Flex>

          <Flex
            width="100%"
            justifyContent="center"
            alignItems={{
              xxsm: 'center',
              xsm: 'center',
              md: 'center',
              lg: 'end',
            }}
            flexDirection="column"
          >
            <Text
              mb="0.875rem"
              width="75%"
              fontSize={{
                xxsm: '0.8rem',
                xsm: '0.9rem',
                md: '1rem',
              }}
            >
              Situação: <Text as="b">Em análise</Text>{' '}
            </Text>
            <Text
              mb="0.875rem"
              width="75%"
              fontSize={{
                xxsm: '0.8rem',
                xsm: '0.9rem',
                md: '1rem',
              }}
            >
              Empreendimento: <Text as="b">Almeirim Industrial LTDA</Text>{' '}
            </Text>
          </Flex>
        </Flex>

        {/* <H3 mb="1.875rem">Movimentação do Processo</H3>
        <Div width="100%" mb="4rem">
          <TableProcessMovement
            tableBody={tableBody}
            tableHeaders={tableHeaders}
            areColumnsEquallySized={areColumnsEquallySized}
            columnsSizesInPercentage={columnsSizesInPercentage}
          ></TableProcessMovement>
        </Div> */}

        <Flex
          mb="1.875rem"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
        >
          <Flex alignItems="center" justifyContent="center" mr="0.5rem">
            Status:
          </Flex>
          <Flex
            alignItems="center"
            justifyContent="center"
            minHeight="2.5rem"
            px="10%"
            backgroundColor="green-primary-700"
            color="white"
            fontWeight="600"
            fontSize={{
              xxsm: '0.8rem',
              xsm: '0.9rem',
              md: '1rem',
            }}
            width={{
              xxsm: '12rem',
              xsm: '12rem',
              md: '17.375rem',
            }}
            borderRadius="100px"
          >
            Aguardando processo
          </Flex>
        </Flex>
        <Text mb="2.5rem" width="80%" textAlign="center">
          Ficará disponível para visualização e impressão Somente após aprovação
          do processo
        </Text>
        <Flex>
          <Img mr="0.5rem" src="/icons/printer_icon.svg"></Img>
          <Text color="dark-primary-100">Imprimir</Text>
        </Flex>
      </Flex>
    </Flex>
  );
};

export { ProcessMovement };
