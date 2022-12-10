import React, { useEffect, useState } from 'react';
import Div from '../../../components/styled/Containers/Div';
import DivCenter from '../../../components/styled/Containers/CenterDiv';
import Text from '../../../components/styled/Texts/Text';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
import SearchBar from '../../../components/SearchBar';
import Button from '../../../components/Buttons/DefaultButton';
import Label from '../../../components/styled/Containers/Labels/index';
import Input from '../../../components/styled/Inputs/InputText/Input';
import { Link } from 'react-router-dom';
import InputSelect from '../../../components/styled/Inputs/InputSelect/InputSelect';
import bordaPerfil from '../../../images/lines/retanguloPerfil.png';
import picIcon from '../../../images/Icons/pickIcon.png';
import axios from 'axios';

const UsuariosCadastrados = () => {
  const [rgEditado, setrgEditado] = useState('');
  const [cpfEditado, setcpfEditado] = useState('');
  const [celularEditado, setcelularEditado] = useState('');
  const [emailEditado, setemailEditado] = useState('');
  const [dataDeNacimentoEditado, setdataDeNacimentoEditado] = useState('');
  const [senhaEditado, setsenhaEditado] = useState('');
  const [nomeEditado, setnomeEditado] = useState('');

  const [edicaoAutorizada, setedicaoAutorizada] = useState(false);

  useEffect(() => {
    const cnpjCpf = localStorage.getItem('cpfVisualizar');

    const dataPut = {
      name: nomeEditado,
      email: emailEditado,
      identity_document: rgEditado,
      ssp: '',
      birthday: dataDeNacimentoEditado,
      mobile_number: celularEditado,
      is_superuser: true,
    };

    axios
      .patch(
        'https://crm.justutorial.com.br/api/users/' + cnpjCpf + '/',
        dataPut,
      )
      .then((response) => {
        console.log(response.data);
      });
  }, [edicaoAutorizada]);

  useEffect(() => {
    const cnpjCpf2 = localStorage.getItem('cpfVisualizar') || '';
    setcpfEditado(cnpjCpf2);
  }, []);

  const editarCadastro = () => {
    setedicaoAutorizada(true);
  };

  const [showSearchBarInMobile, setShowSearchBarInMobile] =
    useState<boolean>(false);

  const handleSearchTerm = async (searchTerm: string) => {
    try {
      console.log(searchTerm);
      // const response = await axios.get(`approval-panel?term${searchTerm}`)

      // approvalItems(response.data)
    } catch (error) {
      // Handle response error
    }
  };

  return (
    <>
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
          <Grid gridTemplateColumns="73% 37.7%">
            <Text
              as="h1"
              color="green-primary-700"
              ml={{
                lg: '10rem',
                xl: '15rem',
              }}
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '2rem',
              }}
              textAlign="center"
            >
              Cadastro de Usuário
            </Text>
            <Flex alignItems="center" mt={{ xsm: '1rem', md: '0rem' }}>
              <SearchBar
                handleSearch={handleSearchTerm}
                activeOnMobile={setShowSearchBarInMobile}
                isActiveOnMobile={showSearchBarInMobile}
              />
            </Flex>
          </Grid>
        </Flex>
        <Flex width="100%">
          <Div width="49%" display="inline-block">
            <form>
              <Div>
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    Nome Completo:
                  </Text>
                  <Input
                    type="text"
                    name="nomeCompleto"
                    value={nomeEditado}
                    width="95%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setnomeEditado(e.target.value)}
                  />
                </Label>
              </Div>
              <Grid gridTemplateColumns="45% 50%">
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    RG/SSP:
                  </Text>
                  <Input
                    type="text"
                    name="rgSsp"
                    value={rgEditado}
                    width="100%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setrgEditado(e.target.value)}
                  />
                </Label>
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    CNPJ/CPF:
                  </Text>
                  <Input
                    type="text"
                    name="cnpjCpf"
                    value={cpfEditado}
                    width="100%"
                    backgroundColor="dark-primary-100"
                  />
                </Label>
              </Grid>
              <Grid gridTemplateColumns="45% 50%">
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    Data de Nascimento:
                  </Text>
                  <Input
                    type="date"
                    name="dataDeNascimento"
                    value={dataDeNacimentoEditado}
                    width="100%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setdataDeNacimentoEditado(e.target.value)}
                  />
                </Label>
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    Celular:
                  </Text>
                  <Input
                    type="text"
                    name="celular"
                    value={celularEditado}
                    width="100%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setcelularEditado(e.target.value)}
                  />
                </Label>
              </Grid>
              <Div>
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    E-mail
                  </Text>
                  <Input
                    type="text"
                    name="email"
                    value={emailEditado}
                    width="95%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setemailEditado(e.target.value)}
                  />
                </Label>
              </Div>
              <Grid gridTemplateColumns="45% 50%">
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    Senha
                  </Text>
                  <Input
                    type="text"
                    name="senha"
                    value={senhaEditado}
                    width="100%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setsenhaEditado(e.target.value)}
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
              </Grid>
              <Div>
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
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
            </form>
          </Div>
          <Div width="37%" display="inline-block">
            <form>
              <Div position="absolute" top="14%">
                <img
                  src={bordaPerfil}
                  width="120%"
                  height="422px"
                  alt="bordaPerfil"
                />
              </Div>
              <Div marginLeft="4%" marginTop="0%">
                <Text as="h1" fontSize="13px" color="#353D49">
                  Perfil do usuario
                </Text>
              </Div>
              <Grid gridTemplateColumns="130%">
                <Div>
                  <Label>
                    <InputSelect
                      id="DivdetalhestPerfil"
                      type="button"
                      textAlign="left"
                      name="Administrador"
                      value="Administrador"
                      width="91%"
                    ></InputSelect>
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <InputSelect
                      id="DivdetalhestPerfil"
                      type="button"
                      textAlign="left"
                      name="Atendente"
                      value="Atendente"
                      width="91%"
                    />
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <InputSelect
                      id="DivdetalhestPerfilSelected"
                      type="button"
                      textAlign="left"
                      name="Usuario"
                      value="Usuario"
                      width="91%"
                    />
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <InputSelect
                      id="DivdetalhestPerfil"
                      type="button"
                      textAlign="left"
                      name="Ténico"
                      value="Ténico"
                      width="91%"
                    />
                  </Label>
                </Div>
              </Grid>
            </form>
          </Div>
        </Flex>
        <Div marginTop="1%">
          <Link to="/UsuariosCadastrados">
            <Button
              backgroundColor="dark-primary-100"
              type="submit"
              width="250px"
              name="cadastrarUsuario"
              color="dark-primary-900"
            >
              DESCARTAR
            </Button>
          </Link>
          <Link to="/EditarUsuario" onClick={() => editarCadastro()}>
            <Button
              marginLeft="10px"
              backgroundColor="blue-positive"
              type="submit"
              width="250px"
              name="cadastrarUsuario"
              color="dark-primary-900"
            >
              SALVAR
            </Button>
          </Link>
        </Div>
      </DivCenter>
    </>
  );
};

export default UsuariosCadastrados;
