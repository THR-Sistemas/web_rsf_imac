import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import DataTable from 'components/Tables/DataTable';
import { Pagination, TableHeader } from 'components/Tables/DataTable/types';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Button from '../../components/Buttons/DefaultButton';
import { ISelectOption } from 'types/Select';
import FormInput from 'components/Inputs/FormInput';
import Label from 'components/styled/Containers/Labels';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { useForm } from 'react-hook-form';
import { PersonalLicenseOrderingType } from 'types/Properties';
import { PersonalLicensesOrderingOptions } from 'utils/selectOptions';
import { toast } from 'react-toastify';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { IPaginate } from 'types/Pagination';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { format } from 'date-fns';
import { getMyTasks } from 'services/http/task';
import { ITask } from 'types/Task';
import { LoadingModal } from 'components/LoadingModal';

interface PersonalLicensesDataTable {
  id: string;
  issueDate: string;
  licenseNumber: string;
  licenseTypology: string;
  activity: string;
  dueDate: string;
  license: JSX.Element;
  status: JSX.Element;
  requestRenewal: JSX.Element;
}

interface IPersonalLicensesQueryForm {
  issueDate: string;
  licenseNumber: string;
  licenseTypology: string;
  activity: string;
  dueDate: string;
  status: string;
  ordering: ISelectOption<PersonalLicenseOrderingType>;
}

const PersonalLicenses = () => {
  const navigate = useNavigate();
  const [personalLicenses, setPersonalLicenses] = useState<
    Array<PersonalLicensesDataTable>
  >([]);
  const [query, setQuery] = useState<any>();
  // const [query, setQuery] = useState<IPersonalLicensesQuery>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;

  const tableHeader: Array<TableHeader> = [
    { label: 'Data da emissão' },
    { label: 'N° Licença' },
    { label: 'Tipologia da Licença' },
    { label: 'Atividade' },
    { label: 'Data de vencimento' },
    { label: 'Licença' },
    { label: 'Status' },
    { label: 'Solicitar Renovação' },
  ];

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<IPersonalLicensesQueryForm>();

  const displayLinkColumn = (id: string) => {
    return (
      <Flex
        justifyContent={{
          xxsm: 'start',
          xsm: 'start',
          sm: 'center',
          md: 'center',
        }}
        width={{
          xxsm: '100%',
          xsm: '90%',
          sm: '80%',
          md: '80%',
          lg: '60%',
          xl: '45%',
          '2xl': '35%',
        }}
      >
        <Link to={`/${id}`}>
          <img
            src="/icons/document_download_icon.svg"
            alt="Download Icon"
          ></img>
        </Link>
      </Flex>
    );
  };

  const displayRequestRenewalColumn = (id: string) => {
    return (
      <Flex
        width="100%"
        height="100%"
        alignItems="center"
        justifyContent="center"
      >
        <Flex
          justifyContent="center"
          alignItems="center"
          width="55%"
          height="100%"
          bg="dark-primary-100"
          border="0px"
          borderRadius="1rem"
          cursor="pointer"
          p="1rem"
          onClick={() => navigate(`/${id}`)}
        >
          <Img src="/icons/update_icon.svg" cursor="pointer" />
        </Flex>
      </Flex>
    );
  };

  const textFormatted = (statusText: string) => {
    return (
      <Text
        fontWeight="500"
        color={statusText === 'Vencida' ? 'red-negative' : 'blue-positive'}
      >
        {statusText}
      </Text>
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
        status: 'licenca_emitida',
        ...query,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<PersonalLicensesDataTable> = [];

        res?.results.forEach(
          ({
            id,
            creation_date,
            license_number,
            modified_date,
            solicitation,
          }) => {
            const temp = {
              id: String(id),
              issueDate: format(new Date(creation_date!), 'dd/MM/yyyy'),
              licenseNumber: license_number,
              licenseTypology: solicitation.typology.name,
              activity: solicitation.activity.name,
              dueDate: format(new Date(modified_date!), 'dd/MM/yyyy')!,
              license: displayLinkColumn(String(id)),
              status: textFormatted('Vencida'),
              requestRenewal: displayRequestRenewalColumn(String(id)),
            };

            dataForTable.push(temp);
          },
        );

        setPersonalLicenses(dataForTable);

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

  const handleFilter = (data: IPersonalLicensesQueryForm) => {
    setQuery({
      ...query,
      issueDate: data?.issueDate,
      licenseNumber: data?.licenseNumber,
      dueDate: data?.dueDate,
      status: data?.status,
      // ordering: data?.ordering?.value,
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

  return (
    <>
      {(areTasksLoading || isRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        px="1.25rem"
        my="1rem"
        alignItems="center"
        justifyContent="center"
        flexDirection={{
          xxsm: 'column',
          xsm: 'column',
          md: 'row',
        }}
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
            <Img src="/icons/arrow_left.svg" size="0.75rem" mr="0.25rem"></Img>
            Voltar
          </DefaultButton>
        </Link>
        <Flex
          width="100%"
          my="1rem"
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
            Minhas Licenças
          </Text>

          <Flex position="relative" alignItems="center" justifyContent="center">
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
                        options={PersonalLicensesOrderingOptions}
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
                      <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                        Data da emissão:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="issueDate"
                        errors={errors?.issueDate}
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
                        Número do Processo:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="licenseNumber"
                        errors={errors?.licenseNumber}
                        border="1px solid #9CDBAD"
                        mask="aa-9999/9999"
                      />
                    </Label>
                    <Label>
                      <Text
                        fontSize="0.9rem"
                        fontWeight="600"
                        color="#353D49"
                        mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                      >
                        Tipologia da Licença:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="licenseTypology"
                        errors={errors?.licenseTypology}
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
                        Atividade:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="activity"
                        errors={errors?.activity}
                        border="1px solid #9CDBAD"
                      />
                    </Label>

                    <Label>
                      <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                        Data de vencimento:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="dueDate"
                        errors={errors?.dueDate}
                        border="1px solid #9CDBAD"
                      />
                    </Label>

                    <Label>
                      <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                        Status:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="status"
                        errors={errors?.status}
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
        px="2rem"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        alignItems="center"
      >
        <DataTable
          tableHeader={tableHeader}
          tableData={personalLicenses}
          columns={[
            'issueDate',
            'licenseNumber',
            'licenseTypology',
            'activity',
            'dueDate',
            'license',
            'status',
            'requestRenewal',
          ]}
          hasPagination={true}
          pagination={pages}
          setPagination={setPages}
        ></DataTable>
      </Flex>
      <Flex
        width="100%"
        justifyContent="center"
        mt="1.25rem"
        mb={{
          xxsm: '1rem',
          xsm: '1rem',
          md: '0rem',
        }}
      >
        <Img
          src="/icons/brasil_icon.svg"
          position="absolute"
          right="2rem"
          bottom="1rem"
          display={{
            xxsm: 'none',
            xsm: 'none',
            md: 'inline',
          }}
        />
      </Flex>
    </>
  );
};

export { PersonalLicenses };
