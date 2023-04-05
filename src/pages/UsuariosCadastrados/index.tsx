import React, { useEffect, useRef, useState } from 'react';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import './meu.css';
import Button from '../../components/Buttons/DefaultButton';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import User, { UserOrderingType } from 'types/User';
import { IPaginate } from 'types/Pagination';
import { toast } from 'react-toastify';
import { getAllUsers, IGetAllUsersQuery } from 'services/http/user';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { unmaskValue } from 'utils/mask';
import { LoadingModal } from 'components/LoadingModal';
import DataTable from 'components/Tables/DataTable';
import { Pagination, TableHeader } from 'components/Tables/DataTable/types';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import Label from 'components/styled/Containers/Labels';
import Input from 'components/styled/Inputs/Input';
import Div from 'components/styled/Containers/Div';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { UsersOrderingOptions } from 'utils/selectOptions';
import { ISelectOption } from 'types/Select';
import Img from 'components/styled/Images/Img';
import { ROUTES } from 'utils/routes';

interface IUsersDataTable {
  id: string;
  name: string;
  cpf: string;
  institution?: string;
  organizationalUnit: JSX.Element;
  status: JSX.Element;
  actions: JSX.Element;
}

interface IFilter {
  name: string;
  cnpjCpf: string;
  institution: string;
  organizationalUnit: string;
  active: boolean;
  inactive: boolean;
  ordering: ISelectOption<UserOrderingType>;
}

