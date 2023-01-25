import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import GridNone from 'components/styled/Containers/GridNone';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  getSupportTable,
  IPostSupportTable,
  patchSupportTable,
  postSupportTable,
} from 'services/http/supportTable';
import { ISupportTable } from 'types/SupportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';

interface InstituitionListItem {
  id?: string;
  name?: string;
  active?: boolean;
  creation_date?: string;
  modified_date?: string;
  type?: string;
  validity?: number;
}

const Instituition = () => {
  const [instituitions, setInstituitions] = useState<
    Array<InstituitionListItem>
  >([]);

  const [selectedInstituition, setSelectedInstituition] =
    useState<InstituitionListItem | null>(null);

  const [showModal, setShowModal] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['getInstitutions'],
    () =>
      getSupportTable({
        type: SupportTableEnum.Instituicao,
        active: true,
      }),
    {
      onSuccess: (res) => {
        setInstituitions(res);
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { mutate: createSupportTableMutation } = useMutation<
    ISupportTable,
    AxiosError<ResponseErrors>,
    IPostSupportTable
  >((supportTable) => postSupportTable(supportTable), {
    onSuccess: (res) => {
      setInstituitions([...instituitions, res]);

      setSelectedInstituition((previous) => {
        return { ...previous, name: '', id: '' };
      });
      setShowModal(false);
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const { mutate: updateInstitutionMutation } = useMutation<
    ISupportTable,
    AxiosError<ResponseErrors>,
    { supportTable: Partial<IPostSupportTable>; id: string }
  >((mutation) => patchSupportTable(mutation.supportTable, mutation.id), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const createInstituition = async (newInstituition: InstituitionListItem) => {
    createSupportTableMutation({
      name: newInstituition.name!,
      type: SupportTableEnum.Instituicao,
      validity: 11,
      active: true,
    });
  };

  const updateInstitution = async (
    edittedInstituition: InstituitionListItem,
  ) => {
    updateInstitutionMutation(
      {
        supportTable: { name: edittedInstituition.name },
        id: edittedInstituition.id!,
      },
      {
        onSuccess: () => {
          const changedInstituitions = [...instituitions];

          const index = instituitions.findIndex(
            (instituition) => instituition.id === edittedInstituition.id,
          );

          changedInstituitions.splice(index, 1, edittedInstituition);

          setInstituitions(changedInstituitions);

          setSelectedInstituition((previous) => {
            return { ...previous, name: '', id: '' };
          });
          setShowModal(false);
        },
      },
    );
  };

  const updateInstitutionStatus = async (id: string, index: number) => {
    const updatedInstitution = { ...instituitions[index] };

    updateInstitutionMutation(
      {
        supportTable: { active: !updatedInstitution.active },
        id: id,
      },
      {
        onSuccess: (res) => {
          const changedInstituitions = [...instituitions];

          updatedInstitution.active = res.active;
          changedInstituitions.splice(index, 1, updatedInstitution);

          setInstituitions(changedInstituitions);
        },
      },
    );
  };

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
          <Text
            fontSize={{
              xxsm: '1.5rem',
              xsm: '1.5rem',
              md: '1.8rem',
            }}
            textAlign="center"
            fontWeight="700"
          >
            Instituição: {selectedInstituition?.id ? 'Edição' : 'Criação'}
          </Text>

          <Text as="label" mt="1.5rem" fontWeight="600">
            Instituição
          </Text>
          <Input
            type="text"
            value={selectedInstituition?.name ?? ''}
            ref={inputRef}
            onChange={(e) =>
              setSelectedInstituition({
                ...selectedInstituition,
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
                setSelectedInstituition((previous) => {
                  return { ...previous, name: '', id: '' };
                });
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
                selectedInstituition?.id
                  ? updateInstitution(selectedInstituition!)
                  : createInstituition(selectedInstituition!)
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
        //   xxsm: '0.9rem',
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
        Instituição
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Div as="table" width="80%">
          <Div
            as="thead"
            display={{
              // xsm: 'none',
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
                    fontWeight: '700',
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
                <Text fontWeight="700">Instituições</Text>
              </Div>
            </Div>
            <GridNone as="tr" gridTemplateColumns="repeat(3, 1fr)">
              <Div as="th" justifySelf="start">
                Instituição
              </Div>
              <Div as="th" justifySelf="end" mr="2.5rem">
                Status
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Editar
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
            {instituitions.map((instituition, index) => {
              return (
                <Grid
                  key={instituition.id}
                  as="tr"
                  gridTemplateColumns={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: 'repeat(3, 1fr)',
                  }}
                  gridTemplateRows={{
                    xxsm: 'repeat(3, 2rem)',
                    xsm: 'repeat(3, 2rem)',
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
                  maxHeight="10rem"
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
                      md: 'start',
                    }}
                  >
                    <Text
                      fontWeight="700"
                      fontSize={{
                        xxsm: '0.75rem',
                        xsm: '0.9rem',
                        sm: '0.9rem',
                        md: '1rem',
                        lg: '1.2rem',
                      }}
                    >
                      {instituition.name}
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
                        instituition?.active
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() =>
                        updateInstitutionStatus(instituition.id!, index)
                      }
                    >
                      <Text color="white" fontSize="0.9rem">
                        {instituition?.active ? 'Ativo' : 'Inativo'}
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
                      setSelectedInstituition(instituition);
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
              setSelectedInstituition((previous) => {
                return { ...previous };
              });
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
        <Img src="/images/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default Instituition;
