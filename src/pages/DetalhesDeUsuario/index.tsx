import React, { useEffect, useState } from 'react';
import Div from '../../components/styled/Containers/Div';
import DivCenter from '../../components/styled/Containers/CenterDiv';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import Grid from '../../components/styled/Containers/Grid';
// import SearchBar from '../../components/SearchBar';
import Button from '../../components/Buttons/DefaultButton';
import Label from '../../components/styled/Containers/Labels/index';
import Input from '../../components/styled/Inputs/InputText/Input';
import { Link } from 'react-router-dom';
import InputSelect from '../../components/styled/Inputs/InputSelect/InputSelect';
// import bordaPerfil from '../../images/lines/retanguloPerfil.png';
// import picIcon from '../../images/Icons/pickIcon.png';

const UsuariosCadastrados = () => {
  const [nomeVisualizar, setnomeVisualizar] = useState('');
  const [rgVisualizar, setrgVisualizar] = useState('');
  const [cpfVisualizar, setcpfVisualizar] = useState('');
  const [celularVisualizar, setcelularVisualizar] = useState('');
  const [emailVisualizar, setemailVisualizar] = useState('');
  const [userRole, setUserRole] = useState('user');
  const [dataDeNacimentoVisualizar, setdataDeNacimentoVisualizar] =
    useState('');

  useEffect(() => {
    setnomeVisualizar(localStorage.getItem('nomeVisualizar') || '');
    setrgVisualizar(localStorage.getItem('rgVisualizar') || '');
    setcpfVisualizar(localStorage.getItem('cpfVisualizar') || '');
    setcelularVisualizar(localStorage.getItem('celularVisualizar') || '');
    setemailVisualizar(localStorage.getItem('emailVisualizar') || '');
    setdataDeNacimentoVisualizar(
      localStorage.getItem('dataDeNacimentoVisualizar') || '',
    );
    setUserRole(localStorage.getItem('isSuperUserVisualizar') || '');
  }, []);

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
    <DivCenter width="100%" px="1.25rem">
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
            xsm: '1.5rem',
            sm: '1.7rem',
            lg: '2rem',
          }}
          textAlign="center"
        >
          Cadastro de Usuário
        </Text>
        {/* <Div
              display={{ lg: 'flex', xsm: 'none', sm: 'none' }}
              mt={{ xsm: '1rem', md: '0rem' }}
            >
              <SearchBar
                handleSearch={handleSearchTerm}
                activeOnMobile={setShowSearchBarInMobile}
                isActiveOnMobile={showSearchBarInMobile}
              />
            </Div> */}
      </Flex>
      <Flex width="100%" maxWidth="80rem">
        <Div width="100%" display="inline-block">
          <form>
            <Div>
              <Label>
                <Text
                  fontSize={{ lg: '13px', xsm: '9px' }}
                  as="h1"
                  color="#353D49"
                >
                  Nome Completo:
                </Text>
                <Input
                  type="text"
                  name="nomeCompleto"
                  value={nomeVisualizar}
                  width="95%"
                  backgroundColor="dark-primary-100"
                />
              </Label>
            </Div>
            <Grid gridTemplateColumns={{ lg: '45% 50%', xsm: '50% 50%' }}>
              <Label>
                <Text
                  fontSize={{ lg: '13px', xsm: '9px' }}
                  as="h1"
                  color="#353D49"
                >
                  RG/SSP:
                </Text>
                <Input
                  type="text"
                  name="rgSsp"
                  value={rgVisualizar}
                  width="100%"
                  backgroundColor="dark-primary-100"
                />
              </Label>
              <Label>
                <Text
                  fontSize={{ lg: '13px', xsm: '9px' }}
                  as="h1"
                  color="#353D49"
                >
                  CNPJ/CPF:
                </Text>
                <Input
                  type="text"
                  name="cnpjCpf"
                  value={cpfVisualizar}
                  width="100%"
                  backgroundColor="dark-primary-100"
                />
              </Label>
            </Grid>
            <Grid gridTemplateColumns="45% 50%">
              <Label>
                <Text
                  fontSize={{ lg: '13px', xsm: '9px' }}
                  as="h1"
                  color="#353D49"
                >
                  Data de Nascimento:
                </Text>
                <Input
                  type="date"
                  name="dataDeNascimento"
                  value={dataDeNacimentoVisualizar}
                  width="100%"
                  fontSize={{ xsm: '7px', lg: '10px' }}
                  backgroundColor="dark-primary-100"
                />
              </Label>
              <Label>
                <Text
                  fontSize={{ lg: '13px', xsm: '9px' }}
                  as="h1"
                  color="#353D49"
                >
                  Celular:
                </Text>
                <Input
                  type="text"
                  name="celular"
                  value={celularVisualizar}
                  width="100%"
                  backgroundColor="dark-primary-100"
                />
              </Label>
            </Grid>
            <Div>
              <Label>
                <Text
                  fontSize={{ lg: '13px', xsm: '9px' }}
                  as="h1"
                  color="#353D49"
                >
                  E-mail
                </Text>
                <Input
                  type="text"
                  name="email"
                  value={emailVisualizar}
                  width="95%"
                  backgroundColor="dark-primary-100"
                />
              </Label>
            </Div>
            {/* <Grid gridTemplateColumns="45% 50%">
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    Senha
                  </Text>
                  <Input
                    type="text"
                    name="senha"
                    value={senhaVisualizar}
                    width="100%"
                    backgroundColor="dark-primary-100"
                  />
                </Label>
                <Grid marginTop="7%" gridTemplateColumns="15% 100%">
                  <Link
                    style={{
                      top: '10%',
                      textDecoration: 'none',
                    }}
                    to="/DetalhesUsuario"
                  >
                    <img
                      src={picIcon}
                      alt="picIcon"
                      height="35px"
                      width="35px"
                    />
                  </Link>
                  <Link
                    style={{
                      top: '10%',
                      textDecoration: 'none',
                    }}
                    to="/DetalhesUsuario"
                  >
                    <Text
                      marginTop="8px"
                      fontSize="15px"
                      textAlign="justify"
                      as="h1"
                      color="#353D49"
                    >
                      Adicionar Foto de Perfil
                    </Text>
                  </Link>
                </Grid>
              </Grid> */}
            <Div>
              <Label>
                <Text
                  fontSize={{ lg: '13px', xsm: '9px' }}
                  as="h1"
                  color="#353D49"
                >
                  Usuário
                </Text>
                <Input
                  type="text"
                  name="email"
                  value="User"
                  width="95%"
                  backgroundColor="dark-primary-100"
                />
              </Label>
            </Div>
            {/* <Div
              mt={{ lg: '40px', xsm: '30px' }}
              ml={{ lg: '130px', xsm: '10px' }}
            >
              <Link to="/UsuariosCadastrados">
                <Button
                  backgroundColor="dark-primary-100"
                  type="submit"
                  width={{
                    lg: '250px',
                    xsm: '100px',
                  }}
                  name="cadastrarUsuario"
                  color="dark-primary-900"
                >
                  VOLTAR
                </Button>
              </Link>
            </Div> */}
          </form>
        </Div>
        <Div width="100%" maxWidth="25rem" display="inline-block">
          <form>
            {/* <Div
                display={{ lg: 'block', xsm: 'none' }}
                position="absolute"
                top="14%"
              >
                <img
                  src={bordaPerfil}
                  width="120%"
                  height="422px"
                  alt="bordaPerfil"
                />
              </Div> */}
            <Div marginLeft="4%" marginTop="0%">
              <Text
                as="h1"
                fontSize={{ lg: '13px', xsm: '9px' }}
                color="#353D49"
              >
                Perfil do usuario
              </Text>
            </Div>
            <Grid gridTemplateColumns="130%">
              <Div>
                <Label>
                  <InputSelect
                    id={
                      userRole === 'user'
                        ? 'DivSelectPerfil'
                        : 'DivdetalhestPerfilSelected'
                    }
                    type="button"
                    textAlign="left"
                    disabled={true}
                    name="Atendente"
                    value="Atendente"
                    fontSize={{ lg: '20px', xsm: '11px' }}
                    width="91%"
                  />
                </Label>
              </Div>
              <Div>
                <Label>
                  <InputSelect
                    id={
                      userRole === 'superuser'
                        ? 'DivSelectPerfil'
                        : 'DivdetalhestPerfilSelected'
                    }
                    disabled={true}
                    type="button"
                    textAlign="left"
                    name="Usuario"
                    fontSize={{ lg: '20px', xsm: '11px' }}
                    value="Usuario"
                    width="91%"
                  />
                </Label>
              </Div>
            </Grid>
          </form>
        </Div>
      </Flex>
      <Div marginTop="1%" ml={{ lg: '0px', xsm: '20px' }}>
        <Link to="/UsuariosCadastrados">
          <Button
            backgroundColor="dark-primary-100"
            type="submit"
            width="200px"
            name="cadastrarUsuario"
            color="dark-primary-900"
          >
            VOLTAR
          </Button>
        </Link>
      </Div>
    </DivCenter>
  );
};

export default UsuariosCadastrados;
