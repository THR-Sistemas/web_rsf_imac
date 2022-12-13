import Text from '../../../components/styled/Texts/Text';
import profileDataBackgroud from '../../../images/Icons/halfProfile.png';
import Button from '../../../components/Buttons/DefaultButton';
import Div from '../../../components/styled/Containers/Div';
import Input from '../../../components/styled/Inputs/InputText/Input';
import H2 from '../../../components/styled/Texts/H2';
import Modal from '../../../components/styled/Containers/Modal';
import Background from '../../../components/styled/Containers/Background';
import Ok from '../../../images/Icons/Ok.png';
import x from '../../../images/Icons/x.png';
import { Link, useNavigate } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
import Picture from '../../../components/Picture/ index';
import { newUser } from 'services/http/user';
import { unmaskValue } from 'utils/mask';

function SingUp2() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [creationAuthorized, setCreationAuthorized] = useState(false);

  const validarSenha = () => {
    if (password === confirmPassword && confirmPassword.length >= 8) {
      localStorage.setItem('password', password);
      return true;
    }

    return false;
  };

  const postToApi = useCallback(async (dataForApi: any) => {
    await newUser(dataForApi);
  }, []);

  useEffect(() => {
    const cnpjCpf = localStorage.getItem('cnpjcpf');
    const nomeCompleto = localStorage.getItem('nomecompleto');
    const rgSsp = localStorage.getItem('rgssp');
    const dataDeNascimento = localStorage.getItem('datadenascimento');
    const celular = localStorage.getItem('telefone');
    const email = localStorage.getItem('email');
    const senha = localStorage.getItem('password');
    const ssptosend = localStorage.getItem('ssp');

    const dataCreation = {
      username: unmaskValue(cnpjCpf!),
      password: senha,
      name: nomeCompleto,
      email: email,
      identity_document: rgSsp,
      ssp: ssptosend,
      birth_date: dataDeNascimento,
      mobile_number: celular,
      is_superuser: false,
    };

    if (creationAuthorized) {
      postToApi(dataCreation);
      setShowModal(true);

      setTimeout(() => {
        setShowModal(false);

        navigate(`/`);
      }, 1900);
    }
  }, [creationAuthorized, navigate, postToApi]);

  const cadastrarSenha = () => {
    if (validarSenha()) {
      setCreationAuthorized(true);
    }
  };

  return (
    <>
      {showModal ? (
        <Background>
          <Modal>
            <Div position="absolute" right="3%" top="3%">
              <Link
                style={{
                  top: '10%',
                  color: '#71cd8c',
                  textDecoration: 'none',
                }}
                to="/login"
              >
                <img src={x} height="10px" alt="ok" />
              </Link>
            </Div>
            <Div>
              <img src={Ok} height="80px" alt="ok" />
            </Div>
            <Div>
              <H2 color="dark-primary-900">Cadastro realizado com sucesso</H2>
            </Div>
          </Modal>
        </Background>
      ) : null}
      <Grid
        width="100%"
        height="10px"
        gridTemplateColumns={{
          xsm: '100%',
          lg: '60% 40%',
          xl: '50% 50%',
        }}
      >
        <Flex
          as="main"
          flexDirection="column"
          pl={{
            xsm: '1rem',
            md: '5rem',
            lg: '3rem',
          }}
          pr={{
            xsm: '1rem',
            md: '5rem',
            lg: '0rem',
          }}
          pt={{
            xsm: '1.5rem',
            md: '3rem',
          }}
          marginTop="100px"
          height="600px"
        >
          <Flex
            alignItems="center"
            justifyContent={{
              xsm: 'start',
              md: 'start',
            }}
            mt="1.5rem"
          >
            <Div>
              <H2 color="green-primary-700">Preencha os campos </H2>
            </Div>
          </Flex>
          <Div>
            <form>
              <Grid
                gridTemplateColumns="repeat(2, 1fr)"
                gridTemplateRows={{
                  xsm: 'repeat(7, 1fr)',
                  md: 'repeat(4, 1fr)',
                }}
                gridColumnGap="0.5rem"
                mt="1.5rem"
              >
                <Div
                  as="label"
                  gridColumn={{
                    xsm: '1 / span 3',
                    md: '1 / span 3',
                  }}
                  margin="5px"
                >
                  <Text fontSize="15px" as="h1" color="#353D49">
                    Senha:
                  </Text>
                  <Input
                    width="100%"
                    type="text"
                    name="password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xsm: '1 / span 3',
                    md: '1 / span 3',
                  }}
                  margin="5px"
                >
                  <Text fontSize="15px" as="h1" color="#353D49">
                    Confirme sua senha:
                  </Text>
                  <Input
                    width="100%"
                    type="text"
                    name="validaSenha"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    value={confirmPassword}
                  />
                </Div>
                <Button
                  backgroundColor="green-primary-700"
                  type="submit"
                  width="150px"
                  onClick={() => cadastrarSenha()}
                  marginLeft="60%"
                >
                  CONCLUIR
                </Button>
              </Grid>
            </form>
          </Div>
        </Flex>
        <Flex height="100%" alignItems="center" justifyContent="center">
          <Div
            width={{
              lg: '100%',
              xl: '100%',
            }}
            height={{
              lg: '100%',
              xl: '100%',
            }}
          >
            <Picture
              minWidthShow={1024}
              src={profileDataBackgroud}
              alt="GIF de cadeado se fechando"
              height="100%"
              width="100%"
            />
          </Div>
        </Flex>
      </Grid>
    </>
  );
}

export default SingUp2;
