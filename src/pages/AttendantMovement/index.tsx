/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from 'react';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import { TableWithDetails } from 'components/Tables/TableWithDetails';
import Grid from 'components/styled/Containers/Grid';
import H3 from 'components/styled/Texts/H3';
import Img from 'components/styled/Images/Img';
import Div from 'components/styled/Containers/Div';
import DefaultButton from 'components/Buttons/DefaultButton';
import { useNavigate, useParams } from 'react-router-dom';
import Label from 'components/styled/Containers/Labels';
import Input from 'components/styled/Inputs/Input';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getTaskById } from 'services/http/task';
import { IMovements, ITask } from 'types/Task';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { SolicitationEnum } from 'utils/enums/solicitations.enum';
import { format } from 'date-fns';
import { TableWithGap } from 'components/Tables/TableWithGap';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';

interface ITableObject {
  date?: string;
  text?: string;
  days?: number;
  actions?: JSX.Element;
}

interface IProcessForm {
  date?: string;
  responsible?: string;
  dispatch?: string;
}

const AttendantMovement = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const [showModal, setShowModal] = useState<boolean>(false);

  const [canShowInfo, setCanShowInfo] = useState<boolean[]>([]);

  const [tableBodyState, setTableBodyState] = useState<ITableObject[][]>([]);

  const { register, setValue } = useForm<IProcessForm>();

  const handleSets = (data: IMovements) => {
    if (!data) return;

    setValue('date', format(new Date(data!.modified_date!), 'dd/MM/yyyy'));
    setValue('dispatch', data?.task);
    setValue('responsible', data?.organization_unit_in);
  };

  // const formDetails = (index: number) => {
  //   console.log(index);

  //   return (
  //     <>
  //       {/* {showModal && ( */}
  //       <form>
  //         <Flex
  //           width="100%"
  //           justifyContent="center"
  //           alignItems="center"
  //           flexDirection={{
  //             xxsm: 'column',
  //             xsm: 'column',
  //             md: 'row',
  //           }}
  //           pb="2rem"
  //         >
  //           <Label
  //             width={{
  //               xxsm: '100%',
  //               xsm: '100%',
  //               md: '50%',
  //             }}
  //           >
  //             <Text fontSize="1rem" fontWeight="400" color="dark-primary-800">
  //               Data
  //             </Text>
  //             <FormInput
  //               type="text"
  //               width="100%"
  //               height="3rem"
  //               border="1px solid #DCDCDC"
  //               backgroundColor="#ECEDF1"
  //               fontWeight="400"
  //               color="dark-primary-800"
  //               borderRadius="0.6rem"
  //               fontSize="1rem"
  //               disabled
  //               label=""
  //               register={register}
  //               validationName="date"
  //             />
  //           </Label>

  //           <Label width="100%">
  //             <Text fontSize="1rem" fontWeight="400" color="dark-primary-800">
  //               Responsável
  //             </Text>
  //             <FormInput
  //               type="text"
  //               width="100%"
  //               height="3rem"
  //               border="1px solid #DCDCDC"
  //               backgroundColor="#ECEDF1"
  //               fontWeight="400"
  //               color="dark-primary-800"
  //               borderRadius="0.6rem"
  //               fontSize="1rem"
  //               disabled
  //               label=""
  //               register={register}
  //               validationName="responsible"
  //             />
  //           </Label>

  //           <Label width="100%">
  //             <Text fontSize="1rem" fontWeight="400" color="dark-primary-800">
  //               Despacho
  //             </Text>
  //             <FormInput
  //               type="text"
  //               width="100%"
  //               height="3rem"
  //               border="1px solid #DCDCDC"
  //               backgroundColor="#ECEDF1"
  //               fontWeight="400"
  //               color="dark-primary-800"
  //               borderRadius="0.6rem"
  //               fontSize="1rem"
  //               disabled
  //               label=""
  //               register={register}
  //               validationName="dispatch"
  //             />
  //           </Label>
  //         </Flex>
  //       </form>
  //       {/* )} */}
  //       );
  //     </>
  //   );
  // };

  const handleDetail = (movements: IMovements, index: number) => {
    window.scrollTo(0, 0);

    setCanShowInfo([]);

    setShowModal(true);

    let tempCanShowInfo = structuredClone(canShowInfo);

    tempCanShowInfo[index] =
      typeof tempCanShowInfo[index] === 'boolean'
        ? !tempCanShowInfo[index]
        : true;

    // tempCanShowInfo[index] = !tempCanShowInfo[index];

    handleSets(movements);

    setCanShowInfo(tempCanShowInfo);
  };

  const actions = (movements: IMovements, movementId: number) => {
    return (
      <Flex
        width="100%"
        zIndex="1000"
        justifyContent="center"
        alignItems="center"
        cursor="pointer"
        onClick={() => {
          handleDetail(movements, movementId);
        }}
      >
        <Img
          src={
            canShowInfo[movementId]
              ? '/icons/details_icon_open.svg'
              : '/icons/details_icon.svg'
          }
          cursor="pointer"
        />
      </Flex>
    );
  };

  const {
    data: taskData,
    isLoading: isTaskLoading,
    isRefetching,
  } = useQuery<ITask, AxiosError<ResponseErrors>, ITask>(
    ['getTaskById', canShowInfo],
    () => getTaskById(id!),
    {
      onSuccess: (res) => {
        const tableData: ITableObject[][] = [];

        const originSector = res?.movements?.map((movement) => {
          return {
            date: format(new Date(movement.modified_date!), 'dd/MM/yyyy'),
            text: movement.organization_unit_in,
          };
        });

        const destinySector = res?.movements?.map((movement) => {
          return {
            date: format(new Date(movement.creation_date!), 'dd/MM/yyyy'),
            text: movement.organization_unit_to,
          };
        });

        const daysQuantity = res?.movements?.map((movement, index) => {
          return {
            days: movement.days,
            actions: actions(movement, index),
          };
        });

        tableData.push(originSector, destinySector, daysQuantity);

        setTableBodyState(tableData!);
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  // console.log(taskData, 'taskData');

  const tableHeaders = [
    'Setor de Origem',
    'Setor de Destino',
    'Qtd. dias / Detalhes',
  ];

  const columnsSizesInPercentage = [35, 65];
  const areColumnsEquallySized = true;
  const headersSizesInPercentage = [35, 65];
  const areHeadersEquallySized = false;

  // useEffect(() => {
  //   if (!taskData) return;

  //   // console.log(taskData);

  //   setValue('date', format(new Date(taskData!.creation_date!), 'dd/MM/yyyy'));
  //   setValue('dispatch', taskData?.dispatch);
  //   setValue('responsible', taskData?.organization_unit?.name);
  // }, [setValue, taskData, canShowInfo]);

  return (
    <>
      {(isTaskLoading || isRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        flexDirection="column"
        justifyContent="center"
        px={{
          xxsm: '0rem',
          xsm: '0rem',
          sm: '2rem',
          md: '4rem',
          lg: '8rem',
          xl: '10rem',
          '2xl': '10rem',
        }}
      >
        <Flex
          p="1rem"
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
          <Text
            mb="0.375rem"
            fontWeight="400"
            color="dark-primary-800"
            textAlign="center"
          >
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
              textAlign="center"
              px="3.75rem"
              fontWeight="600"
              fontSize="1.5rem"
              color="dark-primary-800"
            >
              {taskData?.code}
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
            <Text mb="0.875rem" fontWeight="400" color="dark-primary-800">
              Tipo de Processo: <Text as="b">Licenciamento</Text>{' '}
            </Text>
            <Text mb="0.875rem" fontWeight="400" color="dark-primary-800">
              Interessado:{' '}
              <Text as="b">
                {taskData?.property?.local_representatives[0]?.name
                  ? taskData?.property?.local_representatives[0]?.name
                  : 'Nenhum interessado'}
              </Text>{' '}
            </Text>
            <Text mb="0.875rem" fontWeight="400" color="dark-primary-800">
              Situação:{' '}
              <Text as="b">
                {
                  SolicitationEnum[
                    taskData?.status as keyof typeof SolicitationEnum
                  ]
                }
              </Text>{' '}
            </Text>
            <Text mb="0.875rem" fontWeight="400" color="dark-primary-800">
              Empreendimento: <Text as="b">{taskData?.property.name}</Text>{' '}
            </Text>
          </Grid>

          <Div
            my="1.875rem"
            as="hr"
            width="100%"
            backgroundColor="dark-primary-600"
          />

          <H3
            textAlign="center"
            mb="1.875rem"
            fontSize="1.375rem"
            fontWeight="700"
            color="dark-primary-700"
          >
            Movimentação do Processo
          </H3>

          <Div width="100%" mb="2.75rem">
            {showModal ? (
              <form>
                <Flex
                  width="100%"
                  justifyContent="center"
                  alignItems="center"
                  flexDirection={{
                    xxsm: 'column',
                    xsm: 'column',
                    md: 'row',
                  }}
                  pb="2rem"
                >
                  <Label
                    width={{
                      xxsm: '100%',
                      xsm: '100%',
                      md: '50%',
                    }}
                  >
                    <Text
                      fontSize="1rem"
                      fontWeight="400"
                      color="dark-primary-800"
                    >
                      Data
                    </Text>
                    <FormInput
                      type="text"
                      width="100%"
                      height="3rem"
                      border="1px solid #DCDCDC"
                      backgroundColor="#ECEDF1"
                      fontWeight="400"
                      color="dark-primary-800"
                      borderRadius="0.6rem"
                      fontSize="1rem"
                      disabled
                      label=""
                      register={register}
                      validationName="date"
                    />
                  </Label>

                  <Label width="100%">
                    <Text
                      fontSize="1rem"
                      fontWeight="400"
                      color="dark-primary-800"
                    >
                      Responsável
                    </Text>
                    <FormInput
                      type="text"
                      width="100%"
                      height="3rem"
                      border="1px solid #DCDCDC"
                      backgroundColor="#ECEDF1"
                      fontWeight="400"
                      color="dark-primary-800"
                      borderRadius="0.6rem"
                      fontSize="1rem"
                      disabled
                      label=""
                      register={register}
                      validationName="responsible"
                    />
                  </Label>

                  <Label width="100%">
                    <Text
                      fontSize="1rem"
                      fontWeight="400"
                      color="dark-primary-800"
                    >
                      Despacho
                    </Text>
                    <FormInput
                      type="text"
                      width="100%"
                      height="3rem"
                      border="1px solid #DCDCDC"
                      backgroundColor="#ECEDF1"
                      fontWeight="400"
                      color="dark-primary-800"
                      borderRadius="0.6rem"
                      fontSize="1rem"
                      disabled
                      label=""
                      register={register}
                      validationName="dispatch"
                    />
                  </Label>
                </Flex>
              </form>
            ) : null}

            {/* {taskData?.movements?.map((_movement, index) => {
              formDetails(index)}
            })} */}

            {/* <Div>
              {taskData?.movements?.map((movement, index) => {
                return (
                  <form>
                    <Flex
                      width="100%"
                      justifyContent="center"
                      alignItems="center"
                      flexDirection={{
                        xxsm: 'column',
                        xsm: 'column',
                        md: 'row',
                      }}
                      pb="2rem"
                    >
                      <Label
                        width={{
                          xxsm: '100%',
                          xsm: '100%',
                          md: '50%',
                        }}
                      >
                        <Text
                          fontSize="1rem"
                          fontWeight="400"
                          color="dark-primary-800"
                        >
                          Data
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="3rem"
                          border="1px solid #DCDCDC"
                          backgroundColor="#ECEDF1"
                          fontWeight="400"
                          color="dark-primary-800"
                          borderRadius="0.6rem"
                          fontSize="1rem"
                          disabled
                          label=""
                          register={register}
                          validationName="date"
                        />
                      </Label>

                      <Label width="100%">
                        <Text
                          fontSize="1rem"
                          fontWeight="400"
                          color="dark-primary-800"
                        >
                          Responsável
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="3rem"
                          border="1px solid #DCDCDC"
                          backgroundColor="#ECEDF1"
                          fontWeight="400"
                          color="dark-primary-800"
                          borderRadius="0.6rem"
                          fontSize="1rem"
                          disabled
                          label=""
                          register={register}
                          validationName="responsible"
                        />
                      </Label>

                      <Label width="100%">
                        <Text
                          fontSize="1rem"
                          fontWeight="400"
                          color="dark-primary-800"
                        >
                          Despacho
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="3rem"
                          border="1px solid #DCDCDC"
                          backgroundColor="#ECEDF1"
                          fontWeight="400"
                          color="dark-primary-800"
                          borderRadius="0.6rem"
                          fontSize="1rem"
                          disabled
                          label=""
                          register={register}
                          validationName="dispatch"
                        />
                      </Label>
                    </Flex>
                  </form>
                );
              })}
            </Div> */}

            {/* <Div>
              {taskData?.movements?.map((movement, index) => {
                console.log(index);

                return (
                  <>
                    {showModal && canShowInfo[index] ? (
                      <form key={index}>
                        <Flex
                          width="100%"
                          justifyContent="center"
                          alignItems="center"
                          flexDirection={{
                            xxsm: 'column',
                            xsm: 'column',
                            md: 'row',
                          }}
                          pb="2rem"
                        >
                          <Label
                            width={{
                              xxsm: '100%',
                              xsm: '100%',
                              md: '50%',
                            }}
                          >
                            <Text
                              fontSize="1rem"
                              fontWeight="400"
                              color="dark-primary-800"
                            >
                              Data
                            </Text>
                            <FormInput
                              type="text"
                              width="100%"
                              height="3rem"
                              border="1px solid #DCDCDC"
                              backgroundColor="#ECEDF1"
                              fontWeight="400"
                              color="dark-primary-800"
                              borderRadius="0.6rem"
                              fontSize="1rem"
                              disabled
                              label=""
                              register={register}
                              validationName="date"
                            />
                          </Label>

                          <Label width="100%">
                            <Text
                              fontSize="1rem"
                              fontWeight="400"
                              color="dark-primary-800"
                            >
                              Responsável
                            </Text>
                            <FormInput
                              type="text"
                              width="100%"
                              height="3rem"
                              border="1px solid #DCDCDC"
                              backgroundColor="#ECEDF1"
                              fontWeight="400"
                              color="dark-primary-800"
                              borderRadius="0.6rem"
                              fontSize="1rem"
                              disabled
                              label=""
                              register={register}
                              validationName="responsible"
                            />
                          </Label>

                          <Label width="100%">
                            <Text
                              fontSize="1rem"
                              fontWeight="400"
                              color="dark-primary-800"
                            >
                              Despacho
                            </Text>
                            <FormInput
                              type="text"
                              width="100%"
                              height="3rem"
                              border="1px solid #DCDCDC"
                              backgroundColor="#ECEDF1"
                              fontWeight="400"
                              color="dark-primary-800"
                              borderRadius="0.6rem"
                              fontSize="1rem"
                              disabled
                              label=""
                              register={register}
                              validationName="dispatch"
                            />
                          </Label>
                        </Flex>
                      </form>
                    ) : null}
                  </>
                );
              })}
            </Div> */}

            <TableWithDetails
              tableBody={tableBodyState}
              tableHeaders={tableHeaders}
              areColumnsEquallySized={areColumnsEquallySized}
              columnsSizesInPercentage={columnsSizesInPercentage}
              areHeadersEquallySized={areHeadersEquallySized}
              headersSizesInPercentage={headersSizesInPercentage}
            >
              {null}
            </TableWithDetails>
          </Div>

          <Flex
            mb="1.875rem"
            flexDirection={{
              xxsm: 'column',
              xsm: 'column',
              md: 'row',
            }}
          >
            <Flex
              alignItems="center"
              justifyContent="center"
              mr="0.5rem"
              fontWeight="400"
              color="dark-primary-800"
            >
              Status:
            </Flex>
            <Flex
              alignItems="center"
              justifyContent="center"
              minHeight="2.125rem"
              px="10%"
              color="dark-primary-800"
              backgroundColor="dark-primary-100"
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
              {
                SolicitationEnum[
                  taskData?.status as keyof typeof SolicitationEnum
                ]
              }
            </Flex>
          </Flex>
          <Text
            mb="2.5rem"
            width="80%"
            textAlign="center"
            fontWeight="400"
            color="dark-primary-800"
          >
            Ficará disponível para visualização e impressão somente após
            aprovação do processo
          </Text>
          <Flex>
            <Img mr="0.5rem" src="/icons/printer_icon.svg"></Img>
            <Text color="dark-primary-100">Imprimir</Text>
          </Flex>
        </Flex>
      </Flex>
    </>
  );
};

export { AttendantMovement };
