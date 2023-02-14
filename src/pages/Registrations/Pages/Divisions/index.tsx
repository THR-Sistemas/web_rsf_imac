import React, { useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import { AxiosError } from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ResponseErrors } from 'utils/parseErrors';
import { IDivision } from 'types/Division';
import {
  getDivisionList,
  IDivisionPost,
  patchActivityDivision,
  postActivityDivision,
} from 'services/http/division';
import { toast } from 'react-toastify';
import GridNone from 'components/styled/Containers/GridNone';

const Divisions = () => {
  const [divisions, setDivisions] = useState<Array<IDivision>>([]);

  const [selectedDivision, setSelectedDivision] = useState<IDivision | null>(
    null,
  );

  const [showModal, setShowModal] = useState<boolean>(false);

  const navigate = useNavigate();

  const { mutate: createDivisionMutation } = useMutation<
    IDivision,
    AxiosError<ResponseErrors>,
    IDivisionPost
  >((division) => postActivityDivision(division), {
    onSuccess: (res) => {
      setDivisions([...divisions, res]);
      setSelectedDivision(null);
      setShowModal(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const { mutate: updateDivisionMutation } = useMutation<
    IDivision,
    AxiosError<ResponseErrors>,
    IDivision
  >(
    (division) =>
      patchActivityDivision(
        { name: division.name, active: division.active },
        division.id,
      ),
    {
      onSuccess: (res) => {
        const changedDivisions = [...divisions];

        const index = divisions.findIndex((d) => d.id === res.id);

        changedDivisions.splice(index, 1, res);

        setDivisions(changedDivisions);

        setSelectedDivision(null);
        setShowModal(false);
      },
      onError: (error) => {
        toast.error(error.message);
      },
    },
  );

  const createDivision = async (newDivision: IDivisionPost) => {
    createDivisionMutation({ name: newDivision.name, active: true });
  };

  const updateDivisions = async (
    editedDivision: IDivision,
    status?: boolean,
  ) => {
    let divisionValues = editedDivision;
    if (typeof status === 'boolean') {
      divisionValues.active = !status;
    }
    updateDivisionMutation(divisionValues);
  };

  useQuery<IDivision[], AxiosError<ResponseErrors>, IDivision[]>(
    ['divisionList'],
    () => getDivisionList(),
    {
      onSuccess: (divisionList) => {
        setDivisions(divisionList);
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  return (
    <Div mt="1rem" minHeight="90vh" overflowY="hidden">
      <Modal show={showModal} width="400px" height="400px">
        <Flex
          width="100%"
          height="100%"
          py="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Text
            fontSize={{
              xxsm: '1.5rem',
              xsm: '1.5rem',
              md: '1.8rem',
            }}
            textAlign="center"
            fontWeight="700"
          >
            Divisão: {selectedDivision?.id ? 'Edição' : 'Criação'}
          </Text>

          <Text as="label" mt="1.5rem" fontWeight="600">
            Divisão
          </Text>
          <Input
            type="text"
            value={selectedDivision?.name ?? ''}
            onChange={(e) =>
              setSelectedDivision({
                ...selectedDivision!,
                name: e.target.value,
              })
            }
            width="80%"
            height="2.5rem"
            pl="1rem"
            bg="dark-primary-50"
            border="1px solid #DCDCDC"
            borderRadius="0.6rem"
            fontSize="1rem"
          />
          <Flex
            width="100%"
            mt="2rem"
            justifyContent="space-around"
            alignItems="center"
            flexDirection={{
              xxsm: 'column',
              xsm: 'column',
              md: 'row',
            }}
          >
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="2rem"
              letterSpacing="0.25rem"
              bg="dark-primary-100"
              fontSize="1rem"
              fontWeight="300"
              color="black"
              onClick={() => {
                setShowModal(false);
                setSelectedDivision(null);
              }}
            >
              Cancelar
            </DefaultButton>
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="2rem"
              letterSpacing="0.25rem"
              bg="green-primary-600"
              fontSize="1rem"
              fontWeight="300"
              color="white"
              mt={{
                xxsm: '1rem',
                xsm: '1rem',
                md: '0rem',
              }}
              onClick={() =>
                selectedDivision?.id
                  ? updateDivisions(selectedDivision!)
                  : createDivision(selectedDivision!)
              }
            >
              Salvar
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      <Text
        as="h1"
        // mt={{
        //   xxsm: '0.75rem',
        //   xsm: '1rem',
        //   sm: '2rem',
        //   '2xl': '3rem',
        // }}
        my="2rem"
        mb="3rem"
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Divisões
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Div as="table" width="80%">
          <Div
            as="thead"
            display={{
              // xxsm: 'none',
              // xsm: 'none',
              md: 'grid',
            }}
            pb="0.5rem"
            borderBottom="1px solid #353D49"
          >
            <Div as="tr" display="inline-flex" mb="1rem">
              <Div as="td" mr="0.25rem">
                <Link
                  to="/registrations/parameterizations"
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: '700',
                  }}
                >
                  Parametrizações
                </Link>
              </Div>
              <Div as="td">
                <Img
                  src="/icons/chevron_left.svg"
                  style={{
                    transform: 'rotate(180deg)',
                  }}
                />
              </Div>

              <Div as="td" ml="0.25rem">
                <Text fontWeight="700">Divisões</Text>
              </Div>
            </Div>

            <GridNone as="tr" gridTemplateColumns="repeat(4, 1fr)">
              <Div as="th" justifySelf="start">
                Divisão
              </Div>
              <Div as="th" justifySelf="end" mr="2.5rem">
                Status
              </Div>
              <Div as="th" justifySelf="end" /*mr="1.5rem"*/>
                Editar
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Grupos
              </Div>
            </GridNone>
          </Div>

          <Div
            as="tbody"
            display="block"
            maxHeight="calc(100vh - 250px)"
            overflow="auto"
            mt="0.5rem"
            className="scroll_table"
          >
            {divisions.map((divisionItem) => {
              return (
                <Grid
                  key={divisionItem.id}
                  as="tr"
                  gridTemplateColumns={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: 'repeat(4, 1fr)',
                  }}
                  gridTemplateRows={{
                    xxsm: 'repeat(4, 2rem)',
                    xsm: 'repeat(4, 2rem)',
                    md: '100%',
                  }}
                  alignItems="center"
                  mb="1rem"
                  px="1.5rem"
                  py="0.3rem"
                  gridRowGap={{
                    xxsm: '1rem',
                    xsm: '0rem',
                    md: '0rem',
                  }}
                  maxHeight="15rem"
                  bg="dark-primary-50"
                  borderRadius="0.65rem"
                  className="registrations_list__hover"
                >
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      sm: 'center',
                      md: 'left',
                    }}
                  >
                    <Text
                      fontWeight="700"
                      fontSize={{
                        xxsm: '0.9rem',
                        xsm: '0.9rem',
                        sm: '0.9rem',
                        md: '1rem',
                        lg: '1.2rem',
                      }}
                    >
                      {divisionItem.name}
                    </Text>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                  >
                    <DefaultButton
                      width="8rem"
                      height="2rem"
                      bg={
                        divisionItem?.active
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() =>
                        updateDivisions(divisionItem, divisionItem.active)
                      }
                    >
                      <Text color="white" fontSize="0.9rem">
                        {divisionItem?.active ? 'Ativo' : 'Inativo'}
                      </Text>
                    </DefaultButton>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                    onClick={() => {
                      setSelectedDivision(divisionItem);
                      setShowModal(true);
                    }}
                  >
                    <Img src="/icons/black_edit_icon.svg" cursor="pointer" />
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                    onClick={() =>
                      navigate(
                        `/registrations/divisions/${divisionItem.id}/groups`,
                      )
                    }
                  >
                    <Img src="/icons/arrow_icon.svg" cursor="pointer" />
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
              setSelectedDivision(null);
              setShowModal(true);
            }}
          >
            <Text
              textAlign="right"
              color="blue-positive"
              fontWeight="700"
              fontSize={{
                xxsm: '0.9rem',
                xsm: '0.9rem',
                sm: '0.9rem',
                md: '1rem',
                lg: '1.2rem',
              }}
              my="1rem"
            >
              + Adicionar novo item
            </Text>
          </Div>
        </Flex>
      </Flex>

      <Div
        display={{
          xxsm: 'none',
          xsm: 'none',
          md: 'block',
        }}
        position="absolute"
        right="1.3rem"
        bottom="1.3rem"
      >
        <Img src="/icons/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default Divisions;