const UsuariosCadastrados = () => {
  const [users, setUsers] = useState<Array<IUsersDataTable>>([]);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;
  const [query, setQuery] = useState<IGetAllUsersQuery>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const methods = useForm<IFilter>();

  const tableHeader: Array<TableHeader> = [
    { label: 'Nome' },
    { label: 'CNPJ/CPF' },
    { label: 'Instituição' },
    { label: 'Unid. Organizacional' },
    { label: 'Status' },
    { label: 'Ações' },
  ];

  const status = (isActive: boolean) => {
    return (
      <Flex
        alignItems="center"
        justifyContent="flex-start"
        width="8rem"
        height="2rem"
        ml="0.75rem"
        border="0px"
        borderRadius="1rem"
        color={isActive ? 'blue-positive' : 'dark-primary-200'}
      >
        <Text fontWeight="600">{isActive ? 'Ativo' : 'Inativo'}</Text>
      </Flex>
    );
  };

  const organization = (user_organization_units: string, id: string) => {
    return (
      <Flex
        alignItems="center"
        justifyContent="flex-start"
        height="2rem"
        border="0px"
        borderRadius="1rem"
      >
        <Flex>
          {user_organization_units ? (
            <Link
              to={`/DetalhesUsuario/${id}`}
              style={{
                textDecoration: 'none',
                color: '#000',
              }}
            >
              {user_organization_units.length > 20
                ? user_organization_units.substring(0, 20) + '...'
                : user_organization_units}
            </Link>
          ) : (
            ''
          )}
        </Flex>
      </Flex>
    );
  };

  const actions = (id: string) => {
    return (
      <Flex justifyContent="space-evenly" width="64px">
        <Link to={`/DetalhesUsuario/${id}`}>
          <img
            id="downloadIcon"
            src="/icons/search_icon.svg"
            width="20px"
            height="17px"
            alt="download"
          />
        </Link>
        <Link to={`/EditarUsuario/${id}`}>
          <img
            id="editarIcon"
            src={'/icons/editarIcon.png'}
            height="17px"
            alt="Editar"
          />
        </Link>
      </Flex>
    );
  };

  const { isLoading: areUsersLoading, isRefetching } = useQuery<
    IPaginate<User>,
    AxiosError<ResponseErrors>,
    IPaginate<User>
  >(
    ['getAllUsers', pages, query],
    () =>
      getAllUsers({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        ...query,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<IUsersDataTable> = [];

        res?.results.forEach(
          ({
            id,
            name,
            username,
            institution,
            user_organization_units,
            is_active,
          }) => {
            const temp = {
              id: String(id),
              name,
              cpf: username,
              institution: institution?.corporate_name,
              organizationalUnit: organization(
                user_organization_units[0]?.organization_unit?.name,
                unmaskValue(username),
              ),
              status: status(is_active),
              actions: actions(unmaskValue(username)),
            };
            dataForTable.push(temp);
          },
        );
        setUsers(dataForTable);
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
      methods.reset();
    }, 100);
  };

  const handleFilter = (data: IFilter) => {
    const cnpjCpfUnmasked = unmaskValue(data.cnpjCpf);

    let orderingFormatted;
    if (data.ordering) {
      orderingFormatted = data.ordering.value;
    } else {
      orderingFormatted = undefined;
    }

    if ((data.active && data.inactive) || (!data.active && !data.inactive)) {
      setQuery({
        ...query,
        name: data.name,
        username: cnpjCpfUnmasked,
        is_active: null,
        institution: data.institution,
        organization: data.organizationalUnit,
        ordering: orderingFormatted,
      });
    } else {
      setQuery({
        ...query,
        name: data.name,
        username: cnpjCpfUnmasked,
        is_active: data.active,
        institution: data.institution,
        organization: data.organizationalUnit,
        ordering: orderingFormatted,
      });
    }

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
      {(areUsersLoading || isRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
      >
        <Flex
          width="100%"
          px="1.25rem"
          my="1rem"
          justifyContent="center"
          alignContent="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
        >
          <Link to={ROUTES.register}>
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
            width="100%"
            mt="1rem"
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
              Cadastro de Usuário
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
                  onSubmit={methods.handleSubmit(handleFilter)}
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
                          Nome:
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={methods.register}
                          validationName="name"
                          errors={methods.formState.errors?.name}
                          border="1px solid #9CDBAD"
                        />
                      </Label>
                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
                          CNPJ/CPF:
                        </Text>
                        <MaskedInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label={''}
                          register={methods.register}
                          validationName="cnpjCpf"
                          errors={methods.formState.errors?.cnpjCpf}
                          mask={[
                            { mask: '000.000.000-00' },
                            { mask: '00.000.000/0000-00' },
                          ]}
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
                          Instituição:
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={methods.register}
                          validationName="institution"
                          errors={methods.formState.errors?.institution}
                          border="1px solid #9CDBAD"
                        />
                      </Label>
                      <Label>
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                        >
                          Unid. Organizacional:
                        </Text>
                        <FormInput
                          type="text"
                          width="100%"
                          height="2.5rem"
                          label=""
                          register={methods.register}
                          validationName="organizationalUnit"
                          errors={methods.formState.errors?.organizationalUnit}
                          border="1px solid #9CDBAD"
                        />
                      </Label>

                      <Flex
                        width="100%"
                        justifyContent="space-between"
                        alignItems="center"
                        py="1rem"
                      >
                        <Text
                          fontSize="0.9rem"
                          fontWeight="600"
                          color="#353D49"
                          ml="1rem"
                        >
                          Status:{' '}
                        </Text>

                        <Flex
                          width="100%"
                          justifyContent="center"
                          alignItems="center"
                        >
                          <Input
                            className="checkbox"
                            type="checkbox"
                            mt="0rem !important"
                            {...methods.register('active')}
                          />
                          <Text
                            fontSize="0.9rem"
                            fontWeight="400"
                            color="#353D49"
                            ml="1rem"
                          >
                            Ativo
                          </Text>
                        </Flex>

                        <Flex
                          width="100%"
                          justifyContent="center"
                          alignItems="center"
                        >
                          <Input
                            className="checkbox"
                            type="checkbox"
                            mt="0rem !important"
                            {...methods.register('inactive')}
                          />
                          <Text
                            fontSize="0.9rem"
                            fontWeight="400"
                            color="#353D49"
                            ml="1rem"
                          >
                            Inativo
                          </Text>
                        </Flex>
                      </Flex>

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
                          control={methods.control}
                          label=""
                          clearable
                          options={UsersOrderingOptions}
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
          <DataTable
            tableHeader={tableHeader}
            tableData={users}
            columns={[
              'name',
              'cpf',
              'institution',
              'organizationalUnit',
              'status',
              'actions',
            ]}
            hasPagination={true}
            pagination={pages}
            setPagination={setPages}
          ></DataTable>
        </Flex>
        <Flex marginTop="2rem">
          <Link to="/CadastrarUsuario">
            <Button
              backgroundColor="green-primary-300"
              type="submit"
              width={{
                xxsm: '10rem',
                xsm: '10rem',
                sm: '10rem',
                md: '12rem',
                lg: '15rem',
              }}
              name="cadastrarUsuario"
            >
              CADASTRAR
            </Button>
          </Link>
        </Flex>
      </Flex>
    </>
  );
};

export default UsuariosCadastrados;
