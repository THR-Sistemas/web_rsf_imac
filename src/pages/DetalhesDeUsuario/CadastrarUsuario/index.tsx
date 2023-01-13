import React, { useState } from 'react';
import Div from '../../../components/styled/Containers/Div';
import Text from '../../../components/styled/Texts/Text';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
import Button from '../../../components/Buttons/DefaultButton';
import Label from '../../../components/styled/Containers/Labels/index';
import { Link } from 'react-router-dom';
import InputSelect from '../../../components/styled/Inputs/InputSelect/InputSelect';
import picIcon from '../../../images/Icons/pickIcon.svg';

import { AxiosError } from 'axios';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
// import SearchBar from 'components/SearchBar';
import Img from 'components/styled/Images/Img';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import { unmaskValue } from 'utils/mask';
import { useNavigate } from 'react-router-dom';
import FlexGap from '../../../components/styled/Containers/FlexGap';
import { formataDataBanco } from '../../../utils/data';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import { newUser } from 'services/http/user';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import User from 'types/User';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

interface UserData {
  nomeCompleto: string;
  rg: string;
  cpfCnpj: string;
  dataDeNascimento: string;
  celular: string;
  email: string;
  password: string;
  user: string;
}

const CadastrarUsuario = () => {
  const navigate = useNavigate();

  const MySwal = withReactContent(Swal);

  const [userRole, setUserRole] = useState('user');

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
          navigate('/UsuariosCadastrados');
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const rules = yup.object().shape({
    nomeCompleto: yup.string().required('Campo obrigatório.'),
    rg: yup.string().required('Campo obrigatório.'),
    cpfCnpj: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'is-cpfCnpj',
        'Digite um CPF ou CNPJ válido',
        (value) => validateCPF(value || '') || validateCNPJ(value || ''),
      ),
    dataDeNascimento: yup.string().required('Campo obrigatório.'),
    celular: yup.string().required('Campo obrigatório.'),
    email: yup
      .string()
      .email('Digite um Email válido')
      .required('Campo obrigatório.'),
    password: yup.string().required('Campo obrigatório.'),
    user: yup.string().required('Campo obrigatório.'),
  });

  const methods = useForm<UserData>({
    resolver: yupResolver(rules),
  });

  const handleLogin = async (data: UserData) => {
    const cnpjCpfUnmasked = unmaskValue(data.cpfCnpj);
    const rgUnmasked = unmaskValue(data.rg);
    const numberUnmasked = unmaskValue(data.celular);
    const birthDateUnmasked = formataDataBanco(data.dataDeNascimento);

    const dataCreation = {
      username: cnpjCpfUnmasked,
      password: data.password,
      name: data.nomeCompleto,
      email: data.email,
      identity_document: rgUnmasked,
      birth_date: birthDateUnmasked,
      mobile_number: numberUnmasked,
      is_superuser: data.user === 'superuser',
    };

    createUserMutation(dataCreation);
  };

  return (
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
          Cadastro de Usuário
        </Text>
        {/* <Div
            display={{ lg: 'flex', xsm: 'none', sm: 'none' }}
            mt={{ xsm: '1rem', md: '0rem' }}
          >
            <SearchBar
              handleSearch={handleSearchTerm}
              activeOnMobile={setShowSearchBarInMobile}
              isActiveOnMobile={showSearchBarInMobile}
            />
          </Div> */}
      </Flex>
      <form onSubmit={methods.handleSubmit(handleLogin)} className="form">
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
                  validationName="nomeCompleto"
                  errors={methods.formState.errors?.nomeCompleto}
                />
              </Label>
            </Div>
            <Grid gridTemplateColumns={{ lg: '50% 50%', xsm: '50% 50%' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  RG/SSP
                </Text>
                <MaskedInput
                  label=""
                  register={methods.register}
                  validationName="rg"
                  errors={methods.formState.errors?.rg}
                  mask={'00.000.000-0'}
                  type="text"
                  width="100%"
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
                <Text
                  width={{ xsm: '5rem', sm: '11rem', md: '11rem' }}
                  fontSize="0.9rem"
                  fontWeight="600"
                  color="#353D49"
                >
                  Data de Nascimento
                </Text>
                <MaskedInput
                  type="text"
                  fontSize={{ xsm: '1rem', lg: '1rem' }}
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="dataDeNascimento"
                  errors={methods.formState.errors?.dataDeNascimento}
                  mask={'00/00/0000'}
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
                  validationName="celular"
                  errors={methods.formState.errors?.celular}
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
                  label=""
                  register={methods.register}
                  validationName="email"
                  errors={methods.formState.errors?.email}
                />
              </Label>
            </Div>
            <Div>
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
                    type="password"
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
                    xsm: '25% 80%',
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
            </Div>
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
              <Grid gridTemplateColumns="130%">
                <Div>
                  <Label>
                    <InputSelect
                      id={
                        userRole === 'user'
                          ? 'DivSelectPerfil'
                          : 'DivdetalhestPerfilSelected'
                      }
                      type="button"
                      textAlign="left"
                      name="Atendente"
                      value="Atendente"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      onClick={() => setUserRole('superuser')}
                    />
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <InputSelect
                      id={
                        userRole === 'superuser'
                          ? 'DivSelectPerfil'
                          : 'DivdetalhestPerfilSelected'
                      }
                      type="button"
                      textAlign="left"
                      name="usuario"
                      value="Usuário"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      onClick={() => setUserRole('user')}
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
          mb="1rem"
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
            mt="2rem"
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

export default CadastrarUsuario;
