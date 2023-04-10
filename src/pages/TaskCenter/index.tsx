import React, { useContext, useEffect, useRef, useState } from 'react';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import Button from '../../components/Buttons/DefaultButton';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { IPaginate } from 'types/Pagination';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import DataTableTaskCenter from 'components/Tables/DataTableTaskCenter';
import { Pagination, TableHeader } from 'components/Tables/DataTable/types';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import Label from 'components/styled/Containers/Labels';
import Div from 'components/styled/Containers/Div';
import {
  ITask,
  SolicitationStatusOrderingType,
  TaskOrderingType,
} from 'types/Task';
import { getMyTasks, IGetAllTasks } from 'services/http/task';
import { ISelectOption } from 'types/Select';
import {
  TasksOrderingOptions,
  TasksStatusOrderingOptions,
} from 'utils/selectOptions';
import { format } from 'date-fns';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Img from 'components/styled/Images/Img';
import { ROUTES } from 'utils/routes';
import { SolicitationEnum } from 'utils/enums/solicitations.enum';
import Select from 'react-select';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import { AuthContext } from 'contexts/Auth/AuthContext';
import { getUserOrganizations } from 'services/http/user';
import { IUserOrganizationUnit } from 'types/User';

interface ITaskDataTable {
  id: string;
  processNumber: string;
  process: string;
  status: SolicitationEnum;
  organizationUnit: string;
  timeProcess: string;
  totalTime: string;
}

interface ITasksQueryForm {
  processNumber: string;
  process: string;
  status?: ISelectOption<SolicitationStatusOrderingType>;
  organizationUnit: string;
  selectOrganizationUnit: ISelectOption | IOrganizationUnit;
  dispatch: string;
  dateSolic: string;
  ordering: ISelectOption<TaskOrderingType>;
}

const TaskCenter = () => {
  const { getUser } = useContext(AuthContext);
  const [tasks, setTasks] = useState<Array<ITaskDataTable>>([]);

  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;
  const [query, setQuery] = useState<IGetAllTasks>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const [organizationUnits, setOrganizationUnits] = useState<
    Array<IUserOrganizationUnit | ISelectOption>
  >([]);
  const [activeOrganization, setActiveOrganization] = useState<ISelectOption>();

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<ITasksQueryForm>();

  const tableHeader: Array<TableHeader> = [
    { label: 'N° Processo' },
    { label: 'Processo' },
    { label: 'Status' },
    { label: 'Origem' },
    { label: 'Despacho' },
    { label: 'Data' },
    { label: 'Tempo Processo' },
    { label: 'Tempo Total' },
    { label: 'Ações' },
  ];

  const {
    isLoading: areOrganizationUnitsLoading,
    isRefetching: isOrganizationUnitsRefetching,
  } = useQuery<
    IPaginate<IUserOrganizationUnit[]>,
    AxiosError<ResponseErrors>,
    IPaginate<IUserOrganizationUnit>
  >(
    ['getUserOrganizations', pages, query],
    () =>
      getUserOrganizations({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        user_uuid: getUser().uuid,
      }),
    {
      onSuccess: (res) => {
        if (!res) return;

        const resFormatted = res?.results?.map((organizationUnit) => {
          return organizationUnit;
        });

        setOrganizationUnits(
          resFormatted?.map((organizationUnitFormatted) => {
            return {
              value: organizationUnitFormatted.organization_unit.id,
              label: organizationUnitFormatted.organization_unit.name,
            };
          }),
        );
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { isLoading: areTasksLoading, isRefetching } = useQuery<
    IPaginate<ITask>,
    AxiosError<ResponseErrors>,
    IPaginate<ITask>
  >(
    ['getMyTasks', pages, query, activeOrganization],
    () =>
      getMyTasks({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        organization_unit: activeOrganization?.label,
        ...query,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<ITaskDataTable> = [];

        res?.results.forEach(
          ({
            id,
            process_number,
            status,
            process,
            creation_date,
            organization_unit,
            organization_unit_in,
            time_total,
            time_process,
          }) => {
            const temp = {
              id: String(id),
              processNumber: process_number,
              process,
              status: SolicitationEnum[status as keyof typeof SolicitationEnum],
              organizationUnit: organization_unit_in?.name,
              dispatch: organization_unit.name,
              dateSolic: format(new Date(creation_date!), 'dd/MM/yyyy'),
              timeProcess: time_process,
              totalTime: time_total,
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

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const targetElement = event.target as Element;
      const divElement = modalRef.current as HTMLDivElement;

      if (
        divElement &&
        !divElement.contains(event.target as Node) &&
        targetElement.tagName !== 'svg' &&
        targetElement.tagName !== 'path'
      ) {
        openModal();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [modalRef]);

  const handleFilter = (data: ITasksQueryForm) => {
    setQuery({
      ...query,
      process_number: data?.processNumber,
      process: data?.process,
      status: data?.status?.value,
      organization_unit_in: data?.organizationUnit,
      organization_unit: data?.dispatch,
      year: data?.dateSolic?.split('-')[0],
      month: data?.dateSolic?.split('-')[1],
      day: data?.dateSolic?.split('-')[2],
      ordering: data?.ordering?.value,
    });

    setPages({
      currentPage: 1,
      totalPages: 0,
    });

    openModal();
  };

  return (
    <>
      {(areTasksLoading ||
        isRefetching ||
        areOrganizationUnitsLoading ||
        isOrganizationUnitsRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
      >
        <Flex
          width="100%"
          my="2rem"
          mb="2rem"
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
          <Link to={ROUTES.dashboard}>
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
                        >
                          Origem:
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={register}
                          validationName="organizationUnit"
                          errors={errors?.organizationUnit}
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
                          validationName="dispatch"
                          errors={errors?.dispatch}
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
          width="100%"
          justifyContent="center"
          alignItems="center"
          mb="1.5rem"
          px="1rem"
        >
          <Select
            isClearable={true}
            isSearchable={true}
            placeholder="Selecione uma Unidade Organizacional"
            name="selectOrganizationUnit"
            options={organizationUnits}
            onChange={(e) => {
              setActiveOrganization(e as ISelectOption);
            }}
            styles={{
              control: (baseStyles) => ({
                ...baseStyles,
                minHeight: '2.5rem',
                border: '1px solid #DCDCDC',
                borderRadius: '0.4rem',
                pl: '1rem',
                fontSize: '1rem',
              }),
              container: (css) => ({
                ...css,
                width: '30rem',
              }),
            }}
          />
        </Flex>

        <Flex
          width="90%"
          justifyContent="center"
          alignContent="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
        >
          <DataTableTaskCenter
            tableHeader={tableHeader}
            tableData={tasks}
            columns={[
              'processNumber',
              'process',
              'status',
              'organizationUnit',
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
      </Flex>
    </>
  );
};

export { TaskCenter };
