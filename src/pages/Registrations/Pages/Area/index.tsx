import React, { useRef, useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import {
  getSupportTable,
  IPostSupportTable,
  patchSupportTable,
  postSupportTable,
} from 'services/http/supportTable';
import { toast } from 'react-toastify';
import { ISupportTable } from 'types/SupportTable';
import { useQuery } from '@tanstack/react-query';
import { ResponseErrors } from 'utils/parseErrors';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import GridNone from 'components/styled/Containers/GridNone';

interface AreaListItem {
  id?: string;
  name?: string;
  active?: boolean;
  creation_date?: string;
  modified_date?: string;
  type?: string;
  validity?: number;
}

const Area = () => {
  const [areas, setAreas] = useState<Array<AreaListItem>>([]);

  const [selectedArea, setSelectedArea] = useState<AreaListItem>({ name: '' });

  const [showModal, setShowModal] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const createArea = async (newArea: AreaListItem) => {
    try {
      const supportTable: IPostSupportTable = {
        name: newArea.name!,
        type: SupportTableEnum.Area,
        validity: 11,
        active: true,
      };

      const res = await postSupportTable(supportTable);

      setAreas([...areas, res]);

      setSelectedArea((previous) => {
        return { ...previous, name: '', id: '' };
      });
      setShowModal(false);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const updatedArea = async (editedArea: AreaListItem) => {
    try {
      await patchSupportTable({ name: editedArea.name }, editedArea.id!);

      const changedAreas = [...areas];

      const index = areas.findIndex((area) => area.id === editedArea.id);

      changedAreas.splice(index, 1, editedArea);

      setAreas(changedAreas);

      setSelectedArea((previous) => {
        return { ...previous, name: '', id: '' };
      });
      setShowModal(false);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const updatedAreaStatus = async (id: string, index: number) => {
    try {
      const updatedAreas = { ...areas[index] };
      await patchSupportTable({ active: !updatedAreas.active }, id);

      const changedAreas = [...areas];

      updatedAreas.active = !updatedAreas.active;
      changedAreas.splice(index, 1, updatedAreas);

      setAreas(changedAreas);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  //IDEAL ADICIONAR TODAS AS FUNÇÕES NESSE USEQUERY E REMOVER O USESTATE
  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['getSupportTable'],
    () => getSupportTable({ type: SupportTableEnum.Area }),
    {
      onSuccess: (res) => setAreas(res),
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  return (
    <Div mt="1rem" minHeight="90vh" overflowY="hidden">
      <Modal show={showModal} width="25rem" height="25rem">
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
            Divisão de Atendimento: {selectedArea?.id ? 'Edição' : 'Criação'}
          </Text>

          <Text as="label" mt="1.5rem" fontWeight="600">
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
        Divisão de Atendimento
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
              <Div as="td" mr="0.25rem">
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

              <Div as="td" ml="0.25rem">
                <Text fontWeight="700">Divisão de Atendimento</Text>
              </Div>
            </Div>

            <GridNone as="tr" gridTemplateColumns="repeat(3, 1fr)">
              <Div as="th" justifySelf="start">
                Divisão de Atendimento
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
            {areas.map((area, index) => {
              return (
                <Grid
                  key={area.id}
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
                      {area.name}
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
                      bg={area?.active ? 'blue-positive' : 'dark-primary-200'}
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() => updatedAreaStatus(area.id!, index)}
                    >
                      <Text color="white" fontSize="0.9rem">
                        {area?.active ? 'Ativo' : 'Inativo'}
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
        <Img src="/images/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default Area;
