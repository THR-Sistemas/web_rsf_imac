import { SmallBold, H6Bold, InputLogin } from '../../assets/styles';
import './index.css';
import Ellipse from '../../images/ellipse/Ellipse.png';
// import linha1 from '../../images/lines/linha-1.png';
// import linha2 from '../../images/lines/linha-2.png';
// import linha3 from '../../images/lines/linha-3.png';
// import GreenButton from '../../components/Buttons/greenButton';
import ImacLogo from '../../components/IMAC/imacLogo';
import { Link } from 'react-router-dom';
import Div from '../../components/styled/Containers/Div';
import Small from '../../components/styled/Texts/Small';
// import H3 from '../../components/styled/Texts/H3';
// import H5 from '../../components/styled/Texts/H5';
import Text from '../../components/styled/Texts/Text';
import React, { useState, useEffect } from 'react';
import x from '../../images/Icons/x.png';
import Modal from '../../components/styled/Containers/Modal';
import ButtonLogin from '../../components/Buttons/ButtonLogin';
import Button from '../../components/Buttons/DefaultButton';
import ConfirmEmail from '../../images/Icons/confirmaEmail.png';
import axios from 'axios';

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
        {initialBack && <Div className="startBackground"></Div>}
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
            {/* <div className="backgroundLines">
          <img src={linha1} className="linha1" alt="linha1" />
          <img src={linha2} className="linha2" alt="linha2" />
          <img src={linha3} className="linha3" alt="linha3" />
        </div> */}
            <div className="login">
              <div>
                <div id="imacLogo">
                  <ImacLogo footerLogo="true" />
                </div>
                <div className="loginData">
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
                </div>
                <div className="cpfSelection">
                  <input className="checkbox" type="checkbox" />
                  <Small>Lembrar CPF</Small>
                </div>
                <a onClick={openModal}>
                  <SmallBold color="#D6DF24" className="forgotPassword">
                    Esqueci minha senha
                  </SmallBold>
                </a>
              </div>
              <Div position="relative" marginTop="30px">
                <ButtonLogin
                  onClick={() => entrar(cpf, password)}
                  name="ENTRAR"
                >
                  ENTRAR
                </ButtonLogin>
              </Div>
              <div>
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
              </div>
            </div>
            <div className="aviso">
              <SmallBold>
                O Instituto de Meio Ambiente do Acre – IMAC, Autarquia Estadual,
                foi criada através da lei nº 851,de 23 de outubro de 1986 e tem
                como princípio básico ser o executor da política ambiental do
                Estado, dentro dos preceitos estabelecidos pela Lei nº 1117/94.
              </SmallBold>
            </div>
          </header>
        )}
      </div>
    </>
  );
}

export default SingIn;
