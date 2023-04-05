import React, { useEffect, useRef, useState } from 'react';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import Button from '../../components/Buttons/DefaultButton';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { IPaginate } from 'types/Pagination';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { Pagination, TableHeader } from 'components/Tables/DataTable/types';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import Label from 'components/styled/Containers/Labels';
import Div from 'components/styled/Containers/Div';
import { TableWithGap } from 'components/Tables/TableWithGap';
import Modal from 'components/Modal';
import Grid from 'components/styled/Containers/Grid';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import H3 from 'components/styled/Texts/H3';
import Img from 'components/styled/Images/Img';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import DataTableSolicitation from 'components/Tables/DataTableSolicitation';
import { format } from 'date-fns';
import { ISelectOption } from 'types/Select';
import {
  SolicitationStatusOrderingType,
  ITask,
  TaskOrderingType,
} from 'types/Task';
import { SolicitationEnum } from 'utils/enums/solicitations.enum';
import {
  SolicitationOrderingOptions,
  TasksStatusOrderingOptions,
} from 'utils/selectOptions';
import { setColorAcordingToProcessStatus } from 'utils/statusColor';
import {
  getLicensePdfById,
  getMyTasks,
  getTaskById,
  IGetAllTasks,
  ILicensePdf,
} from 'services/http/task';

interface ITableObject {
  date: string;
  text: string;
}

interface ITaskDataTable {
  id: string;
  dateSolic: string;
  processNumber: string;
  process: JSX.Element;
  status: JSX.Element;
  actions: JSX.Element;
}

interface ITasksQueryForm {
  offset?: number;
  dateSolic?: string;
  processNumber?: string;
  process?: string;
  status?: ISelectOption<SolicitationStatusOrderingType>;
  ordering?: ISelectOption<TaskOrderingType>;
}

