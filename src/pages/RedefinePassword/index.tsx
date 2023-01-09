import Text from '../../components/styled/Texts/Text';
// import profileDataBackgroud from '../../images/Icons/halfProfile.png';
import profileDataBackgroud from '../../images/Icons/Frame.svg';
import Button from '../../components/Buttons/DefaultButton';
import Div from '../../components/styled/Containers/Div';
// import Input from '../../components/styled/Inputs/InputText/Input';
import H2 from '../../components/styled/Texts/H2';
import Modal from '../../components/styled/Containers/Modal';
import Background from '../../components/styled/Containers/Background';
import Ok from '../../images/Icons/Ok.png';
import x from '../../images/Icons/x.png';
import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import Flex from '../../components/styled/Containers/Flex';
import Grid from '../../components/styled/Containers/Grid';
// import Picture from '../../components/Picture/ index';
// import { newUser } from 'services/http/user';
// import { unmaskValue } from 'utils/mask';
import ImgOpacity from 'components/styled/Images/ImgOpacity';
import background from '../../images/Icons/Group.png';
import backgroundLightGreen from '../../images/Icons/backgroundLightGreen.png';
import './index.css';
import Img from 'components/styled/Images/Img';
import FormInput from 'components/Inputs/FormInput';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// import { formataDataBanco } from 'utils/data';

interface IForm {
  senha: string;
  validaSenha: string;
}

