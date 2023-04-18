import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  getMyProperties,
  getProperties,
  IPropertyQuery,
} from 'services/http/properties';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from '../../components/styled/Containers/Div';
import Flex from '../../components/styled/Containers/Flex';
import Img from '../../components/styled/Images/Img';
import Text from '../../components/styled/Texts/Text';
import DataTable from '../../components/Tables/DataTable';
import {
  Pagination,
  TableHeader,
} from '../../components/Tables/DataTable/types';
import useViewport from '../../hooks/useViewPort';
import { format } from 'date-fns';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { IPaginate } from 'types/Pagination';
import { IProperties, PropertyOrderingType } from 'types/Properties';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import Label from 'components/styled/Containers/Labels';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import Button from '../../components/Buttons/DefaultButton';
import { PropertiesOrderingOptions } from 'utils/selectOptions';
import { ISelectOption } from 'types/Select';
import { ROUTES } from 'utils/routes';
import { Header } from 'components/Header';
import { Title } from 'components/styled/Texts/Title';

interface PropertiesDataTable {
  id: string;
  is_partial: boolean;
  registerDate: string;
  carCae: string;
  name: string;
  type: string;
  city: string;
  registerProperty: (row: PropertiesDataTable) => JSX.Element;
  requestLicense: (row: PropertiesDataTable) => JSX.Element;
}

interface ITasksQueryForm {
  registrationDate: string;
  carCae: string;
  name: string;
  type: ISelectOption;
  city: string;
  ordering: ISelectOption<PropertyOrderingType>;
}