const Requests = () => {
  const [tasks, setTasks] = useState<Array<ITaskDataTable>>([]);

  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;

  const [query, setQuery] = useState<IGetAllTasks>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const modalMovementRef = useRef<HTMLDivElement>(null);
  const [showViewProcessModal, setShowViewProcessModal] =
    useState<boolean>(false);
  const [tableBodyState, setTableBodyState] = useState<ITableObject[][]>([]);
  const [base64File, setBase64File] = useState('');

  const { mutate: getLicensePdf, isLoading: isPdfLoading } = useMutation<
    ILicensePdf,
    AxiosError<ResponseErrors>,
    string
  >((id) => getLicensePdfById(id), {
    onSuccess: (res) => {
      setBase64File(res.file);
    },
    onError: (error) => toast.error(parseErrors(error)),
  });

  const {
    mutate,
    data: taskData,
    isLoading: isTaskLoading,
  } = useMutation<ITask, AxiosError<ResponseErrors>, string>(
    (id) => getTaskById(id),
    {
      onSuccess: (res) => {
        if (res.status === 'licenca_emitida') {
          getLicensePdf(res.id);
        }

        const tableData: ITableObject[][] = [];

        if (res.movements.length >= 1) {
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

          tableData.push(originSector, destinySector);

          setTableBodyState(tableData!);
        } else {
          setTableBodyState([]);
        }
      },
      onError: (error: AxiosError<ResponseErrors, any> | undefined) => {
        toast.error(parseErrors(error));
      },
    },
  );

  const tableHeaders = ['Setor de Origem', 'Setor de destino'];
  const columnsSizesInPercentage = [35, 65];
  const areColumnsEquallySized = false;

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<ITasksQueryForm>();

  const tableHeader: Array<TableHeader> = [
    { label: 'Data da solicitação' },
    { label: 'N° Processo' },
    { label: 'Processo' },
    { label: 'Visualizar Processo' },
    { label: 'Status' },
  ];

  const statusFormatted = (statusText: string) => {
    return (
      <Flex justifyContent="center">
        <Flex
          alignItems="center"
          justifyContent={{
            xxsm: 'center',
            xsm: 'center',
            sm: 'center',
            md: 'center',
            lg: 'flex-start',
            xl: 'flex-start',
            '2xl': 'flex-start',
          }}
          width={{
            xxsm: '8rem',
            xsm: '8rem',
            sm: '6rem',
            md: '7rem',
            lg: '10rem',
            xl: '12rem',
            '2xl': '15rem',
          }}
          height="2rem"
          ml="0.75rem"
          border="0px"
          borderRadius="1rem"
          color="#fff"
          pl={{
            xxsm: '0rem',
            xsm: '0rem',
            sm: '1rem',
            md: '1rem',
            lg: '1rem',
            xl: '1rem',
            '2xl': '1rem',
          }}
          backgroundColor={setColorAcordingToProcessStatus(statusText)}
        >
          <Text
            textAlign="left"
            fontWeight="600"
            fontSize={{
              xxsm: '0.6rem',
              xsm: '0.6rem',
              md: '0.6rem',
              lg: '0.7rem',
              xl: '0.9rem',
              '2xl': '0.9rem',
            }}
          >
            {statusText}
          </Text>
        </Flex>
      </Flex>
    );
  };

  const textFormatted = (statusText: string) => {
    return (
      <Flex alignItems="center" width="100%">
        <Text
          fontSize={{
            xxsm: '1rem',
            xsm: '1rem',
            sm: '0.6rem',
            md: '0.6rem',
            lg: '0.7rem',
            xl: '0.8rem',
            '2xl': '0.9rem',
          }}
        >
          {statusText}
        </Text>
      </Flex>
    );
  };

  const actions = (id: string) => {
    return (
      <Flex
        justifyContent="center"
        width={{
          xxsm: '100%',
          xsm: '100%',
          md: '100%',
          lg: '75%',
          xl: '65%',
          '2xl': '55%',
        }}
      >
        <Div
          onClick={() => {
            setShowViewProcessModal(!showViewProcessModal);
            mutate(id);
          }}
          cursor="pointer"
        >
          <img
            id="downloadIcon"
            src="/icons/document_download_icon.svg"
            height="28rem"
            alt="download"
          />
        </Div>
      </Flex>
    );
  };

  const { isLoading: areTasksLoading, isRefetching } = useQuery<
    IPaginate<ITask>,
    AxiosError<ResponseErrors>,
    IPaginate<ITask>
  >(
    ['getMyTasks', pages, query],
    () =>
      getMyTasks({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        ...query,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<ITaskDataTable> = [];

        res?.results.forEach(
          ({ id, creation_date, process_number, process, status }) => {
            const temp = {
              id: String(id),
              dateSolic: format(new Date(creation_date!), 'dd/MM/yyyy'),
              processNumber: process_number,
              process: textFormatted(process),
              actions: actions(String(id)),
              status: statusFormatted(
                SolicitationEnum[status as keyof typeof SolicitationEnum],
              ),
            };

            dataForTable.push(temp);
          },
        );

        setTasks(dataForTable);
        setPages({
          currentPage: pages.currentPage,
          totalPages: Math.ceil(res?.count / maxRowNumber),
        });
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const openModal = () => {
    setTimeout(() => {
      setShowModal((prev) => !prev);
      reset();
    }, 100);
  };

  const handleFilter = (data: ITasksQueryForm) => {
    setQuery({
      ...query,
      year: data?.dateSolic?.split('-')[0],
      month: data?.dateSolic?.split('-')[1],
      day: data?.dateSolic?.split('-')[2],
      process_number: data?.processNumber,
      process: data?.process,
      status: data?.status?.value,
      ordering: data?.ordering?.value,
    });

    setPages({
      currentPage: 1,
      totalPages: 0,
    });

    openModal();
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const targetElement = event.target as Element;
      const divElement = modalRef.current as HTMLDivElement;
      const divMovementElement = modalMovementRef.current as HTMLDivElement;

      if (
        divElement &&
        !divElement.contains(event.target as Node) &&
        targetElement.tagName !== 'svg' &&
        targetElement.tagName !== 'path'
      ) {
        openModal();
      }

      if (
        divMovementElement &&
        !divMovementElement.contains(event.target as Node)
      ) {
        setShowViewProcessModal(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [modalRef, modalMovementRef]);

  return (
    <>
      {(areTasksLoading || isRefetching || isTaskLoading || isPdfLoading) && (
        <LoadingModal />
      )}
      <Flex
        width="100%"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
      >
        <Modal width="75%" show={showViewProcessModal}>
          <Flex
            ref={modalMovementRef}
            padding="2rem"
            alignItems="center"
            justifyContent="center"
            flexDirection="column"
            position="relative"
          >
            <Img
              onClick={() => setShowViewProcessModal(false)}
              cursor="pointer"
              src="/icons/x.svg"
              position="absolute"
              right="1rem"
              top="1rem"
            ></Img>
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
                px={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  sm: '2rem',
                  md: '3.75rem',
                }}
                fontWeight="600"
                fontSize="1.5rem"
                color="dark-primary-800"
              >
                {taskData?.process_number}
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
              <Text
                mb="0.875rem"
                fontWeight="400"
                color="dark-primary-800"
                textAlign={{
                  xxsm: 'center',
                  xsm: 'center',
                  md: 'left',
                }}
              >
                Tipo de Processo: <Text as="b">Licenciamento</Text>
              </Text>

              <Text
                mb="0.875rem"
                fontWeight="400"
                color="dark-primary-800"
                textAlign={{
                  xxsm: 'center',
                  xsm: 'center',
                  md: 'left',
                }}
              >
                Representante Legal:{' '}
                <Text as="b">
                  {taskData?.property?.local_representatives[0]?.name
                    ? taskData?.property?.local_representatives[0]?.name
                    : 'Nenhum interessado'}
                </Text>
              </Text>

              <Text
                mb="0.875rem"
                fontWeight="400"
                color="dark-primary-800"
                textAlign={{
                  xxsm: 'center',
                  xsm: 'center',
                  md: 'left',
                }}
              >
                Situação:{' '}
                <Text as="b">
                  {
                    SolicitationEnum[
                      taskData?.status as keyof typeof SolicitationEnum
                    ]
                  }
                </Text>
              </Text>

              <Text
                mb="0.875rem"
                fontWeight="400"
                color="dark-primary-800"
                textAlign={{
                  xxsm: 'center',
                  xsm: 'center',
                  md: 'left',
                }}
              >
                Propriedade: <Text as="b">{taskData?.property?.name}</Text>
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

            <Div maxWidth="896px" width="100%" mb="2.75rem">
              {tableBodyState.length >= 1 ? (
                <>
                  <TableWithGap
                    tableBody={tableBodyState}
                    tableHeaders={tableHeaders}
                    areColumnsEquallySized={areColumnsEquallySized}
                    columnsSizesInPercentage={columnsSizesInPercentage}
                  ></TableWithGap>
                </>
              ) : (
                <>
                  <Flex
                    width="100%"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Text
                      fontSize="1rem"
                      fontWeight="400"
                      color="dark-primary-800"
                      textAlign="center"
                    >
                      Processo sem movimentação...
                    </Text>
                  </Flex>
                </>
              )}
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

            {taskData?.status !== 'licenca_emitida' ? (
              <>
                <Flex cursor="not-allowed">
                  <Img
                    mr="0.5rem"
                    color="dark-primary-800"
                    cursor="not-allowed"
                    src="/icons/printer_icon.svg"
                  ></Img>

                  <Text fontWeight="500" color="dark-primary-100">
                    Visualizar
                  </Text>
                </Flex>
              </>
            ) : (
              <>
                <Flex
                  as="a"
                  href={`data:application/pdf;base64,${base64File}`}
                  download
                  style={{ textDecoration: 'none' }}
                  cursor="pointer"
                >
                  <Img
                    mr="0.5rem"
                    color="dark-primary-800"
                    cursor="pointer"
                    src="/icons/printer_icon_black.svg"
                  ></Img>

                  <Text fontWeight="500" color="dark-primary-800">
                    Visualizar
                  </Text>
                </Flex>
              </>
            )}
          </Flex>
        </Modal>

        <Flex
          width="100%"
          my="2rem"
          mb="3rem"
          justifyContent="center"
          alignContent="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
          style={{ rowGap: '1rem' }}
        >
          <Link to="/">
            <DefaultButton
              height="2.125rem"
              minWidth="5.75rem"
              backgroundColor="#D4D8DE"
              border="none"
              borderRadius="100px"
              ml={{
                xxsm: '0rem',
                xsm: '0rem',
                md: '2rem',
              }}
              style={{ alignSelf: 'center', cursor: 'pointer' }}
            >
              <Img
                src="/icons/arrow_left.svg"
                size="0.75rem"
                mr="0.25rem"
              ></Img>
              Voltar
            </DefaultButton>
          </Link>
          <Flex
            marginX="auto"
            alignItems="center"
            flexDirection={{
              xxs: 'column',
              lg: 'row',
            }}
            style={{ rowGap: '1rem' }}
          >
            <Text
              as="h1"
              color="green-primary-700"
              fontSize={{
                xxsm: '1.2rem',
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '2rem',
              }}
              textAlign="center"
              mr={{
                xxsm: '0rem',
                xsm: '0rem',
                md: '2rem',
              }}
            >
              Minhas Solicitações
            </Text>
            <Flex
              position="relative"
              alignItems="center"
              justifyContent="center"
            >
              <Flex
                alignItems="center"
                justifyContent="center"
                cursor="pointer"
                onClick={openModal}
              >
                <img
                  id="filterIcon"
                  src="/icons/filter.svg"
                  height="20px"
                  alt="filter"
                />

                <Text fontWeight="700" color="dark-primary-600">
                  Filtro
                </Text>
              </Flex>
              {showModal ? (
                <form
                  onSubmit={handleSubmit(handleFilter)}
                  className="formFilter"
                >
                  <Flex
                    ref={modalRef}
                    justifyContent="center"
                    alignItems="center"
                    width={{
                      xxsm: '16rem',
                      xsm: '19rem',
                      md: '22rem',
                      lg: '25rem',
                    }}
                    position="absolute"
                    top="2rem"
                    left={{
                      xxsm: '-8rem',
                      xsm: '-8rem',
                      md: '-12rem',
                      lg: '-10rem',
                      xl: '0rem',
                    }}
                    background="#FFFFFF"
                    borderRadius="0.5rem"
                    className="shadow"
                  >
                    <Div
                      py="0.75rem"
                      position="absolute"
                      right="3%"
                      top="0%"
                      onClick={openModal}
                      cursor="pointer"
                    >
                      <img src={'/icons/x.svg'} height="10px" alt="close" />
                    </Div>

                    <Flex
                      width="100%"
                      height="100%"
                      py="1rem"
                      px="1rem"
                      flexDirection="column"
                      justifyContent="center"
                    >
                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
                          Data da solicitação:
                        </Text>

                        <FormInput
                          type="date"
                          width="100%"
                          height="2.5rem"
                          label={''}
                          register={register}
                          validationName="dateSolic"
                          errors={errors?.dateSolic}
                          border="1px solid #9CDBAD"
                        />
                      </Label>

                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                          mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                        >
                          Número do processo:
                        </Text>

                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="processNumber"
                          errors={errors?.processNumber}
                          border="1px solid #9CDBAD"
                          mask="aa-9999/9999"
                        />
                      </Label>

                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
                          Processo:
                        </Text>

                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="process"
                          errors={errors?.process}
                          border="1px solid #9CDBAD"
                        />
                      </Label>

                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                          mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                        >
                          Status:
                        </Text>

                        <FormReactSelect
                          control={control}
                          label=""
                          clearable
                          options={TasksStatusOrderingOptions}
                          validationName="status"
                          selectStyles={{
                            control: (baseStyles) => ({
                              ...baseStyles,
                              borderColor: '#9CDBAD !important',
                              outline: 'none',
                              borderRadius: '0.6rem',
                              height: '2.5rem',
                            }),
                            container: (baseStyles) => ({
                              ...baseStyles,
                              outline: 'none',
                            }),
                          }}
                        ></FormReactSelect>
                      </Label>

                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                          mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                        >
                          Ordenar por:
                        </Text>
                        <FormReactSelect
                          control={control}
                          label=""
                          clearable
                          options={SolicitationOrderingOptions}
                          validationName="ordering"
                          selectStyles={{
                            control: (baseStyles) => ({
                              ...baseStyles,
                              borderColor: '#9CDBAD !important',
                              outline: 'none',
                              borderRadius: '0.6rem',
                              height: '2.5rem',
                            }),
                            container: (baseStyles) => ({
                              ...baseStyles,
                              outline: 'none',
                            }),
                          }}
                        ></FormReactSelect>
                      </Label>
                      <Flex py="1rem" justifyContent="flex-end">
                        <Button
                          type="submit"
                          backgroundColor="blue-positive"
                          width="6rem"
                        >
                          Aceitar
                        </Button>
                      </Flex>
                    </Flex>
                  </Flex>
                </form>
              ) : null}
            </Flex>
          </Flex>
        </Flex>

        <Flex
          width="90%"
          my="1rem"
          justifyContent="center"
          alignContent="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
          marginBottom="-5px"
        >
          <DataTableSolicitation
            tableHeader={tableHeader}
            tableData={tasks}
            columns={[
              'dateSolic',
              'processNumber',
              'process',
              'actions',
              'status',
            ]}
            hasPagination={true}
            pagination={pages}
            setPagination={setPages}
          ></DataTableSolicitation>
        </Flex>
      </Flex>
    </>
  );
};

export default Requests;
