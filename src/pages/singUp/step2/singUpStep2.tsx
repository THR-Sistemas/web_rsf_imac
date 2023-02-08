import Text from '../../../components/styled/Texts/Text';
import profileDataBackgroud from '../../../images/Icons/Frame.svg';
import Button from '../../../components/Buttons/DefaultButton';
import Div from '../../../components/styled/Containers/Div';
import H2 from '../../../components/styled/Texts/H2';
import { useNavigate, useLocation } from 'react-router-dom';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
import { newUser } from 'services/http/user';
import background from '../../../images/Icons/Group.png';
import backgroundLightGreen from '../../../images/Icons/backgroundLightGreen.png';
import '../index.css';
import Img from 'components/styled/Images/Img';
import FormInput from 'components/Inputs/FormInput';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ISignInForm1 } from '..';
import User from 'types/User';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { format } from 'date-fns';

interface IForm {
  password: string;
  validatePassword: string;
}

function SingUp2() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const MySwal = withReactContent(Swal);

  const { mutate: createUserMutation } = useMutation<
    Partial<User>,
    AxiosError<ResponseErrors>,
    Partial<User>
  >((user) => newUser(user), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Cadastro realizado com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate('/login');
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const rules = yup.object().shape({
    password: yup
      .string()
      .required('A senha é obrigatória')
      .min(8, 'A senha deve ter no mínimo 8 caracteres')
      .matches(/[a-z]/, 'A senha deve conter pelo menos uma letra minúscula')
      .matches(/[A-Z]/, 'A senha deve conter pelo menos uma letra maiúscula')
      .matches(/\d/, 'A senha deve conter pelo menos um número')
      .matches(
        /[^a-zA-Z\d]/,
        'A senha deve conter pelo menos um caractere especial',
      ),
    validatePassword: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'are-passwords-equal',
        'As senhas devem ser iguais!',
        (value, { parent }) => {
          return value === parent?.password;
        },
      ),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IForm>({
    resolver: yupResolver(rules),
  });

  const onSubmit = async (data: IForm) => {
    const step1: ISignInForm1 = state;

    const formattedDataForApi: Partial<User> = {
      ...data,
      username: step1.cpfCnpj,
      name: step1.name,
      email: step1.email,
      identity_document: step1.rg,
      birth_date: format(new Date(step1.birthDate), 'yyyy-MM-dd'),
      mobile_number: step1.phone,
    };

    createUserMutation(formattedDataForApi);
  };

  return (
    <>
      <Img
        src={background}
        zIndex="5"
        position="absolute"
        top="0"
        left="0"
        opacity="0.5"
        className="main-background"
      />
      <Img
        src={backgroundLightGreen}
        alt=""
        opacity="0.5"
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
        <form onSubmit={handleSubmit(onSubmit)}>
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
                    sm: '1.5rem',
                    md: '2rem',
                  }}
                >
                  Preencha os campos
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
                    Senha
                  </Text>
                  <FormInput
                    type="password"
                    label=""
                    width={{
                      xxsm: '87%',
                      xsm: '88%',
                      md: '90%',
                    }}
                    register={register}
                    validationName="password"
                    errors={errors?.password}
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
                    Confirme sua senha
                  </Text>
                  <FormInput
                    type="password"
                    label=""
                    width={{
                      xxsm: '87%',
                      xsm: '88%',
                      md: '90%',
                    }}
                    register={register}
                    validationName="validatePassword"
                    errors={errors?.validatePassword}
                  />
                </Div>
                <Button
                  type="submit"
                  backgroundColor="green-primary-700"
                  width="14rem"
                  fontSize="0.9rem"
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

export default SingUp2;
