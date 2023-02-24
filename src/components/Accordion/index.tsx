import React, { useState } from 'react';
import Text from '../styled/Texts/Text';
import Flex from '../styled/Containers/Flex';
import { TableWithDetails } from 'components/Tables/TableWithDetails';
import Grid from 'components/styled/Containers/Grid';
import H3 from 'components/styled/Texts/H3';
import Img from 'components/styled/Images/Img';
import Div from 'components/styled/Containers/Div';
import DefaultButton from 'components/Buttons/DefaultButton';
import { useNavigate } from 'react-router-dom';
import Label from 'components/styled/Containers/Labels';
import Input from 'components/styled/Inputs/Input';

interface ITableObject {
  date?: string;
  text?: string;
  icon?: JSX.Element;
}

const Accordion = () => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  const handleDetail = () => {
    setShowModal((prev) => !prev);
  };

  const actions = (
    <>
      {showModal ? (
        <Img
          src="/icons/details_icon_open.svg"
          cursor="pointer"
          zIndex="1000"
          onClick={handleDetail}
        />
      ) : (
        <Img
          src="/icons/details_icon.svg"
          cursor="pointer"
          zIndex="1000"
          onClick={handleDetail}
        />
      )}
    </>
  );

  const tableHeaders = ['Teste', 'Teste2', 'Qtd. dias', 'Detalhes'];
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
    [{ text: 'Linha -1' }, { text: 'Linha -2' }, { text: 'Linha -3' }],
    [{ icon: actions }, { icon: actions }, { icon: actions }],
  ];
  const areColumnsEquallySized = true;
  const columnsSizesInPercentage = [45, 45, 5, 5];

  return (
    <Flex
      width="100%"
      flexDirection="column"
      justifyContent="center"
      p={{
        xxsm: '0rem',
        xsm: '0rem',
        md: '2.5rem',
      }}
    >
      <Flex
        padding="2rem"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        position="relative"
      >
        <DefaultButton
          height="2.125rem"
          minWidth="5.75rem"
          backgroundColor="#D4D8DE"
          border="none"
          borderRadius="100px"
          onClick={() => navigate('/processes')}
          style={{ alignSelf: 'start' }}
        >
          <Img src="/icons/arrow_left.svg" size="0.75rem" mr="0.25rem"></Img>
          Voltar
        </DefaultButton>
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
        <Grid
          gridTemplateColumns={{
            xxsm: '1fr',
            xsm: '1fr',
            md: '1fr 1fr',
          }}
          width="90%"
        >
          <Text mb="0.875rem">
            Tipo de Processo: <Text as="b">Licenciamento</Text>{' '}
          </Text>
          <Text mb="0.875rem">
            Interessado:{' '}
            <Text as="b">Interessado: Almeirim Industrial LTDA </Text>{' '}
          </Text>
          <Text mb="0.875rem">
            Situação: <Text as="b">Em análise</Text>{' '}
          </Text>
          <Text mb="0.875rem">
            Empreendimento: <Text as="b">Almeirim Industrial LTDA</Text>{' '}
          </Text>
        </Grid>
        <Div my="1.875rem" as="hr" width="100%" />
        <H3 mb="1.875rem">Movimentação do Processo</H3>
        <Div width="100%" mb="2.75rem">
          <TableWithDetails
            tableBody={tableBody}
            tableHeaders={tableHeaders}
            areColumnsEquallySized={areColumnsEquallySized}
            columnsSizesInPercentage={columnsSizesInPercentage}
          ></TableWithDetails>

          {showModal ? (
            <Flex
              width="100%"
              justifyContent="center"
              alignItems="center"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
              pt="2rem"
            >
              <Label
                width={{
                  xxsm: '100%',
                  xsm: '100%',
                  md: '50%',
                }}
              >
                <Text fontWeight="500" fontSize="1rem">
                  Data
                </Text>
                <Input
                  type="text"
                  width="100%"
                  height="2.5rem"
                  border="1px solid #DCDCDC"
                  borderRadius="0.6rem"
                  fontSize="1rem"
                  value="Teste 123"
                  disabled
                />
              </Label>

              <Label width="100%">
                <Text fontWeight="500" fontSize="1rem">
                  Responsável
                </Text>
                <Input
                  type="text"
                  width="100%"
                  height="2.5rem"
                  border="1px solid #DCDCDC"
                  borderRadius="0.6rem"
                  fontSize="1rem"
                  value="Teste 123"
                  disabled
                />
              </Label>

              <Label width="100%">
                <Text fontWeight="500" fontSize="1rem">
                  Despacho
                </Text>
                <Input
                  type="text"
                  width="100%"
                  height="2.5rem"
                  border="1px solid #DCDCDC"
                  borderRadius="0.6rem"
                  fontSize="1rem"
                  value="Teste 123"
                  disabled
                />
              </Label>
            </Flex>
          ) : null}
        </Div>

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
            minHeight="2.125rem"
            px="10%"
            backgroundColor="dark-primary-100"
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

export { Accordion };
