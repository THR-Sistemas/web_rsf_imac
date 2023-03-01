/* eslint-disable @typescript-eslint/no-unused-vars */
import DivCenter from '../../components/styled/Containers/CenterDiv';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import Button from '../../components/Buttons/DefaultButton';
import React, { useState } from 'react';
import { AxiosError } from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { IPaginate } from 'types/Pagination';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import DataTableTaskCenter from 'components/Tables/DataTableTaskCenter';
import { Pagination, TableHeader } from 'components/Tables/DataTable/types';
import { Controller, useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import FormSelect from 'components/Selects/FormSelect';
import Label from 'components/styled/Containers/Labels';
import Div from 'components/styled/Containers/Div';
import { ITask, TaskOrderingType } from 'types/Task';
import { getAllTasks, IGetAllTasks } from 'services/http/task';
import Select from 'react-select';
import { ISelectOption } from 'types/Select';
import { TasksOrderingOptions } from 'utils/selectOptions';
import { format } from 'date-fns';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import DefaultButton from '../../components/Buttons/DefaultButton';
import Img from 'components/styled/Images/Img';
import { ROUTES } from 'utils/routes';

interface ITableObject {
  date: string;
  text: string;
}

interface IUsersDataTable {
  id: string;
  name: string;
  cpf: string;
  institution?: string;
  organizationalUnit: JSX.Element;
  status: JSX.Element;
  actions: JSX.Element;
}

interface IQueryForm {
  dateSolic: string;
  processNumber: string;
  process: string;
  ordering: ISelectOption<TaskOrderingType>;
}

const TaskCenter = () => {
  const navigate = useNavigate();

  const [solicitations, setSolicitations] = useState<Array<IUsersDataTable>>(
    [],
  );

  const [tasks, setTasks] = useState<Array<any>>([]);

  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;
  const [query, setQuery] = useState<IGetAllTasks>();
  const [showModal, setShowModal] = useState<boolean>(false);

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<IQueryForm>();

  const tableHeader: Array<TableHeader> = [
    { label: 'N° Processo' },
    { label: 'Processo' },
    { label: 'Status' },
    { label: 'Usuário Origem' },
    { label: 'Despacho' },
    { label: 'Data' },
    { label: 'Tempo Processo' },
    { label: 'Tempo Total' },
    { label: 'Ações' },
  ];

  const processFormatted = (process: string) => {
    return (
      <Flex
        alignItems="center"
        justifyContent="flex-start"
        width="100%"
        height="2rem"
        border="0px"
        borderRadius="1rem"
        my="2.5rem"
      >
        <Text fontWeight="400">{process}</Text>
      </Flex>
    );
  };

  const actions = (id: string) => {
    return (
      <Flex
        width="100%"
        height="100%"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        // background="white"
        style={{
          rowGap: '1rem',
        }}
      >
        <Flex
          width="100%"
          alignItems="center"
          justifyContent="center"
          backgroundColor="blue-secondary-300"
          color="white"
          onClick={() => navigate(ROUTES.viewTaskProcess(id))}
          cursor="pointer"
          borderRadius="2rem"
        >
          <img
            id="downloadIcon"
            src="/icons/eye_icon_white.svg"
            height="28rem"
            alt="download"
          />
          <Text
            fontSize="0.9rem"
            fontWeight="600"
            display={{
              xxsm: 'none',
              xsm: 'none',
              md: 'none',
              lg: 'block',
            }}
            ml="0.75rem"
          >
            Visualizar
          </Text>
        </Flex>

        <Flex
          width="100%"
          alignItems="center"
          justifyContent="center"
          backgroundColor="green-check"
          color="white"
          onClick={() => navigate(ROUTES.dispatch)}
          cursor="pointer"
          borderRadius="2rem"
        >
          <img
            id="downloadIcon"
            src="/icons/dispatch_icon.svg"
            height="28rem"
            alt="download"
          />
          <Text
            fontSize="0.9rem"
            fontWeight="600"
            display={{
              xxsm: 'none',
              xsm: 'none',
              md: 'none',
              lg: 'block',
            }}
            ml="0.5rem"
          >
            Despachar
          </Text>
        </Flex>
      </Flex>
    );
  };

  const { isLoading: areTasksLoading, isRefetching } = useQuery<
    IPaginate<ITask>,
    AxiosError<ResponseErrors>,
    IPaginate<ITask>
  >(
    ['getAllTasks', pages, query],
    () =>
      getAllTasks({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        ...query,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<any> = [];

        res?.results.forEach(
          ({ id, code, status, process, dispatch, creation_date }) => {
            const temp = {
              id: String(id),
              processNumber: code,
              process: processFormatted(process),
              status,
              userOrigin: 'Diego - Responsável Divisão de Geoprocessamento',
              dispatch,
              dateSolic: format(new Date(creation_date!), 'dd/MM/yyyy'),
              timeProcess: '18 dias',
              totalTime: '68 dias',
              actions: actions(String(id)),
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

  const handleFilter = () => {
    setPages({
      currentPage: 1,
      totalPages: 0,
    });

    openModal();
  };

  return (
    <>
      {(areTasksLoading || isRefetching) && <LoadingModal />}
      <DivCenter width="100%">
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
              Central de Tarefas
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
                      <img src={'/icons/x.png'} height="10px" alt="close" />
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
                        >
                          Status:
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
                        >
                          Unidade organizacional:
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
                        >
                          Despacho:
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
                        >
                          Data:
                        </Text>
                        <FormInput
                          type="text"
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
                        >
                          Tempo Processo:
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
                        >
                          Tempo Total:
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
                          Ordenar por:
                        </Text>

                        <FormReactSelect
                          control={control}
                          label=""
                          clearable
                          options={TasksOrderingOptions}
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
                        {/* <DefaultButtonBlack
                        type="button"
                        width="6rem"
                        onClick={() => methods.reset()}
                      >
                        Limpar
                      </DefaultButtonBlack> */}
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
          <DataTableTaskCenter
            tableHeader={tableHeader}
            tableData={tasks}
            columns={[
              'processNumber',
              'process',
              'status',
              'userOrigin',
              'dispatch',
              'dateSolic',
              'timeProcess',
              'totalTime',
              'actions',
            ]}
            hasPagination={true}
            pagination={pages}
            setPagination={setPages}
          ></DataTableTaskCenter>
        </Flex>
      </DivCenter>
    </>
  );
};

export { TaskCenter };