function RedefinePassword() {
  // const { uuid, token } = useParams();
  const [searchParams] = useSearchParams();
  console.log(searchParams);
  console.log(searchParams.get('uuid'));
  console.log(searchParams.get('token'));

  // const navigate = useNavigate();
  const [showModal /*,setShowModal*/] = useState(false);
  // const [password /*,setPassword*/] = useState('');
  // const [confirmPassword /*,setConfirmPassword*/] = useState('');
  // const [creationAuthorized, setCreationAuthorized] = useState(false);

  // const validarSenha = () => {
  //   if (password === confirmPassword) {
  //     localStorage.setItem('password', password);
  //     return true;
  //   }

  //   return false;
  // };

  // const postToApi = useCallback(async (dataForApi: any) => {
  //   console.log(dataForApi);
  //   await newUser(dataForApi);
  // }, []);

  // useEffect(() => {
  //   const cnpjCpf = localStorage.getItem('cnpjcpf');
  //   const nomeCompleto = localStorage.getItem('nomecompleto');
  //   const rgSsp = localStorage.getItem('rgssp');
  //   const dataDeNascimento = localStorage.getItem('datadenascimento');
  //   const celular = localStorage.getItem('telefone');
  //   const email = localStorage.getItem('email');
  //   const senha = localStorage.getItem('password');
  //   // const ssptosend = localStorage.getItem('ssp');

  //   const dataCreation = {
  //     username: unmaskValue(cnpjCpf!),
  //     password: senha,
  //     name: nomeCompleto,
  //     email: email,
  //     identity_document: unmaskValue(rgSsp!),
  //     // ssp: ssptosend,
  //     birth_date: formataDataBanco(dataDeNascimento!),
  //     mobile_number: unmaskValue(celular!),
  //     is_superuser: false,
  //   };

  //   if (creationAuthorized) {
  //     console.log(dataCreation);
  //     postToApi(dataCreation);
  //     setShowModal(true);

  //     setTimeout(() => {
  //       setShowModal(false);

  //       navigate(`/login`);
  //     }, 1900);
  //   }
  // }, [creationAuthorized, navigate, postToApi]);

  // const cadastrarSenha = () => {
  //   if (validarSenha()) {
  //     setCreationAuthorized(true);
  //   }

  //   // navigate(`/login`);
  // };

  const handleLogin: any = async (data: IForm) => {
    try {
      console.log(data);

      console.log('Aqui');
    } catch (error) {
      console.log(error);
    }
  };

  const rules = yup.object().shape({
    senha: yup.string().required('Campo obrigatório.'),
    validaSenha: yup.string().required('Campo obrigatório.'),
  });

  const methods = useForm<IForm>({
    resolver: yupResolver(rules),
  });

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
      <ImgOpacity
        src={background}
        zIndex="5"
        position="absolute"
        top="0"
        left="0"
        className="main-background"
      />
      <ImgOpacity
        src={backgroundLightGreen}
        alt=""
        className="background-green"
      />
      <Grid
        zIndex="10"
        position="absolute"
        top="0"
        left="0"
        width={{
          xxsm: '0%',
          xsm: '100%',
          sm: '100%',
          md: '100%',
        }}
        height="100%"
        gridTemplateColumns={{
          xxsm: '90%',
          xsm: '90%',
          lg: '60% 40%',
          xl: '50% 50%',
        }}
        m="0.5rem"
      >
        <form onSubmit={methods.handleSubmit(handleLogin)}>
          <Flex
            as="main"
            flexDirection="column"
            pl={{
              xxsm: '0rem',
              xsm: '1rem',
              md: '5rem',
              lg: '3rem',
            }}
            pr={{
              xxsm: '0rem',
              xsm: '1rem',
              md: '5rem',
              lg: '0rem',
            }}
            pt={{
              xxsm: '0rem',
              xsm: '1.5rem',
              md: '3rem',
              lg: '10rem',
              xl: '15rem',
            }}
            // marginTop="100px"
            // height="600px"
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
                <H2
                  color="green-primary-700"
                  fontSize={{
                    // xxsm: '0.9rem',
                    // xsm: '0.9rem',
                    sm: '1.5rem',
                    md: '2rem',
                  }}
                >
                  Redefinir Senha
                </H2>
              </Div>
            </Flex>
            <Div>
              <Grid
                gridTemplateColumns="repeat(2, 1fr)"
                gridTemplateRows={{
                  xsm: 'repeat(7, 1fr)',
                  md: 'repeat(4, 1fr)',
                }}
                gridColumnGap="0.5rem"
                mt="1rem"
              >
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 3',
                    xsm: '1 / span 3',
                    md: '1 / span 3',
                  }}
                  margin="5px"
                >
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    Nova senha
                  </Text>
                  <FormInput
                    type="text"
                    label=""
                    width={{
                      xxsm: '87%',
                      xsm: '88%',
                      md: '90%',
                    }}
                    register={methods.register}
                    validationName="senha"
                    errors={methods.formState.errors?.senha}
                    // name="password"
                    // onChange={(e) => setPassword(e.target.value)}
                    // value={password}
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 3',
                    xsm: '1 / span 3',
                    md: '1 / span 3',
                  }}
                  margin="5px"
                >
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    Confirme sua nova senha
                  </Text>
                  <FormInput
                    type="text"
                    label=""
                    width={{
                      xxsm: '87%',
                      xsm: '88%',
                      md: '90%',
                    }}
                    register={methods.register}
                    validationName="validaSenha"
                    errors={methods.formState.errors?.validaSenha}
                    // name="validaSenha"
                    // onChange={(e) => setConfirmPassword(e.target.value)}
                    // value={confirmPassword}
                  />
                </Div>
                <Button
                  type="submit"
                  backgroundColor="green-primary-700"
                  width="14rem"
                  fontSize="0.9rem"
                  // onClick={cadastrarSenha}
                  // marginLeft="60%"
                  mt="1rem"
                >
                  CONCLUIR
                </Button>
              </Grid>
            </Div>
          </Flex>
        </form>
        <Flex height="100%" alignItems="center" justifyContent="center">
          <Div
            minWidth={{
              lg: '100%',
              xl: '100%',
            }}
            minHeight={{
              lg: '100%',
              xl: '100%',
            }}
            position="relative"
            className="profileDataBackgroud"
          >
            <Img
              src={profileDataBackgroud}
              alt=""
              height="80%"
              width="80%"
              position="absolute"
              left="0"
              top="0"
              zIndex="10"
            />
          </Div>
        </Flex>
      </Grid>
    </>
  );
}

export default RedefinePassword;
