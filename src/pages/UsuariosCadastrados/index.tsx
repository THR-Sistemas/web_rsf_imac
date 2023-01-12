// import Div from '../../components/styled/Containers/Div';
import DivCenter from '../../components/styled/Containers/CenterDiv';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import './meu.css';
// import SearchBar from '../../components/SearchBar';
import Button from '../../components/Buttons/DefaultButton';
import Usuario from './usuariocomponente/usuario';
import React from 'react';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import User from 'types/User';
import { IPaginate } from 'types/Pagination';
import { toast } from 'react-toastify';
import { getAllUsers } from 'services/http/user';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { unmaskValue } from 'utils/mask';
import { LoadingModal } from 'components/LoadingModal';

const UsuariosCadastrados = () => {
  const {
    data: userList,
    isLoading: areUsersLoading,
    isRefetching,
  } = useQuery<IPaginate<User>, AxiosError<ResponseErrors>, IPaginate<User>>(
    ['getAllUsers'],
    () => getAllUsers({ limit: 999, offset: 0 }),
    {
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
        {userList?.results?.map((res, index) => (
          <Usuario name={res.name} id={unmaskValue(res.username)} key={index} />
        ))}
        <Flex marginTop="1rem">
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