const Properties = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { isMobile } = useViewport();
  const [properties, setProperties] = useState<Array<PropertiesDataTable>>([]);
  const [query, setQuery] = useState<IPropertyQuery>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;

  const tableHeader: Array<TableHeader> = [
    { label: 'Data de registro' },
    { label: 'CAR/CAE' },
    { label: 'Nome' },
    { label: 'Tipo' },
    { label: 'Cidade' },
    { label: 'Cadastro' },
    { label: 'Solicitar Licença' },
  ];

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    reset,
  } = useForm<ITasksQueryForm>();

  const registerProperty = (row: PropertiesDataTable) => {
    if (row.is_partial) {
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
            xsm: '100%',
            md: '80%',
            lg: '65%',
            xl: '55%',
            '2xl': '35%',
          }}
        >
          <Link to={`/edit/property/${row.id}`}>
            <img src="/icons/editarIcon.png" alt="Editar"></img>
          </Link>
        </Flex>
      );
    }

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
          xsm: '100%',
          md: '80%',
          lg: '65%',
          xl: '55%',
          '2xl': '35%',
        }}
      >
        <Link to={ROUTES.viewPropertyForm(row.id)}>
          <img
            src="/icons/document_download_icon.svg"
            alt="Download Icon"
          ></img>
        </Link>
      </Flex>
    );
  };

  const requestLicense = (row: PropertiesDataTable) => {
    if (row.is_partial) {
      return (
        <DefaultButton
          width="100%"
          height="2rem"
          py="0.25rem"
          borderRadius="1rem"
          bg="dark-primary-200"
          color="white"
          fontSize={{
            xxsm: '0.75rem',
            xsm: '0.75rem',
            sm: '0.55rem',
            md: '0.55rem',
            lg: '0.75rem',
            xl: '0.9rem',
          }}
          border="none"
          cursor="not-allowed"
          disabled
        >
          Incompleto
        </DefaultButton>
      );
    }

    if (!isMobile) {
      return (
        <DefaultButton
          width="100%"
          height="2rem"
          py="0.25rem"
          borderRadius="1rem"
          bg="green-primary-200"
          color="white"
          fontSize={{
            xxsm: '0.75rem',
            xsm: '0.75rem',
            sm: '0.55rem',
            md: '0.55rem',
            lg: '0.75rem',
            xl: '0.9rem',
          }}
          border="none"
          cursor="pointer"
          onClick={() => navigate(`/properties/${row.id}/licenses`)}
        >
          SOLICITAR
        </DefaultButton>
      );
    }

    return (
      <DefaultButton
        width="100%"
        py="0.25rem"
        borderRadius="1rem"
        bg="green-primary-200"
        color="white"
        border="0px"
        fontSize={{
          xxsm: '0.75rem',
          xsm: '0.75rem',
          sm: '0.55rem',
          md: '0.55rem',
          lg: '0.75rem',
          xl: '0.9rem',
        }}
        onClick={() => navigate(`/properties/${row.id}/licenses`)}
      >
        SOLICITAR
      </DefaultButton>
    );
  };

  const { isLoading: getPropertiesLoading, isRefetching } = useQuery<
    IPaginate<IProperties>,
    AxiosError<ResponseErrors>,
    IPaginate<IProperties>
  >(
    ['propertiesList', pages, query],
    () =>
      state
        ? getMyProperties({
            limit: maxRowNumber,
            offset: (pages.currentPage - 1) * maxRowNumber,
            ...query,
          })
        : getProperties({
            limit: maxRowNumber,
            offset: (pages.currentPage - 1) * maxRowNumber,
            ...query,
          }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<PropertiesDataTable> = [];
        res?.results?.forEach?.(
          ({
            id,
            creation_date,
            register_number,
            name,
            type,
            city,
            is_partial,
          }) => {
            const temp = {
              id,
              registerDate: format(new Date(creation_date), 'dd/MM/yyyy'),
              carCae: register_number,
              name,
              type: type === 'U' ? 'Urbana' : 'Rural',
              city,
              registerProperty,
              requestLicense,
              is_partial,
            };

            dataForTable.push(temp);
          },
          setProperties(dataForTable),
        );
        setPages({
          currentPage: pages.currentPage,
          totalPages: Math.ceil(res?.count / maxRowNumber),
        });
      },
      onError: (error) => parseErrors(error),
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
      year: data?.registrationDate?.split('-')[0],
      month: data?.registrationDate?.split('-')[1],
      day: data?.registrationDate?.split('-')[2],
      register_number: data?.carCae,
      name: data?.name,
      type: data?.type?.value,
      city: data?.city,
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
      {(getPropertiesLoading || isRefetching) && <LoadingModal />}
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
            <Title>{state ? 'Minhas Propriedades' : 'Propriedades'}</Title>
            <Flex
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
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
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
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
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
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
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
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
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
            </Flex>
          </Flex>
        </Header>

        <Flex
          width="90%"
          my="1rem"
          justifyContent="center"
          alignContent="center"
          alignItems="center"
        >
          <DataTable
            tableHeader={tableHeader}
            tableData={properties}
            columns={[
              'registerDate',
              'carCae',
              'name',
              'type',
              'city',
              'registerProperty',
              'requestLicense',
            ]}
            hasPagination={true}
            pagination={pages}
            setPagination={setPages}
          ></DataTable>
        </Flex>
        <Flex
          width="100%"
          justifyContent="center"
          mb={{
            xxsm: '1rem',
            xsm: '1rem',
            md: '1rem',
          }}
        >
          <Div></Div>
          <DefaultButton
            width={{
              xxsm: '12rem',
              xsm: '18rem',
              sm: '20rem',
              md: '26rem',
            }}
            height="2.5rem"
            bg="green-primary-300"
            color="white"
            border="0px"
            borderRadius="2rem"
            fontSize={{
              xxsm: '0.75rem',
              xsm: '0.75rem',
              sm: '0.75rem',
              md: '0.9rem',
            }}
            letterSpacing="0.25rem"
            padding="0.5rem"
            fontWeight="100"
            cursor="pointer"
            onClick={() => navigate('/register/property')}
          >
            CADASTRAR PROPRIEDADE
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

export default Properties;
