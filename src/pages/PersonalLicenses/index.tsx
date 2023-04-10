import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import DataTableLicenses from 'components/Tables/DataTableLicenses';
import {
  Pagination,
  TableHeader,
} from 'components/Tables/DataTableLicenses/types';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Button from '../../components/Buttons/DefaultButton';
import { ISelectOption } from 'types/Select';
import FormInput from 'components/Inputs/FormInput';
import Label from 'components/styled/Containers/Labels';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { useForm } from 'react-hook-form';
import { PersonalLicenseOrderingType } from 'types/Protocol';
import { PersonalLicensesOrderingOptions } from 'utils/selectOptions';
import { toast } from 'react-toastify';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { IPaginate } from 'types/Pagination';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { format, parseISO } from 'date-fns';
import { LoadingModal } from 'components/LoadingModal';
import {
  IGetAllLicensesQuery,
  getMyPersonalLicenses,
} from 'services/http/protocol';
import { IGetAllLicenses } from 'types/Protocol';
import { ILicensePdf, getLicensePdfById } from 'services/http/task';

interface PersonalLicensesDataTable {
  id: string;
  issueDate: string;
  licenseNumber: string;
  typology: string;
  activity: string;
  dueDate: string;
  license: JSX.Element;
  status: JSX.Element;
  requestRenewal: JSX.Element;
}

interface IPersonalLicensesQueryForm {
  issueDate: string;
  licenseNumber: string;
  typology: string;
  activity: string;
  dueDate: string;
  status: ISelectOption;
  ordering: ISelectOption<PersonalLicenseOrderingType>;
}

