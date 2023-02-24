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

interface PositionListItem {
  id?: string;
  name?: string;
  active?: boolean;
  creation_date?: string;
  modified_date?: string;
  type?: string;
  validity?: number;
}

const Position = () => {
  const [positions, setPositions] = useState<Array<PositionListItem>>([]);

  const [selectedPosition, setSelectedPosition] =
    useState<PositionListItem | null>(null);

  const [showModal, setShowModal] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['getPositions'],
    () =>
      getSupportTable({
        type: SupportTableEnum.Cargo,
        active: true,
      }),
    {
      onSuccess: (res) => {
        setPositions(res);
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
      setPositions([...positions, res]);

      setSelectedPosition((previous) => {
        return { ...previous, name: '', id: '' };
      });
      setShowModal(false);
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const { mutate: updatePositionMutation } = useMutation<
    ISupportTable,
    AxiosError<ResponseErrors>,
    { supportTable: Partial<IPostSupportTable>; id: string }
  >((mutation) => patchSupportTable(mutation.supportTable, mutation.id), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const createPosition = async (newPosition: PositionListItem) => {
    createSupportTableMutation({
      name: newPosition.name!,
      type: SupportTableEnum.Cargo,
      validity: 11,
      active: true,
    });
  };

  const updatePosition = async (edittedPosition: PositionListItem) => {
    updatePositionMutation(
      {
        supportTable: { name: edittedPosition.name },
        id: edittedPosition.id!,
      },
      {
        onSuccess: () => {
          const changedPositions = [...positions];

          const index = positions.findIndex(
            (position) => position.id === edittedPosition.id,
          );

          changedPositions.splice(index, 1, edittedPosition);

          setPositions(changedPositions);

          setSelectedPosition((previous) => {
            return { ...previous, name: '', id: '' };
          });
          setShowModal(false);
        },
      },
    );
  };

  const updatePositionStatus = async (id: string, index: number) => {
    const updatedPosition = { ...positions[index] };

    updatePositionMutation(
      {
        supportTable: { active: !updatedPosition.active },
        id: id,
      },
      {
        onSuccess: (res) => {
          const changedPositions = [...positions];

          updatedPosition.active = res.active;
          changedPositions.splice(index, 1, updatedPosition);

          setPositions(changedPositions);
        },
      },
    );
  };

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
            Cargo: {selectedPosition?.id ? 'Edição' : 'Criação'}
          </Text>

          <Text as="label" mt="1.5rem" fontWeight="600">
            Cargo
          </Text>
          <Input
            type="text"
            value={selectedPosition?.name ?? ''}
            ref={inputRef}
            onChange={(e) =>
              setSelectedPosition({
                ...selectedPosition,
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
                setSelectedPosition((previous) => {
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
                selectedPosition?.id
                  ? updatePosition(selectedPosition!)
                  : createPosition(selectedPosition!)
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
        Cargos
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
            <Flex
              as="tr"
              mb="1rem"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
            >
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
                <Text fontWeight="700">Cargos</Text>
              </Div>
            </Flex>
            <GridNone as="tr" gridTemplateColumns="repeat(3, 1fr)">
              <Div as="th" justifySelf="start">
                Cargo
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
            {positions.map((position, index) => {
              return (
                <Grid
                  key={position.id}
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
                      {position.name}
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
                        position?.active ? 'blue-positive' : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() => updatePositionStatus(position.id!, index)}
                    >
                      <Text color="white" fontSize="0.9rem">
                        {position?.active ? 'Ativo' : 'Inativo'}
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
                      setSelectedPosition(position);
                      setShowModal(true);
                    }}
                  >
                    <Img src="/icons/black_edit_icon.svg" cursor="pointer" />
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
              setSelectedPosition((previous) => {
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

export default Position;
