import { SmallBold, H6Bold, InputLogin } from '../../assets/styles';
import './index.css';
import Ellipse from '../../images/ellipse/Ellipse.png';
import ImacLogo from '../../components/IMAC/imacLogo';
import { Link } from 'react-router-dom';
import Div from '../../components/styled/Containers/Div';
import Small from '../../components/styled/Texts/Small';
import Text from '../../components/styled/Texts/Text';
import React, { useState, useEffect } from 'react';
import x from '../../images/Icons/x.png';
import Modal from '../../components/styled/Containers/Modal';
import ButtonLogin from '../../components/Buttons/ButtonLogin';
import Button from '../../components/Buttons/DefaultButton';
import ConfirmEmail from '../../images/Icons/confirmaEmail.png';
import axios from 'axios';
import Flex from '../../components/styled/Containers/Flex';

function SingIn() {
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [initialBack, setInitialBack] = useState(true);
  const [principal, setPrincipal] = useState(false);
  const [cpf, setcpf] = useState('');
  const [cpfRecuperacao, setcpfRecuperacao] = useState('');
  const [password, setpassword] = useState('');
  const [envioAutorizado, setEnvioAutorizado] = useState(false);

  useEffect(() => {
    localStorage.setItem('cpfRecuperacao', cpfRecuperacao);
  }, [cpfRecuperacao]);

  const openModal = () => {
    setShowModal((prev) => !prev);
  };

  const enviarCpfRecupercao = () => {
    const tamanhoCpfRecuperacao = cpfRecuperacao.length;
    if (tamanhoCpfRecuperacao === 11 || tamanhoCpfRecuperacao === 14) {
      setShowModal2((prev) => !prev);
      setShowModal((prev) => !prev);
      setEnvioAutorizado(true);
    }
  };

  const openModal3 = () => {
    setShowModal2((prev) => !prev);
  };

  const entrar = (valorcpf: any, valorPassword: any) => {
    var dBcpf = localStorage.getItem('cnpjcpf');
    var dBpassword = localStorage.getItem('password');

    if (
      dBcpf === valorcpf &&
      dBpassword === valorPassword &&
      valorPassword &&
      valorcpf
    ) {
      window.location.replace('/');
    }
  };

  useEffect(() => {
    const cpfRecuperacaoTosend = localStorage.getItem('cpfRecuperacao');
    if (envioAutorizado) {
      axios
        .get(
          'https://crm.justutorial.com.br/api/users/' +
            cpfRecuperacaoTosend +
            '/',
        )
        .then((response) => {
          console.log(response.data);
        });
    }
  }, [envioAutorizado]);

  React.useEffect(() => {
    const id = setTimeout(() => {
      setInitialBack(false);
      setPrincipal(true);
    }, 8000);
    return () => clearTimeout(id);
  }, []);
  return (
    <>
      <div className="AppImac">
        {initialBack && (
          <Div
            display={{
              xsm: 'none',
              sm: 'none',
              lg: 'flex',
            }}
            className="startBackground"
          ></Div>
        )}
        {principal && (
          <header className="App-header">
            {showModal ? (
              <Modal>
                <Div padding="5px" position="absolute" right="3%" top="0%">
                  <Link
                    style={{
                      top: '10%',
                      color: '#71cd8c',
                      textDecoration: 'none',
                    }}
                    to="/login"
                    onClick={openModal}
                  >
                    <img src={x} height="10px" alt="close" />
                  </Link>
                </Div>
                <Div>
                  <Text
                    as="h1"
                    fontSize="28px"
                    color="#232932"
                    fontWeight="bolder"
                  >
                    Seja Bem-vindo!
                  </Text>
                </Div>
                <Div width="80%" marginTop="0.3em">
                  <Text as="h1" fontSize="12px" color="black">
                    Preencha seu CPF abaixo para que possamos
                  </Text>
                  <Div>
                    <Text as="h1" fontSize="12px" color="black">
                      localizar o seu cadastro
                    </Text>
                  </Div>
                </Div>
                <Div
                  color="#353D49"
                  marginTop="10px"
                  marginBottom="10px"
                  width="90%"
                >
                  <Text
                    as="h1"
                    fontSize="20px"
                    color="#232932"
                    fontWeight="bolder"
                  >
                    CPF
                  </Text>
                  <InputLogin
                    onChange={(e) => setcpfRecuperacao(e.target.value)}
                    value={cpfRecuperacao}
                    type="number"
                    width="100%"
                    name="cpfRecuperacao"
                  />
                </Div>
                <Button
                  width="150px"
                  backgroundColor="green-primary-700"
                  type="submit"
                  onClick={enviarCpfRecupercao}
                >
                  Enviar
                </Button>
              </Modal>
            ) : null}
            {showModal2 ? (
              <Modal>
                <Div padding="10px" position="absolute" right="3%" top="3%">
                  <Link
                    style={{
                      color: '#71cd8c',
                      textDecoration: 'none',
                    }}
                    to="/login"
                    onClick={openModal3}
                  >
                    <img src={x} height="10px" alt="ok" />
                  </Link>
                </Div>
                <Div>
                  <img height="240px" src={ConfirmEmail} alt="confirmEmail" />
                </Div>
              </Modal>
            ) : null}
            <img src={Ellipse} className="App-ellipse" alt="Ellipse" />
            <Div
              width={{
                xsm: '80%',
                sm: '45%',
                lg: '30%',
              }}
              height="68%"
              className="login"
            >
              <Div marginTop="50px">
                <Div>
                  <ImacLogo footerLogo="true" />
                </Div>
                <Div className="loginData">
                  <H6Bold>CPF</H6Bold>
                  <InputLogin
                    onChange={(e) => setcpf(e.target.value)}
                    type="number"
                    name="cpf"
                    value={cpf}
                  />
                  <H6Bold>SENHA</H6Bold>
                  <InputLogin
                    onChange={(e) => setpassword(e.target.value)}
                    value={password}
                    type="text"
                    name="senha"
                  />
                </Div>
                <Flex
                  alignSelf="center"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Div
                    width={{
                      xsm: '45%',
                      sm: '45%',
                      lg: '30%',
                    }}
                    mr={{
                      xsm: '0%',
                      lg: '60px',
                    }}
                    ml={{
                      xsm: '0%',
                    }}
                  >
                    <input className="checkbox" type="checkbox" />
                    <Small>Lembrar CPF</Small>
                  </Div>
                  <a onClick={openModal}>
                    <SmallBold color="#D6DF24">Esqueci minha senha</SmallBold>
                  </a>
                </Flex>
              </Div>
              <Div position="relative" marginTop="30px">
                <ButtonLogin
                  onClick={() => entrar(cpf, password)}
                  name="ENTRAR"
                >
                  ENTRAR
                </ButtonLogin>
              </Div>
              <Div>
                <Link
                  style={{
                    top: '10%',
                    color: '#71cd8c',
                    textDecoration: 'none',
                  }}
                  to="/singUp"
                >
                  <SmallBold color="#D6DF24">Cadastre-se</SmallBold>
                </Link>
              </Div>
            </Div>
            <Div
              width={{
                xsm: '85%',
                sm: '35%',
                lg: '30%',
              }}
              height={{
                xsm: '35%',
                sm: '15%',
                lg: '20%',
              }}
              className="aviso"
            >
              <SmallBold>
                O Instituto de Meio Ambiente do Acre – IMAC, Autarquia Estadual,
                foi criada através da lei nº 851,de 23 de outubro de 1986 e tem
                como princípio básico ser o executor da política ambiental do
                Estado, dentro dos preceitos estabelecidos pela Lei nº 1117/94.
              </SmallBold>
            </Div>
          </header>
        )}
      </div>
    </>
  );
}

export default SingIn;