const PersonalLicenses = () => {
  // const navigate = useNavigate();
  const [personalLicenses, setPersonalLicenses] = useState<
    Array<PersonalLicensesDataTable>
  >([]);
  const [query, setQuery] = useState<IGetAllLicensesQuery>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;

  const tableHeader: Array<TableHeader> = [
    { label: 'Data da emissão' },
    { label: 'Número da Licença' },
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

  const { mutateAsync: getLicensePdf, isLoading: isPdfLoading } = useMutation<
    ILicensePdf,
    AxiosError<ResponseErrors>,
    string
  >((taskId) => getLicensePdfById(taskId), {
    onError: (error) => toast.error(parseErrors(error)),
  });

  const displayLinkColumn = (base64?: string) => {
    return (
      <>
        {base64 ? (
          <>
            <Flex
              key={Math.random()}
              as="a"
              href={`data:application/pdf;base64,${base64}`}
              download
              justifyContent={{
                xxsm: 'start',
                xsm: 'start',
                sm: 'center',
                md: 'center',
                xl: 'center',
                '2xl': 'center',
              }}
              width={{
                xxsm: '100%',
                xsm: '90%',
                sm: '80%',
                md: '80%',
                lg: '35%',
                xl: '35%',
                '2xl': '25%',
              }}
              mr={{
                xxsm: '1rem',
                xsm: '1rem',
                md: '2rem',
                lg: '1rem',
                '2xl': '2rem',
              }}
            >
              <Img
                src="/icons/document_download_icon.svg"
                alt="Download Icon"
                cursor="pointer"
              ></Img>
            </Flex>
          </>
        ) : (
          <>
            <Flex
              key={Math.random()}
              justifyContent={{
                xxsm: 'start',
                xsm: 'start',
                sm: 'center',
                md: 'center',
                xl: 'center',
                '2xl': 'center',
              }}
              width={{
                xxsm: '100%',
                xsm: '90%',
                sm: '80%',
                md: '80%',
                lg: '35%',
                xl: '35%',
                '2xl': '25%',
              }}
              mr={{
                xxsm: '1rem',
                xsm: '1rem',
                md: '2rem',
                lg: '1rem',
                '2xl': '2rem',
              }}
            >
              <Img
                src="/icons/document_download_icon.svg"
                alt="Download Icon"
                cursor="not-allowed"
              ></Img>
            </Flex>
          </>
        )}
      </>
    );
  };

  const displayRequestRenewalColumn = (id: string) => {
    return (
      <Flex
        width="100%"
        height="100%"
        alignItems="center"
        justifyContent={{
          xxsm: 'start',
          '2xl': 'center',
        }}
      >
        <Flex
          justifyContent="center"
          alignItems="center"
          width={{
            xxsm: '100%',
            xsm: '60%',
            sm: '60%',
            md: '100%',
            lg: '100%',
            xl: '100%',
            '2xl': '100%',
          }}
          height={{
            xxsm: '50%',
            xsm: '50%',
            sm: '100%',
            md: '100%',
            lg: '100%',
            xl: '100%',
            '2xl': '100%',
          }}
          bg="dark-primary-100"
          border="0px"
          borderRadius="1rem"
          cursor="pointer"
          p="1rem"
          onClick={() => {
            console.log(id);
            // navigate(`/${id}`);
          }}
        >
          <Img src="/icons/update_icon.svg" cursor="pointer" />
        </Flex>
      </Flex>
    );
  };

  const textFormatted = (statusText: string) => {
    return (
      <Flex
        justifyContent={{
          xxsm: 'start',
          xsm: 'start',
          sm: 'center',
          md: 'center',
          xl: 'center',
          '2xl': 'center',
        }}
        width={{
          xxsm: '100%',
          xsm: '90%',
          sm: '80%',
          md: '80%',
          lg: '35%',
          xl: '35%',
          '2xl': '25%',
        }}
        mr={{
          xxsm: '1rem',
          xsm: '1rem',
          md: '2rem',
          lg: '1rem',
          '2xl': '2rem',
        }}
      >
        <Text
          fontWeight="500"
          color={statusText === 'Vencida' ? 'red-negative' : 'blue-positive'}
        >
          {statusText}
        </Text>
      </Flex>
    );
  };

  const { isLoading: areTasksLoading, isRefetching } = useQuery<
    IPaginate<IGetAllLicenses>,
    AxiosError<ResponseErrors>,
    IPaginate<IGetAllLicenses>
  >(
    ['getMyPersonalLicenses', pages, query],
    () =>
      getMyPersonalLicenses({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        ...query,
      }),
    {
      onSuccess: async (res) => {
        const dataForTable: Array<PersonalLicensesDataTable> = [];

        for (const result of res?.results) {
          const {
            id,
            activity,
            license_number: licenseNumber,
            license_validity_date: licenseValidityDate,
            signature_date: signatureDate,
            status_name: statusName,
            task,
            typology,
          } = result;

          const pdfBase64 =
            statusName !== 'Aguardando assinatura'
              ? await getLicensePdf(task)
              : null;

          const signatureDateFormatted = signatureDate
            ? format(parseISO(signatureDate!), 'dd/MM/yyyy')
            : '';
          const licenseValidityDateFormatted = licenseValidityDate
            ? format(parseISO(licenseValidityDate!), 'dd/MM/yyyy')
            : '';

          const temp = {
            id: String(id),
            issueDate: signatureDateFormatted,
            licenseNumber: licenseNumber,
            typology,
            activity,
            dueDate: licenseValidityDateFormatted,
            license: displayLinkColumn(pdfBase64?.file),
            status: textFormatted(statusName),
            requestRenewal: displayRequestRenewalColumn(task),
          };

          dataForTable.push(temp);
        }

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
      typology: data?.typology,
      activity: data?.activity,
      signature_date: data?.issueDate,
      license_number: data?.licenseNumber,
      license_validity_date: data?.dueDate,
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
      {(areTasksLoading || isRefetching || isPdfLoading) && <LoadingModal />}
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
                        type="date"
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
                        mask="999999/9999"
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
                        validationName="typology"
                        errors={errors?.typology}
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
                        type="date"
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
                      <FormReactSelect
                        control={control}
                        label=""
                        clearable
                        options={[
                          {
                            value: 'vigente',
                            label: 'Vigente',
                          },
                          {
                            value: 'vencida',
                            label: 'Vencida',
                          },
                          {
                            value: 'aguardando',
                            label: 'Aguardando Assinatura',
                          },
                        ]}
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
        <DataTableLicenses
          tableHeader={tableHeader}
          tableData={personalLicenses}
          columns={[
            'issueDate',
            'licenseNumber',
            'typology',
            'activity',
            'dueDate',
            'license',
            'status',
            'requestRenewal',
          ]}
          hasPagination={true}
          pagination={pages}
          setPagination={setPages}
        ></DataTableLicenses>
      </Flex>
    </>
  );
};

export { PersonalLicenses };
