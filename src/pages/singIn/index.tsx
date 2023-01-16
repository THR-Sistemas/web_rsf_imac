/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useContext } from 'react';
import * as yup from 'yup';
import './index.css';
import axios from 'axios';
import Ellipse from 'images/ellipse/Ellipse.png';
import ImacLogo from 'images/imacLogo.svg';
// import BackgroundYellow from 'images/background-amarelo.svg';
import { Link, useNavigate } from 'react-router-dom';
import Div from 'components/styled/Containers/Div';
import x from 'images/Icons/x.png';
import Modal from 'components/styled/Containers/Modal';
import ButtonLogin from 'components/Buttons/ButtonLogin';
import Button from 'components/Buttons/DefaultButton';
import ConfirmEmail from 'images/Icons/confirmaEmail.png';
import { AuthContext } from 'contexts/Auth/AuthContext';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import { useForm } from 'react-hook-form';
import { unmaskValue } from 'utils/mask';
import { yupResolver } from '@hookform/resolvers/yup';
import TextPointer from '../../components/styled/Texts/TextPointer';
import Img from 'components/styled/Images/Img';
import FlexGap from '../../components/styled/Containers/FlexGap';
import Input from 'components/styled/Inputs/InputText/Input';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import MaskedInput from 'components/Inputs/MaskedInput';
import FormInput from 'components/Inputs/FormInput';

interface ILogin {
  cpfCnpj: string;
  password: string;
  rememberMe: boolean;
}

interface IForgotPassword {
  cpfCnpjRecuperacao: string;
}

