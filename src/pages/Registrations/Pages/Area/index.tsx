import React, { useEffect, useRef, useState } from 'react';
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

interface AreaListItem {
  id?: string;
  name?: string;
  active?: boolean;
  creation_date?: string;
  modified_date?: string;
  type?: number;
  validity?: number;
}

const Area = () => {
  const [areas, setAreas] = useState<Array<AreaListItem>>([]);

  const [selectedArea, setSelectedArea] = useState<AreaListItem>({ name: '' });

  const token = localStorage.getItem('accessToken');
  const [showModal, setShowModal] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const createArea = async (newArea: AreaListItem) => {
    try {
      const { data, status } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}support-table/`,
        {
          name: newArea.name,
          type: 9,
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
        throw Error('Ocorreu um erro tentar salvar a Divisão de Atendimento');
      }

      setAreas([...areas, data]);

      setSelectedArea((previous) => {
        return { ...previous, name: '', id: '' };
      });
      setShowModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const updatedArea = async (editedArea: AreaListItem) => {
    try {
      const { status } = await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}support-table/${editedArea.id}/`,
        {
          name: editedArea.name,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (status > 300) {
        throw Error(
          'Ocorreu um erro ao tentar editar a Divisão de Atendimento',
        );
      }

      const changedAreas = [...areas];

      const index = areas.findIndex((area) => area.id === editedArea.id);

      changedAreas.splice(index, 1, editedArea);

      setAreas(changedAreas);

      setSelectedArea((previous) => {
        return { ...previous, name: '', id: '' };
      });
      setShowModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const updatedAreaStatus = async (id: string, index: number) => {
    try {
      const updatedAreas = { ...areas[index] };

      const { status } = await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}support-table/${id}/`,
        {
          active: !updatedAreas.active,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (status > 300) {
        throw Error(
          'Ocorreu um erro ao tentar editar a Divisão de Atendimento',
        );
      }

      const changedAreas = [...areas];

      updatedAreas.active = !updatedAreas.active;
      changedAreas.splice(index, 1, updatedAreas);

      setAreas(changedAreas);
    } catch (error) {}
  };

  useEffect(() => {
    const getAreas = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.REACT_APP_BACKEND_URL}support-table/?type=9`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setAreas(data);
      } catch (error) {}
    };

    getAreas();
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
            Divisão de Atendimento: {selectedArea?.id ? 'Edição' : 'Criação'}
          </Text>

          <Text as="label" mt="1.5rem" fontWeight="bolder">
            Divisão de Atendimento
          </Text>
          <Input
            type="text"
            value={selectedArea!.name}
            ref={inputRef}
            onChange={(e) =>
              setSelectedArea({
                ...selectedArea,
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
                setShowModal(false);
                setSelectedArea((previous) => {
                  return { ...previous, name: '' };
                });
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
                selectedArea?.id
                  ? updatedArea(selectedArea!)
                  : createArea(selectedArea!)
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
        Divisão de Atendimento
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
                <Text fontWeight="bolder">Divisão de Atendimento</Text>
              </Div>
            </Div>

            <Grid as="tr" gridTemplateColumns="repeat(3, 1fr)">
              <Div as="th" justifySelf="start">
                Divisão de Atendimento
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
            {areas.map((area, index) => {
              return (
                <Grid
                  key={area.id}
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
                      {area.name}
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
                      bg={area?.active ? 'blue-positive' : 'dark-primary-200'}
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() => updatedAreaStatus(area.id!, index)}
                    >
                      <Text color="white" fontSize="1.1rem">
                        {area?.active ? 'Ativo' : 'Inativo'}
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
                      setSelectedArea(area);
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
              setSelectedArea((previous) => {
                return { ...previous };
              });
              setShowModal(true);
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

export default Area;
