/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useContext } from 'react';
import { SmallBold, H6Bold, InputLogin } from 'assets/styles';
import './index.css';
import axios from 'axios';
import Ellipse from 'images/ellipse/Ellipse.png';
import ImacLogo from 'components/IMAC/imacLogo';
import { Link, useNavigate } from 'react-router-dom';
import Div from 'components/styled/Containers/Div';
import Small from 'components/styled/Texts/Small';
import x from 'images/Icons/x.png';
import Modal from 'components/styled/Containers/Modal';
import ButtonLogin from 'components/Buttons/ButtonLogin';
import Button from 'components/Buttons/DefaultButton';
import ConfirmEmail from 'images/Icons/confirmaEmail.png';
import Input from 'components/styled/Inputs/Input';
import { AuthContext } from 'contexts/Auth/AuthContext';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import MaskedInput from 'components/Inputs/MaskedInput';
import { useForm } from 'react-hook-form';
import { unmaskValue } from 'utils/mask';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

interface ILogin {
  cpfCnpj: string;
  password: string;
  rememberMe: boolean;
}

function SingIn() {
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [initialBack, setInitialBack] = useState(true);
  const [principal, setPrincipal] = useState(false);
  const [cpfRecuperacao, setcpfRecuperacao] = useState('');
  // const [password, setpassword] = useState('');
  const [envioAutorizado, setEnvioAutorizado] = useState(false);

  const rules = yup.object().shape({
    cpfCnpj: yup.string().required(''),
    password: yup.string().required(''),
    rememberMe: yup.boolean(),
  });

  useEffect(() => {
    localStorage.setItem('cpfRecuperacao', cpfRecuperacao);
  }, [cpfRecuperacao]);

  const [showInvalidCredentialsMessage, setShowInvalidCredentialsMessage] =
    useState<boolean>(false);

  const methods = useForm<ILogin>({
    resolver: yupResolver(rules),
  });

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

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

  const handleLogin = async () => {
    const cnpj = unmaskValue(methods.getValues('cpfCnpj'));
    const password = methods.getValues('password');
    const rememberMe = methods.getValues('rememberMe');

    try {
      const isLoggedIn = await login(cnpj, password, rememberMe);

      if (isLoggedIn) {
        navigate('/');
        return;
      }
      setShowInvalidCredentialsMessage(true);
    } catch (error) {
      console.log(error);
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
    }, 4000);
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
                    CPF / CNPJ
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
                  <H6Bold>CPF / CNPJ</H6Bold>
                  <MaskedInput
                    label=""
                    type="text"
                    register={methods.register}
                    validationName="cpfCnpj"
                    errors={methods.formState.errors?.cpfCnpj}
                    mask={[
                      { mask: '000.000.000-00' },
                      { mask: '00.000.000/0000-00' },
                    ]}
                    width="80%"
                    height="2.5rem"
                    pl="1rem"
                    border="none"
                    borderRadius="0.5rem"
                    bg="dark-primary-50"
                    fontSize="1.2rem"
                    textAlign="center"
                  />
                  <H6Bold>SENHA</H6Bold>
                  <Input
                    type="password"
                    {...methods.register('password')}
                    width="80%"
                    height="2.5rem"
                    pl="1rem"
                    border="none"
                    borderRadius="0.5rem"
                    bg="dark-primary-50"
                    fontSize="1.2rem"
                    textAlign="center"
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
                    <input
                      className="checkbox"
                      type="checkbox"
                      {...methods.register('rememberMe')}
                    />
                    <Small> Lembrar dados</Small>
                  </Div>
                  <a onClick={openModal}>
                    <SmallBold color="#D6DF24">Esqueci minha senha</SmallBold>
                  </a>
                </Flex>
              </Div>
              <Div position="relative" marginTop="30px">
                <ButtonLogin
                  name="ENTRAR"
                  onClick={methods.handleSubmit(handleLogin)}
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
