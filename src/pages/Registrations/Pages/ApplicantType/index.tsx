import React, { useEffect, useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface ApplicantTypeListItem {
  id?: string;
  name?: string;
  active?: boolean;
  creation_date?: string;
  modified_date?: string;
  type?: number;
  validity?: number;
}

const ApplicantType = () => {
  const [applicantTypes, setApplicantTypes] = useState<
    Array<ApplicantTypeListItem>
  >([]);

  const [selectedApplicantType, setSelectedApplicantType] =
    useState<ApplicantTypeListItem | null>(null);

  const token = localStorage.getItem('accessToken');
  const [showModal, setShowModal] = useState<boolean>(false);

  const createApplicantType = async (
    newApplicantType: ApplicantTypeListItem,
  ) => {
    try {
      const { data, status } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}support-table/`,
        {
          name: newApplicantType.name,
          type: 11,
          validity: 11,
          active: true,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (status > 300) {
        throw Error('Ocorreu um erro tentar salvar o tipo de requerente');
      }

      setApplicantTypes([...applicantTypes, data]);

      setSelectedApplicantType(null);
      setShowModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const updatedApplicantType = async (
    edittedApplicantType: ApplicantTypeListItem,
  ) => {
    try {
      const { status } = await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}support-table/${edittedApplicantType.id}/`,
        {
          name: edittedApplicantType.name,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (status > 300) {
        throw Error('Ocorreu um erro ao tentar editar a instituição');
      }

      const changedApplicantTypes = [...applicantTypes];

      const index = applicantTypes.findIndex(
        (applicantType) => applicantType.id === edittedApplicantType.id,
      );

      changedApplicantTypes.splice(index, 1, edittedApplicantType);

      setApplicantTypes(changedApplicantTypes);

      setSelectedApplicantType(null);
      setShowModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const updatedApplicantTypeStatus = async (id: string, index: number) => {
    try {
      const updatedApplicantTypes = { ...applicantTypes[index] };

      const { status } = await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}support-table/${id}/`,
        {
          active: !updatedApplicantTypes.active,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (status > 300) {
        throw Error('Ocorreu um erro ao tentar editar o tipo de requerente');
      }

      const changedApplicantTypes = [...applicantTypes];

      updatedApplicantTypes.active = !updatedApplicantTypes.active;
      changedApplicantTypes.splice(index, 1, updatedApplicantTypes);

      setApplicantTypes(changedApplicantTypes);
    } catch (error) {}
  };

  useEffect(() => {
    const getApplicantType = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.REACT_APP_BACKEND_URL}support-table/?type=11`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setApplicantTypes(data);
      } catch (error) {}
    };

    getApplicantType();
  }, []);

  return (
    <Div mt="1rem">
      <Modal show={showModal} width="400px" height="400px">
        <Flex
          width="100%"
          height="100%"
          py="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Text fontSize="1.8rem" textAlign="center" fontWeight="900">
            Tipo do requerente:{' '}
            {selectedApplicantType?.id ? 'Edição' : 'Criação'}
          </Text>

          <Text as="label" mt="1.5rem" fontWeight="bolder">
            Tipo do requerente
          </Text>
          <Input
            type="text"
            value={selectedApplicantType?.name ?? ''}
            onChange={(e) =>
              setSelectedApplicantType({
                ...selectedApplicantType,
                name: e.target.value,
              })
            }
            width="20rem"
            height="2.5rem"
            pl="1rem"
            bg="dark-primary-50"
            border="1px solid #DCDCDC"
            borderRadius="0.6rem"
            fontSize="1rem"
          />
          <Flex width="100%" mt="2rem" justifyContent="space-around">
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="0.6rem"
              bg="dark-primary-100"
              fontSize="1.1rem"
              color="black"
              onClick={() => {
                setSelectedApplicantType(null);
                setShowModal(false);
              }}
            >
              Cancelar
            </DefaultButton>
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="0.6rem"
              bg="green-primary-600"
              fontSize="1.1rem"
              color="white"
              onClick={() =>
                selectedApplicantType?.id
                  ? updatedApplicantType(selectedApplicantType!)
                  : createApplicantType(selectedApplicantType!)
              }
            >
              Salvar
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      <Text
        as="h1"
        mt={{
          xsm: '1rem',
          sm: '2rem',
          '2xl': '3rem',
        }}
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Tipos de Requerente
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Div as="table" width="80%">
          <Div
            as="thead"
            display={{
              xsm: 'none',
              md: 'grid',
            }}
            pb="0.5rem"
            borderBottom="1px solid #353D49"
          >
            <Div as="tr" display="inline-flex" mb="1rem">
              <Div as="td">
                <Link
                  to="/registrations"
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: 'bolder',
                  }}
                >
                  Cadastros
                </Link>
              </Div>
              <Div as="td">
                <Img
                  src="/images/chevron_left.svg"
                  style={{
                    transform: 'rotate(180deg)',
                  }}
                />
              </Div>

              <Div as="td">
                <Text fontWeight="bolder">Tipos de Requerente</Text>
              </Div>
            </Div>

            <Grid as="tr" gridTemplateColumns="repeat(3, 1fr)">
              <Div as="th" justifySelf="start">
                Tipo do requerente
              </Div>
              <Div as="th" justifySelf="end" mr="2.5rem">
                Status
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Editar
              </Div>
            </Grid>
          </Div>

          <Div
            as="tbody"
            display="block"
            maxHeight="calc(100vh - 250px)"
            overflow="auto"
            mt="0.5rem"
            className="scroll_table"
          >
            {applicantTypes.map((applicantType, index) => {
              return (
                <Grid
                  key={applicantType.id}
                  as="tr"
                  gridTemplateColumns={{
                    xsm: '100%',
                    md: 'repeat(3, 1fr)',
                  }}
                  gridTemplateRows={{
                    xsm: 'repeat(3, 2rem)',
                    md: '100%',
                  }}
                  alignItems="center"
                  mb="1rem"
                  px="1.5rem"
                  py="0.3rem"
                  gridRowGap={{
                    xsm: '0.6rem',
                    md: '0rem',
                  }}
                  maxHeight="8rem"
                  bg="dark-primary-50"
                  borderRadius="0.65rem"
                  className="registrations_list__hover"
                >
                  <Div as="td" justifySelf="start">
                    <Text fontWeight="bolder" fontSize="1.2rem">
                      {applicantType.name}
                    </Text>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xsm: 'start',
                      md: 'end',
                    }}
                  >
                    <DefaultButton
                      width="8rem"
                      height="2rem"
                      bg={
                        applicantType?.active
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() =>
                        updatedApplicantTypeStatus(applicantType.id!, index)
                      }
                    >
                      <Text color="white" fontSize="1.1rem">
                        {applicantType?.active ? 'Ativo' : 'Inativo'}
                      </Text>
                    </DefaultButton>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xsm: 'start',
                      md: 'end',
                    }}
                    onClick={() => {
                      setSelectedApplicantType(applicantType);
                      setShowModal(true);
                    }}
                  >
                    <Img src="/images/black_edit_icon.svg" cursor="pointer" />
                  </Div>
                </Grid>
              );
            })}
          </Div>
        </Div>
        <Flex width="80%" mt="0.5rem" justifyContent="end">
          <Div
            width="fit-content"
            cursor="pointer"
            onClick={() => {
              setShowModal(true);
              setSelectedApplicantType({});
            }}
          >
            <Text textAlign="right" color="blue-positive" fontWeight="bolder">
              + Adicionar novo item
            </Text>
          </Div>
        </Flex>
      </Flex>

      <Div
        display={{
          xsm: 'none',
          md: 'block',
        }}
        position="absolute"
        right="1.3rem"
        bottom="1.3rem"
      >
        <Img src="/images/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default ApplicantType;
