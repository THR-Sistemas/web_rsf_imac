import Text from '../../components/styled/Texts/Text';
import profileDataBackgroud from '../../images/Icons/Frame.svg';
import picProfile from '../../images/Icons/picProfile.svg';
import background from '../../images/Icons/Group.png';
import backgroundLightGreen from '../../images/Icons/backgroundLightGreen.png';
import './index.css';
import Button from '../../components/Buttons/DefaultButton';
import Div from '../../components/styled/Containers/Div';
import InLine from '../../components/styled/Containers/DivInLine';
import Flex from '../../components/styled/Containers/Flex';
// import Input from '../../components/styled/Inputs/InputText/Input';
import Grid from '../../components/styled/Containers/Grid';
// import Label from '../../components/styled/Containers/Labels/index';
import H2 from '../../components/styled/Texts/H2';
import { Link } from 'react-router-dom';
// import H6 from '../../components/styled/Texts/H6';
// import React, { useState } from 'react';
// import Picture from '../../components/Picture/';
import ImgOpacity from 'components/styled/Images/ImgOpacity';
import Img from 'components/styled/Images/Img';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import MaskedInput from 'components/Inputs/MaskedInput';
import FormInput from 'components/Inputs/FormInput';
import { unmaskValue } from 'utils/mask';
import { useNavigate } from 'react-router-dom';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';

interface IForm {
  nomeCompleto: string;
  rg: string;
  cpfCnpj: string;
  dataDeNascimento: string;
  celular: string;
  email: string;
}

