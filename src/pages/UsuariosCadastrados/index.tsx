// import Div from '../../components/styled/Containers/Div';
import DivCenter from '../../components/styled/Containers/CenterDiv';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import './meu.css';
// import SearchBar from '../../components/SearchBar';
import Button from '../../components/Buttons/DefaultButton';
import Usuario from './usuariocomponente/usuario';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const UsuariosCadastrados = () => {
  const [consulta, setConsulta] = useState(true);
  const [users, setsetUsers] = useState([]);

  useEffect(() => {
    if (consulta) {
      try {
        axios
          .get('https://crm.justutorial.com.br/api/users/?limit=999')
          .then((response) => {
            setsetUsers(response.data.results);
          });
        setConsulta(false);
      } catch (error) {
        console.log(error);
      }
    }
  }, [consulta]);

  // console.log(users);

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
      {users.map((i, index) => (
        <Usuario usuario={i} key={index} />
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
  );
};

export default UsuariosCadastrados;
