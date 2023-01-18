import React, { useEffect } from 'react';
import Div from '../../../components/styled/Containers/Div';
import Text from '../../../components/styled/Texts/Text';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
import Label from '../../../components/styled/Containers/Labels/index';
import { Link, useParams } from 'react-router-dom';
import InputSelect from '../../../components/styled/Inputs/InputSelect/InputSelect';
// import picIcon from '../../../images/Icons/pickIcon.svg';
// import Img from 'components/styled/Images/Img';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
import Button from '../../../components/Buttons/DefaultButton';
import FlexGap from '../../../components/styled/Containers/FlexGap';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { unmaskValue } from 'utils/mask';
import { useNavigate } from 'react-router-dom';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import User from 'types/User';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getUserById, putUser } from 'services/http/user';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { format } from 'date-fns';

interface UserData {
  name?: string;
  rg?: string;
  cpfCnpj?: string;
  birthDate?: string;
  phone?: string;
  email?: string;
  user?: string;
}

const UsuariosCadastrados = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const MySwal = withReactContent(Swal);

  const { mutate: putUserMutation } = useMutation<
    Partial<User>,
    AxiosError<ResponseErrors>,
    Partial<User>
  >((user) => putUser(id!, user), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Usuário alterado com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate('/UsuariosCadastrados');
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const { data: userData, isLoading: isUserLoading } = useQuery<
    Partial<User>,
    AxiosError<ResponseErrors>,
    Partial<User>
  >(['getUserById'], () => getUserById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const rules = yup.object().shape({
    name: yup.string().required('Campo obrigatório.').nullable(),
    rg: yup.string().required('Campo obrigatório.').nullable(),
    cpfCnpj: yup
      .string()
      .required('Campo obrigatório.')
      .nullable()
      .test(
        'is-cpfCnpj',
        'Digite um CPF ou CNPJ válido',
        (value) => validateCPF(value || '') || validateCNPJ(value || ''),
      ),
    birthDate: yup.string().required('Campo obrigatório.').nullable(),
    phone: yup.string().required('Campo obrigatório.').nullable(),
    email: yup
      .string()
      .email('Digite um Email válido')
      .required('Campo obrigatório.')
      .nullable(),
    user: yup.string().required('Campo obrigatório.'),
  });

  const methods = useForm<UserData>({
    resolver: yupResolver(rules),
    defaultValues: {
      phone: userData?.mobile_number,
      cpfCnpj: userData?.cpfCnpj,
      birthDate: userData?.birth_date,
      email: userData?.email,
      name: userData?.name,
      user: userData?.is_staff
        ? 'staff'
        : userData?.is_superuser
        ? 'superuser'
        : 'user',
      rg: userData?.identity_document,
    },
  });

  const userRole = methods.watch('user');

  const onSubmit = async (data: UserData) => {
    const cnpjCpfUnmasked = unmaskValue(methods.getValues('cpfCnpj')!);
    const rgUnmasked = unmaskValue(methods.getValues('rg')!);
    const phoneUnmasked = unmaskValue(methods.getValues('phone')!);

    const formattedDataForApi = {
      username: cnpjCpfUnmasked,
      name: data.name,
      email: data.email,
      identity_document: rgUnmasked,
      birth_date: format(new Date(data.birthDate!), 'yyyy-MM-dd'),
      mobile_number: phoneUnmasked,
      is_superuser: data.user === 'superuser',
    };

    putUserMutation(formattedDataForApi);
  };

  useEffect(() => {
    if (!userData) return;

    methods.setValue('phone', userData?.mobile_number);
    methods.setValue('cpfCnpj', userData?.username);
    methods.setValue('birthDate', userData?.birth_date);
    methods.setValue('email', userData?.email);
    methods.setValue('name', userData?.name);
    methods.setValue(
      'user',
      userData?.is_staff
        ? 'staff'
        : userData?.is_superuser
        ? 'superuser'
        : 'user',
    );
    methods.setValue('rg', userData?.identity_document);
  }, [methods, userData]);

  return isUserLoading ? (
    <>Loading...</>
  ) : (
    <Flex
      width="100%"
      overflowX="hidden"
      alignItems="center"
      flexDirection="column"
      justifyContent="center"
    >
      <Flex
        width="100%"
        my="2rem"
        mb="3rem"
        justifyContent="center"
        alignContent="center"
        alignSelf="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
      >
        <Text
          as="h1"
          color="green-primary-700"
          fontSize={{
            xxsm: '1rem',
            xsm: '1.2rem',
            sm: '1.7rem',
            lg: '2rem',
          }}
          textAlign="center"
        >
          Edição de Usuário
        </Text>
      </Flex>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="form">
        <FlexGap
          width="100%"
          maxWidth="80rem"
          flexWrap={{
            xxsm: 'wrap',
            xsm: 'wrap',
            sm: 'wrap',
            md: 'wrap',
            lg: 'nowrap',
          }}
          justifyContent="space-between"
        >
          <Div width="100%" display="inline-block">
            <Div>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Nome Completo
                </Text>
                <FormInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="name"
                  errors={methods.formState.errors?.name}
                />
              </Label>
            </Div>
            <Grid gridTemplateColumns={{ lg: '50% 50%', xsm: '50% 50%' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  RG/SSP
                </Text>
                <MaskedInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="rg"
                  errors={methods.formState.errors?.rg}
                  mask={'00.000.000-0'}
                />
              </Label>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  CNPJ/CPF
                </Text>
                <MaskedInput
                  type="text"
                  width="100%"
                  label={''}
                  register={methods.register}
                  validationName="cpfCnpj"
                  errors={methods.formState.errors?.cpfCnpj}
                  mask={[
                    { mask: '000.000.000-00' },
                    { mask: '00.000.000/0000-00' },
                  ]}
                />
              </Label>
            </Grid>
            <Grid gridTemplateColumns={{ lg: '50% 50%', xsm: '50% 50%' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Data de Nascimento
                </Text>
                <FormInput
                  type="date"
                  width="100%"
                  fontSize={{ xsm: '1rem', lg: '1rem' }}
                  label=""
                  register={methods.register}
                  validationName="birthDate"
                  errors={methods.formState.errors?.birthDate}
                />
              </Label>
              <Label>
                <Text
                  fontSize="0.9rem"
                  fontWeight="600"
                  color="#353D49"
                  mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                >
                  Celular
                </Text>
                <MaskedInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="phone"
                  errors={methods.formState.errors?.phone}
                  mask={'(00) 00000-0000'}
                />
              </Label>
            </Grid>
            <Div>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  E-mail
                </Text>
                <FormInput
                  type="text"
                  width="100%"
                  // backgroundColor="dark-primary-100"

                  label=""
                  register={methods.register}
                  validationName="email"
                  errors={methods.formState.errors?.email}
                />
              </Label>
            </Div>
            {/* <Div>
              <Grid
                marginTop="1rem"
                gridTemplateColumns={{
                  xxsm: '100%',
                  xsm: '100%',
                  sm: '100%',
                  md: '100%',
                  lg: '100%',
                  xl: '45% 60%',
                }}
              >
                <Label>
                  <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                    Senha
                  </Text>
                  <FormInput
                    type="text"
                    width="100%"
                    label=""
                    register={methods.register}
                    validationName="password"
                    errors={methods.formState.errors?.password}
                  />
                </Label>
                <Grid
                  marginTop={{
                    xsm: '0.5rem',
                    sm: '0.5rem',
                    md: '0.5rem',
                    lg: '0.5rem',
                    xl: '1.5rem',
                  }}
                  gridTemplateColumns={{
                    xxsm: '55% 35%',
                    xsm: '25% 50%',
                    sm: '25% 50%',
                    md: '20% 75%',
                    lg: '15% 75%',
                    xl: '15% 70%',
                  }}
                >
                  <Link
                    style={{
                      top: '10%',
                      textDecoration: 'none',
                    }}
                    to="/DetalhesUsuario"
                  >
                    <Img
                      src={picIcon}
                      alt="picIcon"
                      height="2.5rem"
                      width="2.5rem"
                      marginLeft="0.5rem"
                      marginTop={{
                        xxsm: '1rem',
                        xsm: '0rem',
                      }}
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
                      marginTop="0.75rem"
                      fontSize="0.9rem"
                      fontWeight="600"
                      textAlign="justify"
                      color="dark-primary-900"
                      marginLeft="0.5rem"
                    >
                      Adicionar Foto de Perfil
                    </Text>
                  </Link>
                </Grid>
              </Grid>
            </Div> */}
            <Div mb={{ xxsm: '2rem', xsm: '4rem', lg: '0' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Usuário
                </Text>
                <FormInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="user"
                  errors={methods.formState.errors?.user}
                />
              </Label>
            </Div>
          </Div>
          <Flex
            width="100%"
            maxWidth="45rem"
            justifyContent="center"
            alignItems="center"
          >
            <Div className="bordaPerfil">
              <Text
                as="span"
                fontSize="0.9rem"
                fontWeight="600"
                color="#353D49"
                marginLeft="4%"
                marginTop="2%"
                className="textPerfil"
              >
                Perfil do usuário
              </Text>
              {/* </Div> */}
              <Grid gridTemplateColumns="130%">
                <Div>
                  <Label>
                    <InputSelect
                      id={
                        userRole === 'staff'
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      textAlign="left"
                      name="atendente"
                      value="Atendente"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      onClick={() => methods.setValue('user', 'superuser')}
                    />
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <InputSelect
                      id={
                        userRole === 'user'
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      textAlign="left"
                      name="usuario"
                      value="Usuário"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      onClick={() => methods.setValue('user', 'user')}
                    />
                  </Label>
                </Div>
              </Grid>
            </Div>
          </Flex>
        </FlexGap>
        <Flex
          width="100%"
          alignItems="center"
          justifyContent="center"
          flexWrap={{
            xxsm: 'wrap',
            xsm: 'wrap',
            sm: 'wrap',
            md: 'wrap',
            lg: 'nowrap',
          }}
          marginTop="1%"
        >
          <Link to="/UsuariosCadastrados">
            <DefaultButtonBlack
              mt="2rem"
              mb="1.5rem"
              type="button"
              width={{
                xxsm: '10rem',
                xsm: '10rem',
                sm: '10rem',
                md: '12rem',
                lg: '15rem',
              }}
              name="cadastrarUsuario"
              color="dark-primary-900"
            >
              DESCARTAR
            </DefaultButtonBlack>
          </Link>
          <Button
            type="submit"
            ml={{ lg: '15px', xsm: '0px' }}
            mt={{
              xxsm: '0rem',
              xsm: '2rem',
              sm: '2rem',
            }}
            mb="1.5rem"
            backgroundColor="blue-positive"
            width={{
              xxsm: '10rem',
              xsm: '10rem',
              sm: '10rem',
              md: '12rem',
              lg: '15rem',
            }}
            name="cadastrarUsuario"
            color="dark-primary-900"
          >
            SALVAR
          </Button>
        </Flex>
      </form>
    </Flex>
  );
};

export default UsuariosCadastrados;
