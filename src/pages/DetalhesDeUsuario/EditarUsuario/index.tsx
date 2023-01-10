import React, { useEffect, useState } from 'react';
import Div from '../../../components/styled/Containers/Div';
// import DivCenter from '../../../components/styled/Containers/CenterDiv';
import Text from '../../../components/styled/Texts/Text';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
// import SearchBar from '../../components/SearchBar';
// import Button from '../../components/Buttons/DefaultButton';
import Label from '../../../components/styled/Containers/Labels/index';
// import Input from '../../../components/styled/Inputs/InputText/Input';
import { Link } from 'react-router-dom';
import InputSelect from '../../../components/styled/Inputs/InputSelect/InputSelect';
// import SearchBar from 'components/SearchBar';
// import bordaPerfil from '../../images/lines/retanguloPerfil.svg';
// import picIcon from '../../images/Icons/pickIcon.png';
import picIcon from '../../../images/Icons/pickIcon.svg';
import Img from 'components/styled/Images/Img';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
import Button from '../../../components/Buttons/DefaultButton';
import FlexGap from 'components/styled/Containers/FlexGap';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { unmaskValue } from 'utils/mask';
import { useNavigate } from 'react-router-dom';
import { desformataDataBanco, formataDataBanco } from 'utils/data';
import { maskRg } from 'utils/rg';
// import { format } from 'date-fns';
// import axios from 'axios';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';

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

