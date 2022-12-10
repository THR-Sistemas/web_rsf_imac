import React, { useState, useEffect, useRef, useContext } from 'react';
import { SmallBold, H6Bold, InputLogin } from 'assets/styles';
import './index.css';
import Ellipse from 'images/ellipse/Ellipse.png';
import ImacLogo from 'components/IMAC/imacLogo';
import { Link, useNavigate } from 'react-router-dom';
import Div from 'components/styled/Containers/Div';
import Small from 'components/styled/Texts/Small';
import H3 from 'components/styled/Texts/H3';
import H5 from 'components/styled/Texts/H5';
import x from 'images/Icons/x.png';
import Modal from 'components/styled/Containers/Modal';
import ButtonLogin from 'components/Buttons/ButtonLogin';
import Button from 'components/Buttons/DefaultButton';
import ConfirmEmail from 'images/Icons/confirmaEmail.png';
import Input from 'components/styled/Inputs/Input';
import { AuthContext } from 'contexts/Auth/AuthContext';
import Text from 'components/styled/Texts/Text';

function SingIn() {
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [initialBack, setInitialBack] = useState(true);
  const [principal, setPrincipal] = useState(false);
  const [cpfRecuperacao, setcpfRecuperacao] = useState('');

  const [showInvalidCredentialsMessage, setShowInvalidCredentialsMessage] =
    useState<boolean>(false);

  const cpfCnpjInput = useRef<HTMLInputElement | null>(null);
  const passwordInput = useRef<HTMLInputElement | null>(null);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const openModal = () => {
    setShowModal((prev) => !prev);
  };

  const openModal2 = () => {
    const tamanhoCpfRecuperacao = cpfRecuperacao.length;
    if (tamanhoCpfRecuperacao === 11 || tamanhoCpfRecuperacao === 14) {
      setShowModal2((prev) => !prev);
      setShowModal((prev) => !prev);
    }
  };

  const openModal3 = () => {
    setShowModal2((prev) => !prev);
  };

  const handleLogin = async () => {
    if (cpfCnpjInput.current?.value && passwordInput.current?.value) {
      try {
        const isLoggedIn = await login(
          cpfCnpjInput.current.value,
          passwordInput.current.value,
        );

        if (isLoggedIn) {
          navigate('/');
          return;
        }
        setShowInvalidCredentialsMessage(true);
      } catch (error) {
        console.log(error);
      }
    }
  };

  useEffect(() => {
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
                <Div padding="10px" position="absolute" right="3%" top="3%">
                  <Link
                    style={{
                      top: '10%',
                      color: '#71cd8c',
                      textDecoration: 'none',
                    }}
                    to="/login"
                    onClick={openModal}
                  >
                    <img src={x} height="10px" alt="ok" />
                  </Link>
                </Div>
                <Div>
                  <H3 color="#232932" fontWeight="900">
                    Seja Bem-vindo!
                  </H3>
                </Div>
                <Div width="80%">
                  <SmallBold fontSize="12px" color="#232932">
                    Preencha seu CPF abaixo para que possamos
                  </SmallBold>
                  <Div marginTop="-5%">
                    <SmallBold fontSize="12px" color="black">
                      localizar o seu cadastro
                    </SmallBold>
                  </Div>
                </Div>
                <Div
                  color="#353D49"
                  marginTop="10px"
                  marginBottom="10px"
                  width="90%"
                >
                  <H5 fontWeight="bolder">CPF</H5>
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
                  onClick={openModal2}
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
            <div className="login">
              <div>
                <div id="imacLogo">
                  <ImacLogo footerLogo="true" />
                </div>
                <div className="loginData">
                  <H6Bold>CPF</H6Bold>
                  <Input
                    name="cpf"
                    type="text"
                    ref={cpfCnpjInput}
                    width="80%"
                    height="2.5rem"
                    pl="1rem"
                    border="none"
                    borderRadius="0.5rem"
                    bg="dark-primary-50"
                    fontSize="1.2rem"
                  />
                  <H6Bold>SENHA</H6Bold>
                  <Input
                    name="password"
                    type="password"
                    ref={passwordInput}
                    width="80%"
                    height="2.5rem"
                    pl="1rem"
                    border="none"
                    borderRadius="0.5rem"
                    bg="dark-primary-50"
                    fontSize="1.2rem"
                  />
                  {showInvalidCredentialsMessage && (
                    <>
                      <br />
                      <Text
                        as="small"
                        mt="1rem"
                        fontSize="1rem"
                        fontWeight="bolder"
                        color="red-negative"
                      >
                        As credênciais informadas estão incorretas.
                      </Text>
                    </>
                  )}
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
                <ButtonLogin name="ENTRAR" onClick={handleLogin}>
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