function SingUp() {
  const navigate = useNavigate();

  // const [nomeCompleto] = useState('');
  // const [rg] = useState('');
  // const [cnpjCpf] = useState('');
  // const [dataDeNascimento] = useState('');
  // const [celular] = useState('');
  // const [email] = useState('');
  // const [ErrodadosInseridos, setErrodadosInseridos] = useState(false);
  // const [ssp, setSSP] = useState('');

  const cadastrarDados = (
    nome: string,
    rgs: any,
    cnpjcpf: any,
    datadenascimento: any,
    telefone: any,
    eMail: any,
  ) => {
    // const verifiedRg = rg.length >= 7;
    // const verifiedcnpjcpf = cnpjcpf.length === 11 || cnpjcpf.length === 14;
    // const verifiedTelefone = telefone.length >= 9;
    // const verifiedEmail = eMail.indexOf('@') > 0 && eMail.indexOf('.com') > 0;
    // const verifiedNome = nome.indexOf(' ') !== -1 && nome.length > 5;

    // const verifiedDta = () => {
    //   if (
    //     verifiedRg &&
    //     verifiedcnpjcpf &&
    //     datadenascimento &&
    //     verifiedTelefone &&
    //     verifiedEmail &&
    //     verifiedNome
    //   ) {
    //     // setErrodadosInseridos(false);
    //     return true;
    //   }
    //   // setErrodadosInseridos(true);
    // };

    localStorage.setItem('nomecompleto', nome);
    localStorage.setItem('rgssp', rgs);
    localStorage.setItem('cnpjcpf', cnpjcpf);
    localStorage.setItem('datadenascimento', datadenascimento);
    localStorage.setItem('telefone', telefone);
    localStorage.setItem('email', eMail);
    // localStorage.setItem('ssp', ssp);
    navigate('/singUp2');
  };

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
  });

  const methods = useForm<IForm>({
    resolver: yupResolver(rules),
  });

  const handleLogin: any = async (data: IForm) => {
    const cnpjCpfMasked = unmaskValue(methods.getValues('cpfCnpj'));
    const rgMasked = unmaskValue(methods.getValues('rg'));
    const celularMasked = unmaskValue(methods.getValues('celular'));

    console.log(data);

    try {
      cadastrarDados(
        data.nomeCompleto,
        data.rg,
        data.cpfCnpj,
        data.dataDeNascimento,
        data.celular,
        data.email,
      );

      console.log(cnpjCpfMasked);
      console.log(rgMasked);
      console.log(celularMasked);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="main">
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
          // xxsm: '0%',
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
              <InLine>
                <Img src={picProfile} alt="picProfile" className="picProfile" />
              </InLine>
              <InLine position="relative" bottom="5%" left="2%">
                <Link
                  style={{
                    top: '10%',
                    color: '#71cd8c',
                    textDecoration: 'none',
                  }}
                  to="/singUp"
                >
                  <Text
                    text-align="center"
                    color="green-rimarsy-700"
                    fontWeight="500"
                    fontSize={{
                      xxsm: '0.8rem',
                      xsm: '0.8rem',
                      sm: '0.9rem',
                      md: '1rem',
                    }}
                  >
                    Adicionar Foto de Perfil
                  </Text>
                </Link>
              </InLine>
            </Flex>
            <Div className="titleProfileData" marginTop="1rem">
              <H2
                color="green-primary-700"
                fontSize={{
                  xxsm: '0.9rem',
                  xsm: '0.9rem',
                  sm: '1.5rem',
                  md: '2rem',
                }}
              >
                Preencha os campos
              </H2>
            </Div>
            <Div>
              <Grid
                gridTemplateColumns="repeat(2, 1fr)"
                gridTemplateRows={{
                  xsm: 'repeat(6, 1fr)',
                  md: 'repeat(4, 1fr)',
                }}
                gridColumnGap="0.5rem"
                mt="1rem"
                // justifyContent="center"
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
                    Nome Completo
                  </Text>
                  <FormInput
                    label=""
                    width={{
                      xxsm: '87%',
                      xsm: '88%',
                      md: '90%',
                    }}
                    register={methods.register}
                    validationName="nomeCompleto"
                    errors={methods.formState.errors?.nomeCompleto}
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 2',
                    xsm: '1 / span 2',
                    md: '1 / span 1',
                  }}
                  margin="5px"
                >
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    RG
                  </Text>
                  <MaskedInput
                    label=""
                    width="90%"
                    register={methods.register}
                    validationName="rg"
                    errors={methods.formState.errors?.rg}
                    mask={'00.000.000-0'}
                  />
                </Div>
                {/* <Div
                  as="label"
                  gridColumn={{
                    xsm: '1 / span 2',
                    md: '2 / span 2',
                  }}
                  margin="5px"
                >
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    SSP
                  </Text>
                  <Input
                    onChange={(e) => setSSP(e.target.value)}
                    type="text"
                    name="cnpjCpf"
                    value={ssp}
                    width="60%"
                  />
                </Div> */}
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 2',
                    xsm: '1 / span 2',
                    md: '2 / span 1',
                  }}
                  margin="5px"
                >
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    CNPJ/CPF
                  </Text>
                  <MaskedInput
                    label=""
                    width={{
                      xxsm: '90%',
                      xsm: '90%',
                      md: '82%',
                    }}
                    register={methods.register}
                    validationName="cpfCnpj"
                    errors={methods.formState.errors?.cpfCnpj}
                    mask={[
                      { mask: '000.000.000-00' },
                      { mask: '00.000.000/0000-00' },
                    ]}
                  />
                </Div>

                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 2',
                    xsm: '1 / span 2',
                    md: '1 / span 1',
                  }}
                  margin="5px"
                >
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    Data de Nascimento
                  </Text>
                  <MaskedInput
                    label=""
                    width="90%"
                    register={methods.register}
                    validationName="dataDeNascimento"
                    errors={methods.formState.errors?.dataDeNascimento}
                    mask={'00/00/0000'}
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 2',
                    xsm: '1 / span 2',
                    md: '2 / span 1',
                  }}
                  margin="5px"
                >
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    Celular
                  </Text>
                  <MaskedInput
                    label=""
                    width={{
                      xxsm: '90%',
                      xsm: '90%',
                      md: '82%',
                    }}
                    register={methods.register}
                    validationName="celular"
                    errors={methods.formState.errors?.celular}
                    mask={'(00) 00000-0000'}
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
                    E-mail
                  </Text>
                  <FormInput
                    label=""
                    width={{
                      xxsm: '87%',
                      xsm: '88%',
                      md: '90%',
                    }}
                    register={methods.register}
                    validationName="email"
                    errors={methods.formState.errors?.email}
                  />
                </Div>
              </Grid>
            </Div>
            <Flex
              margin="10px"
              paddingRight="20%"
              alignContent="center"
              alignItems="center"
              justifyContent={{
                xsm: 'start',
                md: 'start',
              }}
            >
              <Button
                backgroundColor="green-primary-200"
                type="submit"
                width="14rem"
                fontSize="0.9rem"
                // onClick={() =>
                //   cadastrarDados(
                //     nomeCompleto,
                //     rg,
                //     cnpjCpf,
                //     dataDeNascimento,
                //     celular,
                //     email,
                //   )
                // }
                name="proximo"
                mt="1rem"
              >
                PRÓXIMO
              </Button>
            </Flex>

            {/* {ErrodadosInseridos && (
              <Div>
                <Text
                  mt="2rem"
                  mb="2rem"
                  textAlign="left"
                  fontSize="1rem"
                  color="red"
                  fontWeight="bolder"
                  as="h1"
                >
                  Verifique se todos os dados foram inseridos e ses: telefone
                  com ddd, cpf/cnpj/email validos
                </Text>
              </Div>
            )} */}
          </Flex>
        </form>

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
      </Grid>
    </div>
  );
}

export default SingUp;
