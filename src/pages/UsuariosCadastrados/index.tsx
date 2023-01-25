import DivCenter from '../../components/styled/Containers/CenterDiv';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import './meu.css';
// import SearchBar from '../../components/SearchBar';
import Button from '../../components/Buttons/DefaultButton';
import React, { useState } from 'react';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import User from 'types/User';
import { IPaginate } from 'types/Pagination';
import { toast } from 'react-toastify';
import { getAllUsers, IGetAllUsersQuery } from 'services/http/user';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { unmaskValue } from 'utils/mask';
import { LoadingModal } from 'components/LoadingModal';
import DataTable from 'components/Tables/DataTable';
import { Pagination, TableHeader } from 'components/Tables/DataTable/types';
import EditarIcon from '../../images/Icons/editarIcon.png';

interface IUsersDataTable {
  id: string;
  name: string;
  cpf: string;
  institution: string;
  organizationalUnity: string;
  status: JSX.Element;
  actions: JSX.Element;
}

const UsuariosCadastrados = () => {
  const [users, setUsers] = useState<Array<IUsersDataTable>>([]);
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [query, setQuery] = useState<IGetAllUsersQuery>();

  const tableHeader: Array<TableHeader> = [
    { label: 'Nome' },
    { label: 'CPF' },
    { label: 'Instituição' },
    { label: 'Unid. Organizacional' },
    { label: 'Status' },
    { label: 'Ações' },
  ];

  const status = (isActive: boolean) => {
    return (
      <Flex
        alignItems="center"
        justifyContent="center"
        width="8rem"
        height="2rem"
        bg={isActive ? 'blue-positive' : 'dark-primary-200'}
        border="0px"
        borderRadius="1rem"
        color="white"
      >
        {/*  !!!!!!!! THIS IS HOW TO USE THE QUERY
        <DefaultButton
          onClick={() => setQuery({ ...query, is_active: !isActive })}
        >
          TEsteee
        </DefaultButton> */}
        {isActive ? 'Ativo' : 'Inativo'}
      </Flex>
    );
  };

  const actions = (id: string) => {
    return (
      <Flex justifyContent="space-evenly" width="64px">
        <Link to={`/DetalhesUsuario/${id}`}>
          <img
            id="downloadIcon"
            src="./images/document_download_icon.svg"
            height="20px"
            alt="download"
          />
        </Link>
        <Link to={`/EditarUsuario/${id}`}>
          <img id="editarIcon" src={EditarIcon} height="17px" alt="Editar" />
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
          ({ id, name, username, institution, is_active }) => {
            const temp = {
              id: String(id),
              name,
              cpf: username,
              institution: institution?.corporate_name,
              organizationalUnity: 'teste',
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

  // const [showSearchBarInMobile, setShowSearchBarInMobile] =
  //   useState<boolean>(false);
  // const handleSearchTerm = async (searchTerm: string) => {
  //   try {
  //     console.log(searchTerm);
  //     // const response = await axios.get(`approval-panel?term${searchTerm}`)

  //     // approvalItems(response.data)
  //   } catch (error) {
  //     // Handle response error
  //   }
  // };

  return (
    <>
      {(areUsersLoading || isRefetching) && <LoadingModal />}
      <DivCenter width="100%">
        <Flex
          width="100%"
          my="1rem"
          justifyContent="center"
          alignContent="center"
          flexDirection={{
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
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
          >
            Cadastro de Usuário
          </Text>
          {/* <Div
            mt={{ xsm: '1rem', md: '0rem' }}
            display={{ lg: 'flex', xsm: 'none', sm: 'none' }}
          >
            <SearchBar
              handleSearch={handleSearchTerm}
              activeOnMobile={setShowSearchBarInMobile}
              isActiveOnMobile={showSearchBarInMobile}
            />
          </Div> */}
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
              'organizationalUnity',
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
      </DivCenter>
    </>
  );
};

export default UsuariosCadastrados;
