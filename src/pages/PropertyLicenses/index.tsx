/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPropertyLicenses } from 'services/http/properties';
import SearchBar from '../../components/SearchBar';
import DefaultButton from '../../components/styled/Buttons/DefaultButton';
import Div from '../../components/styled/Containers/Div';
import Flex from '../../components/styled/Containers/Flex';
import Img from '../../components/styled/Images/Img';
import Text from '../../components/styled/Texts/Text';
import DataTable from '../../components/Tables/DataTable';
import {
  Pagination,
  TableHeader,
} from '../../components/Tables/DataTable/types';
import { format } from 'date-fns';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { IPaginate } from 'types/Pagination';
import { IPropertyLicenses } from 'types/Properties';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { Title } from 'components/styled/Texts/Title';
import { Header } from 'components/Header';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import Label from 'components/styled/Containers/Labels';
import { PropertiesOrderingOptions } from 'utils/selectOptions';
import Button from 'components/Buttons/DefaultButton';

interface PropertyLicenseDataTable {
  id: string;
  requestDate: string;
  licenseTypology: string;
  activity: string;
  dueDate: string;
  status: string;
}

interface ILicenseQueryForm {
  registrationDate: string;
  carCae: string;
  name: string;
  type: any;
  city: string;
  ordering: any;
}

const PropertyLicenses = () => {
  const [showSearchBarInMobile, setShowSearchBarInMobile] =
    useState<boolean>(false);
  const [properties, setPropertires] = useState<
    Array<PropertyLicenseDataTable>
  >([]);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const [query, setQuery] = useState<any>();
  const modalRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState<boolean>(false);
  const { id } = useParams();
  const maxRowNumber = 10;

  const tableHeader: Array<TableHeader> = [
    { label: 'Data da Solicitação' },
    { label: 'Tipologia da Licença' },
    { label: 'Atividade' },
    { label: 'Data de Vencimento' },
    { label: 'Status' },
  ];

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<ILicenseQueryForm>();

  const openModal = () => {
    setTimeout(() => {
      setShowModal((prev) => !prev);
      reset();
    }, 100);
  };

  const {
    data,
    isLoading: getPropertyLicensesLoading,
    isRefetching,
    refetch,
  } = useQuery<
    IPaginate<IPropertyLicenses>,
    AxiosError<ResponseErrors>,
    IPaginate<IPropertyLicenses>
  >(
    ['propertyLicensesList', pages, query],
    () =>
      getPropertyLicenses({
        property: id,
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<PropertyLicenseDataTable> = [];
        res?.results.forEach(
          ({
            id: responseId,
            creation_date,
            modified_date,
            typology,
            activity,
          }) => {
            const temp: PropertyLicenseDataTable = {
              id: responseId,
              requestDate: format(new Date(creation_date), 'dd/MM/yyyy'),
              licenseTypology: typology?.name,
              activity: activity?.name,
              dueDate: format(new Date(modified_date), 'dd/MM/yyyy'),
              status: 'Pendente',
            };

            dataForTable.push(temp);
          },
          setPropertires(dataForTable),
        );

        setPages({
          currentPage: pages.currentPage,
          totalPages: Math.ceil(+res?.count / maxRowNumber),
        });
      },
      onError: (error) => parseErrors(error),
      refetchOnMount: 'always',
    },
  );

  const handleFilter = (filter: ILicenseQueryForm) => {
    setQuery({
      ...query,
      year: filter?.registrationDate?.split('-')[0],
      month: filter?.registrationDate?.split('-')[1],
      day: filter?.registrationDate?.split('-')[2],
      register_number: filter?.carCae,
      name: filter?.name,
      type: filter?.type?.value,
      city: filter?.city,
      ordering: filter?.ordering?.value,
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
      {(getPropertyLicensesLoading || isRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
      >
        <Header showGoBackButton={true}>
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
            <Title>Minhas Licenças</Title>
            {/* <Flex
            ml="2rem"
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
                        options={PropertiesOrderingOptions}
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
                        Data de registro:
                      </Text>
                      <FormInput
                        type="date"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="registrationDate"
                        errors={errors?.registrationDate}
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
                        CAR/CAE:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="carCae"
                        errors={errors?.carCae}
                        border="1px solid #9CDBAD"
                      />
                    </Label>

                    <Label>
                      <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                        Nome:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="name"
                        errors={errors?.name}
                        border="1px solid #9CDBAD"
                      />
                    </Label>

                    <Label>
                      <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                        Tipo:
                      </Text>
                      <FormReactSelect
                        control={control}
                        label=""
                        clearable
                        options={[
                          { value: 'R', label: 'Rural' },
                          { value: 'U', label: 'Urbana' },
                        ]}
                        validationName="type"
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
                        Cidade:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={register}
                        validationName="city"
                        errors={errors?.city}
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
          </Flex> */}
          </Flex>
        </Header>
        <Div as="div"></Div>
        <Div width="90%">
          <DataTable
            tableHeader={tableHeader}
            tableData={properties}
            columns={[
              'requestDate',
              'licenseTypology',
              'activity',
              'dueDate',
              'status',
            ]}
            hasPagination={true}
            pagination={pages}
            setPagination={setPages}
          ></DataTable>
        </Div>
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
          <Div></Div>
          <DefaultButton
            width={{
              xxsm: '19rem',
              xsm: '19rem',
              sm: '21rem',
              md: '25rem',
            }}
            height="2.75rem"
            bg="green-primary-700"
            color="white"
            border="0px"
            borderRadius="2rem"
            letterSpacing="0.25rem"
            fontWeight="100"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '0.75rem',
              sm: '0.75rem',
              md: '0.9rem',
            }}
            cursor="pointer"
            onClick={() => navigate(`/properties/${id}/licenses/register`)}
          >
            SOLICITAR NOVA LICENÇA
          </DefaultButton>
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
      </Flex>
    </>
  );
};

export default PropertyLicenses;
