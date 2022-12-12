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
// import picIcon from '../../../images/Icons/pickIcon.png';

import axios from 'axios';

const CadastrarUsuario = () => {
  const [rgNovo, setrgNovo] = useState('');
  const [cpfNovo, setcpfNovo] = useState('');
  const [celularNovo, setcelularNovo] = useState('');
  const [emailNovo, setemailNovo] = useState('');
  const [dataDeNacimentoNovo, setdataDeNacimentoNovo] = useState('');
  const [senhaNovo, setsenhaNovo] = useState('');
  const [nomeNovo, setnomeNovo] = useState('');
  const [ErrodadosInseridos, setErrodadosInseridos] = useState(false);

  const [criacaoAutorizada, setcriacaoAutorizada] = useState(false);

  const verifiedRg = rgNovo.length >= 7;
  const verifiedcnpjcpf = cpfNovo.length === 11 || cpfNovo.length === 14;
  const verifiedTelefone = celularNovo.length >= 9;
  const verifiedEmail =
    emailNovo.indexOf('@') > 0 && emailNovo.indexOf('.com') > 0;
  const verifiedNome = nomeNovo.indexOf(' ') !== -1 && nomeNovo.length > 5;
  const verifiedSenha = senhaNovo.length >= 8;

  const verifiedDta = () => {
    if (
      verifiedRg &&
      verifiedcnpjcpf &&
      verifiedTelefone &&
      verifiedEmail &&
      verifiedNome &&
      dataDeNacimentoNovo &&
      verifiedSenha
    ) {
      setcriacaoAutorizada(true);
      window.location.replace('/UsuariosCadastrados');
    }
    setErrodadosInseridos(true);
  };

  useEffect(() => {
    if (criacaoAutorizada) {
      const dataCreation = {
        username: cpfNovo,
        password: senhaNovo,
        name: nomeNovo,
        email: emailNovo,
        identity_document: rgNovo,
        ssp: '',
        birth_date: dataDeNacimentoNovo,
        mobile_number: celularNovo,
        is_superuser: true,
      };

      axios
        .post('https://crm.justutorial.com.br/api/users/', dataCreation)
        .then((response) => {
          console.log(response.data);
        });
    }
  }, [
    criacaoAutorizada,
    emailNovo,
    celularNovo,
    dataDeNacimentoNovo,
    rgNovo,
    cpfNovo,
    nomeNovo,
    senhaNovo,
  ]);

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
            <Div
              display={{ lg: 'flex', xsm: 'none', sm: 'none' }}
              mt={{ xsm: '1rem', md: '0rem' }}
            >
              <SearchBar
                handleSearch={handleSearchTerm}
                activeOnMobile={setShowSearchBarInMobile}
                isActiveOnMobile={showSearchBarInMobile}
              />
            </Div>
          </Grid>
        </Flex>
        <Flex width="100%">
          <Div width="49%" display="inline-block">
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
                    value={nomeNovo}
                    width="95%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setnomeNovo(e.target.value)}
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
                    value={rgNovo}
                    width="100%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setrgNovo(e.target.value)}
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
                    type="number"
                    name="cnpjCpf"
                    value={cpfNovo}
                    width="100%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setcpfNovo(e.target.value)}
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
                    value={dataDeNacimentoNovo}
                    fontSize={{ xsm: '7px', lg: '10px' }}
                    width="100%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setdataDeNacimentoNovo(e.target.value)}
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
                    type="number"
                    name="celular"
                    value={celularNovo}
                    width="100%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setcelularNovo(e.target.value)}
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
                    value={emailNovo}
                    width="95%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setemailNovo(e.target.value)}
                  />
                </Label>
              </Div>
              <Div>
                <Label>
                  <Text fontSize="13px" as="h1" color="#353D49">
                    Senha
                  </Text>
                  <Input
                    type="text"
                    name="senha"
                    value={senhaNovo}
                    width="95%"
                    backgroundColor="dark-primary-100"
                    onChange={(e) => setsenhaNovo(e.target.value)}
                  />
                </Label>
                {/* <Grid marginTop="7%" gridTemplateColumns="15% 100%">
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
                </Grid> */}
              </Div>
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
            </form>
          </Div>
          <Div width="37%" display="inline-block">
            <form>
              <Div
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
              </Div>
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
                      id="DivdetalhestPerfil"
                      type="button"
                      textAlign="left"
                      fontSize={{ lg: '20px', xsm: '9px' }}
                      name="Administrador"
                      value="Administrador"
                      width="91%"
                    ></InputSelect>
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <InputSelect
                      id="DivSelectPerfil"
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
        <Div marginTop="1%" ml={{ lg: '0px', xsm: '20px' }}>
          <Link to="/UsuariosCadastrados">
            <Button
              backgroundColor="dark-primary-100"
              type="submit"
              width="200px"
              name="cadastrarUsuario"
              color="dark-primary-900"
            >
              DESCARTAR
            </Button>
          </Link>
          <Link to="/CadastrarUsuario" onClick={() => verifiedDta()}>
            <Button
              ml={{ lg: '15px', xsm: '0px' }}
              mt={{ lg: '10px', xsm: '10px' }}
              backgroundColor="green-primary-300"
              type="submit"
              width="200px"
              name="cadastrarUsuario"
              color="dark-primary-900"
            >
              CADASTRAR
            </Button>
          </Link>
        </Div>
        {ErrodadosInseridos && (
          <Div>
            <Text
              textAlign="left"
              fontSize="11px"
              color="red"
              fontWeight="bolder"
              as="h1"
            >
              Verifique se todos os dados foram inseridos e ses: telefone com
              ddd, cpf/cnpj/email validos
            </Text>
          </Div>
        )}
      </DivCenter>
    </>
  );
};

export default CadastrarUsuario;