function SingIn() {
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [initialBack, setInitialBack] = useState(true);
  const [principal, setPrincipal] = useState(false);
  const [cpfRecuperacao, setcpfRecuperacao] = useState('');
  // const [password, setpassword] = useState('');
  const [envioAutorizado, setEnvioAutorizado] = useState(false);

  useEffect(() => {
    localStorage.setItem('cpfRecuperacao', cpfRecuperacao);
  }, [cpfRecuperacao]);

  const [showInvalidCredentialsMessage, setShowInvalidCredentialsMessage] =
    useState<boolean>(false);

  const rules = yup.object().shape({
    cpfCnpj: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'is-cpfCnpj',
        'Digite um CPF ou CNPJ válido',
        (value) => validateCPF(value || '') || validateCNPJ(value || ''),
      ),
    password: yup.string().required('Campo obrigatório.'),
    rememberMe: yup.boolean(),
  });

  const rulesForgotPassword = yup.object().shape({
    cpfCnpjRecuperacao: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'is-cpfCnpj',
        'Digite um CPF ou CNPJ válido',
        (value) => validateCPF(value || '') || validateCNPJ(value || ''),
      ),
  });

  const methods = useForm<ILogin>({
    resolver: yupResolver(rules),
  });

  const methodsForgotPassword = useForm<IForgotPassword>({
    resolver: yupResolver(rulesForgotPassword),
  });

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const openModal = () => {
    setShowModal((prev) => !prev);
  };

  const enviarCpfRecupercao = () => {
    // const tamanhoCpfRecuperacao = cpfRecuperacao.length;
    // if (tamanhoCpfRecuperacao === 11 || tamanhoCpfRecuperacao === 14) {
    setShowModal2((prev) => !prev);
    setShowModal((prev) => !prev);
    setEnvioAutorizado(true);
    // }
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

      const email = {
        email: cpfRecuperacaoTosend,
      };

      axios
        .post('https://crm.justutorial.com.br/api/password-reset/', email)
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
              xsm: 'flex',
              sm: 'flex',
              lg: 'flex',
            }}
            className="startBackground"
          ></Div>
        )}
        {principal && (
          <header className="App-header">
            <Div className="backgroundYellow"></Div>
            {showModal ? (
              <form
                onSubmit={methodsForgotPassword.handleSubmit(
                  enviarCpfRecupercao,
                )}
                className="formForgotPassword"
              >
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
                      fontSize="1.5rem"
                      color="#232932"
                      fontWeight="700"
                    >
                      Seja Bem-vindo!
                    </Text>
                  </Div>
                  <Div width="80%" marginTop="0.3em">
                    <Text
                      as="h1"
                      fontWeight="400"
                      fontSize="0.75rem"
                      color="black"
                    >
                      Preencha seu CPF abaixo para que possamos localizar o seu
                      cadastro
                    </Text>
                  </Div>
                  <Div color="#353D49" margin="1.5rem" width="90%">
                    <Text
                      as="h1"
                      fontSize="1rem"
                      color="#232932"
                      fontWeight="bolder"
                    >
                      CPF / CNPJ
                    </Text>
                    <MaskedInput
                      background="#D9D9D9"
                      border="none"
                      // onChange={(e: any) => setcpfRecuperacao(e.target.value)}
                      // value={cpfRecuperacao}
                      // name="cpfRecuperacao"
                      // type="text"
                      width="80%"
                      label=""
                      register={methodsForgotPassword.register}
                      validationName="cpfCnpjRecuperacao"
                      errors={
                        methodsForgotPassword.formState.errors
                          ?.cpfCnpjRecuperacao
                      }
                      mask={[
                        { mask: '000.000.000-00' },
                        { mask: '00.000.000/0000-00' },
                      ]}
                      errorStyles={{ textAlign: 'center' }}
                    />
                  </Div>
                  <Button
                    width="12rem"
                    backgroundColor="green-primary-700"
                    type="submit"
                    // onClick={enviarCpfRecupercao}
                  >
                    ENVIAR
                  </Button>
                </Modal>
              </form>
            ) : null}
            {showModal2 ? (
              <Modal mt="-10rem">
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
            <Flex
              justifyContent="space-between"
              alignItems="center"
              flexDirection="column"
            >
              <Div
                width={{
                  xxsm: '95%',
                  xsm: '80%',
                  sm: '55%',
                  md: '55%',
                  lg: '40%',
                }}
                height="60%"
                className="login"
              >
                <form onSubmit={methods.handleSubmit(handleLogin)}>
                  <Div
                    marginTop={{
                      xxsm: '1.5rem',
                      md: '3rem',
                    }}
                  >
                    <Div>
                      <Img
                        src={ImacLogo}
                        alt="Logo Imac"
                        className="logoImac"
                      />
                    </Div>
                    <Div className="loginData">
                      <Text fontWeight="500" fontSize="1rem" marginTop="1rem">
                        CPF / CNPJ
                      </Text>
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
                        width={{
                          xxsm: '70%',
                          md: '80%',
                        }}
                        height={{
                          xxsm: '2rem',
                          md: '2.5rem',
                        }}
                        pl="1rem"
                        border="none"
                        borderRadius="0.5rem"
                        bg="dark-primary-50"
                        fontSize="1.2rem"
                        textAlign="center"
                        errorStyles={{ fontWeight: '600', textAlign: 'center' }}
                      />
                      <Text fontWeight="500" fontSize="1rem" marginTop="1rem">
                        SENHA
                      </Text>
                      <FormInput
                        label=""
                        type="password"
                        register={methods.register}
                        validationName="password"
                        errors={methods.formState.errors?.password}
                        width={{
                          xxsm: '70%',
                          md: '80%',
                        }}
                        height={{
                          xxsm: '2rem',
                          md: '2.5rem',
                        }}
                        pl="1rem"
                        border="none"
                        borderRadius="0.5rem"
                        bg="dark-primary-50"
                        textAlign="center"
                        errorStyles={{ fontWeight: '600', textAlign: 'center' }}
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
                    <FlexGap
                      alignSelf="center"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <FlexGap
                        alignItems="center"
                        justifyContent="center"
                        width={{
                          xxsm: '50%',
                          xsm: '45%',
                          sm: '45%',
                          lg: '45%',
                        }}
                        mr={{
                          xxsm: '0%',
                          xsm: '0%',
                          sm: '0%',
                          md: '0%',
                          lg: '60px',
                        }}
                        ml={{
                          xxsm: '0%',
                          xsm: '0%',
                          sm: '0.5rem',
                          lg: '2rem',
                        }}
                      >
                        <input
                          className="checkbox"
                          type="checkbox"
                          {...methods.register('rememberMe')}
                        />
                        <Text
                          className="rememberData"
                          marginTop="1rem"
                          fontWeight="300"
                          fontSize={{
                            xxsm: '0.8rem',
                            xsm: '0.9rem',
                          }}
                        >
                          Lembrar CPF
                        </Text>
                      </FlexGap>
                      <TextPointer
                        onClick={openModal}
                        width="40%"
                        color="#D6DF24"
                        pr="1.25rem"
                        textAlign="left"
                        marginTop="1rem"
                        fontWeight="300"
                        fontSize={{
                          xxsm: '0.8rem',
                          xsm: '0.9rem',
                        }}
                      >
                        Esqueci minha senha
                      </TextPointer>
                    </FlexGap>
                  </Div>

                  <Div position="relative" marginTop="1rem">
                    <ButtonLogin
                      type="submit"
                      name="ENTRAR"
                      fontSize={{
                        xsm: '0.75rem',
                        sm: '0.75rem',
                        md: '0.9rem',
                      }}
                    >
                      ENTRAR
                    </ButtonLogin>
                  </Div>
                </form>
                <Div m="2rem">
                  <Link
                    style={{
                      top: '10%',
                      color: '#71cd8c',
                      textDecoration: 'none',
                    }}
                    to="/singUp"
                  >
                    <Text
                      fontSize={{
                        xxsm: '0.9rem',
                        md: '1rem',
                        lg: '1.25rem',
                      }}
                      fontWeight="600"
                      color="#D6DF24"
                    >
                      Cadastre-se
                    </Text>
                  </Link>
                </Div>
              </Div>
              <Div
                width={{
                  xxsm: '90%',
                  xsm: '85%',
                  sm: '45%',
                  lg: '30%',
                }}
                height={{
                  xxsm: '20%',
                  xsm: '35%',
                  sm: '15%',
                  lg: '20%',
                }}
                className="aviso"
              >
                <Text fontSize="0.9rem" fontWeight="500">
                  O Instituto de Meio Ambiente do Acre – IMAC, Autarquia
                  Estadual, foi criada através da lei nº 851,de 23 de outubro de
                  1986 e tem como princípio básico ser o executor da política
                  ambiental do Estado, dentro dos preceitos estabelecidos pela
                  Lei nº 1117/94.
                </Text>
              </Div>
            </Flex>
          </header>
        )}
      </div>
    </>
  );
}

export default SingIn;