const UsuariosCadastrados = () => {
  const navigate = useNavigate();

  const [nomeVisualizar, setnomeVisualizar] = useState('');
  const [rgVisualizar, setrgVisualizar] = useState('');
  const [cpfVisualizar, setcpfVisualizar] = useState('');
  const [celularVisualizar, setcelularVisualizar] = useState('');
  const [emailVisualizar, setemailVisualizar] = useState('');
  const [userRole, setUserRole] = useState('user');
  const [dataDeNacimentoVisualizar, setdataDeNacimentoVisualizar] =
    useState('');

  useEffect(() => {
    // axios
    //   .get('https://crm.justutorial.com.br/api/users/')
    //   .then((response) => {
    //     console.log(response);
    //     console.log(response.data);
    //     console.log(response.data);
    //     console.log(response.data);
    //     console.log(response.data);
    //   });

    setnomeVisualizar(localStorage.getItem('nomeVisualizar') || '');
    setrgVisualizar(localStorage.getItem('rgVisualizar') || '');
    setcpfVisualizar(localStorage.getItem('cpfVisualizar') || '');
    setcelularVisualizar(localStorage.getItem('celularVisualizar') || '');
    setemailVisualizar(localStorage.getItem('emailVisualizar') || '');
    setdataDeNacimentoVisualizar(
      localStorage.getItem('dataDeNacimentoVisualizar') || '',
    );
    setUserRole(localStorage.getItem('isSuperUserVisualizar') || '');
  }, []);

  // const [showSearchBarInMobile, setShowSearchBarInMobile] =
  //   useState<boolean>(false);

  // const handleSearchTerm = async (searchTerm: string) => {
  //   try {
  //     console.log(searchTerm);
  //     // const response = await axios.get(`approval-panel?term${searchTerm}`)

  //     // approvalItems(response.data)
  //   } catch (error) {
  //     // Handle response error
  //   }
  // };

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

  const handleLogin: any = async (data: UserData) => {
    const cnpjCpfMasked = unmaskValue(methods.getValues('cpfCnpj'));
    const rgMasked = unmaskValue(methods.getValues('rg'));
    const celularMasked = unmaskValue(methods.getValues('celular'));
    const dataDeNascimentoMasked = formataDataBanco(
      methods.getValues('dataDeNascimento'),
    );
    // const dataDeNascimentoMasked = format(
    //   new Date(methods.getValues('dataDeNascimento')),
    //   'yyyy-mm-dd',
    // );

    console.log(data);

    try {
      //   const dataCreation = {
      //     username: cnpjCpfMasked,
      //     password: data.password,
      //     name: data.nomeCompleto,
      //     email: data.email,
      //     identity_document: rgMasked,
      //     birth_date: dataDeNascimentoMasked,
      //     mobile_number: celularMasked,
      //     is_superuser: data.user === 'superuser',
      //   };

      //   console.log(dataCreation);

      //   axios
      //     .post('https://crm.justutorial.com.br/api/users/', dataCreation)
      //     .then((response) => {
      //       console.log(response.data);
      //     });

      navigate('/UsuariosCadastrados');

      console.log('Aqui');
      console.log(cnpjCpfMasked);
      console.log(rgMasked);
      console.log(celularMasked);
      console.log(dataDeNascimentoMasked);
    } catch (error) {
      console.log(error);
    }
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
          Edição de Usuário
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
          // width={{
          //   xxsm: '100%',
          //   md: '100%',
          //   lg: '115%',
          //   xl: '180%',
          // }}
          maxWidth="80rem"
          flexWrap={{
            xxsm: 'wrap',
            xsm: 'wrap',
            sm: 'wrap',
            md: 'wrap',
            lg: 'nowrap',
          }}
          justifyContent="space-between"
          // pl="5rem"
          // pr="5rem"
        >
          <Div width="100%" display="inline-block">
            <Div>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Nome Completo
                </Text>
                <FormInput
                  type="text"
                  // name="nomeCompleto"
                  value={nomeVisualizar}
                  onChange={(e: any) => setnomeVisualizar(e.target.value)}
                  width="100%"
                  // backgroundColor="dark-primary-100"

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
                  type="text"
                  // name="rgSsp"
                  value={maskRg(rgVisualizar)}
                  onChange={(e: any) => setrgVisualizar(e.target.value)}
                  width="100%"
                  // backgroundColor="dark-primary-100"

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
                  // name="cnpjCpf"
                  value={cpfVisualizar}
                  onChange={(e: any) => setcpfVisualizar(e.target.value)}
                  width="100%"
                  // backgroundColor="dark-primary-100"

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
                <MaskedInput
                  type="text"
                  // name="dataDeNascimento"
                  value={desformataDataBanco(dataDeNacimentoVisualizar)}
                  // value={format(
                  //   new Date(dataDeNacimentoVisualizar),
                  //   'dd/mm/yyyy',
                  // )}
                  onChange={(e: any) =>
                    setdataDeNacimentoVisualizar(e.target.value)
                  }
                  width="100%"
                  fontSize={{ xsm: '1rem', lg: '1rem' }}
                  // backgroundColor="dark-primary-100"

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
                  // name="celular"
                  value={celularVisualizar}
                  onChange={(e: any) => setcelularVisualizar(e.target.value)}
                  width="100%"
                  // backgroundColor="dark-primary-100"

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
                  // name="email"
                  value={emailVisualizar}
                  // onChange={(e: any) => setemailVisualizar(e.target.value)}
                  width="100%"
                  // backgroundColor="dark-primary-100"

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
                    type="text"
                    // name="senha"
                    // value={senhaVisualizar}
                    width="100%"
                    // backgroundColor="dark-primary-100"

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
            </Div>
            <Div mb={{ xxsm: '2rem', xsm: '4rem', lg: '0' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Usuário
                </Text>
                <FormInput
                  type="text"
                  // name="email"
                  value="User"
                  width="100%"
                  // backgroundColor="dark-primary-100"

                  label=""
                  register={methods.register}
                  validationName="user"
                  errors={methods.formState.errors?.user}
                />
              </Label>
            </Div>
            {/* <Div
              mt={{ lg: '40px', xsm: '30px' }}
              ml={{ lg: '130px', xsm: '10px' }}
            >
              <Link to="/UsuariosCadastrados">
                <Button
                  // backgroundColor="dark-primary-100"
                  type="submit"
                  width={{
                    lg: '250px',
                    xsm: '100px',
                  }}
                  name="cadastrarUsuario"
                  color="dark-primary-900"
                >
                  VOLTAR
                </Button>
              </Link>*/}
          </Div>
          <Flex
            width="100%"
            maxWidth="45rem"
            justifyContent="center"
            alignItems="center"
          >
            <Div className="bordaPerfil">
              {/* <Div
              display={{ lg: 'block', xsm: 'none' }}
              position="absolute"
              top="14%"
            >
              <Img
                src={bordaPerfil}
                width="108%"
                height="422px"
                alt="bordaPerfil"
                zIndex="0"
              />
            </Div> */}
              {/* <Div marginLeft="4%" marginTop="2%"> */}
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
                        userRole === 'user'
                          ? 'DivSelectPerfil'
                          : 'DivdetalhestPerfilSelected'
                      }
                      type="button"
                      textAlign="left"
                      disabled={true}
                      name="Atendente"
                      value="Atendente"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      onClick={() => setUserRole('user')}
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
                      disabled={true}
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
          // width={{
          //   xxsm: '100%',
          //   xsm: '100%',
          //   sm: '100%',
          //   md: '100%',
          //   lg: '150%',
          //   xl: '150%',
          // }}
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
          // ml={{ xxsm: '1.5rem', xsm: '2rem', sm: '0', md: '0', lg: '0px' }}
          // mb="1rem"
        >
          <Link to="/UsuariosCadastrados">
            <DefaultButtonBlack
              // backgroundColor="dark-primary-100"
              mt="2rem"
              mb="1.5rem"
              // ml={{
              //   xxsm: '1.5rem',
              //   xsm: '2rem',
              //   sm: '5rem',
              //   md: '5rem',
              //   lg: '5rem',
              // }}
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
