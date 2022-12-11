import Text from '../../components/styled/Texts/Text';
import profileDataBackgroud from '../../images/Icons/halfProfile.png';
import picProfile from '../../images/Icons/picProfileGreen.png';
import './index.css';
import Button from '../../components/Buttons/DefaultButton';
import Div from '../../components/styled/Containers/Div';
import InLine from '../../components/styled/Containers/DivInLine';
import Flex from '../../components/styled/Containers/Flex';
import Input from '../../components/styled/Inputs/InputText/Input';
import Grid from '../../components/styled/Containers/Grid';
// import Label from '../../components/styled/Containers/Labels/index';
import H2 from '../../components/styled/Texts/H2';
import { Link } from 'react-router-dom';
// import H6 from '../../components/styled/Texts/H6';
import React, { useState } from 'react';
import Picture from '../../components/Picture/ index';

function SingUp() {
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [rg, setRg] = useState('');
  const [cnpjCpf, setCNPJCPF] = useState('');
  const [dataDeNascimento, setDataDeNascimento] = useState('');
  const [celular, setcelular] = useState('');
  const [email, setEmail] = useState('');
  const [ErrodadosInseridos, setErrodadosInseridos] = useState(false);
  const [ssp, setSSP] = useState('');

  const cadastrarDados = (
    nome: string,
    rgs: any,
    cnpjcpf: any,
    datadenascimento: any,
    telefone: any,
    eMail: any,
  ) => {
    const verifiedRg = rg.length >= 7;
    const verifiedcnpjcpf = cnpjcpf.length === 11 || cnpjcpf.length === 14;
    const verifiedTelefone = telefone.length >= 9;
    const verifiedEmail = eMail.indexOf('@') > 0 && eMail.indexOf('.com') > 0;
    const verifiedNome = nome.indexOf(' ') !== -1 && nome.length > 5;

    const verifiedDta = () => {
      if (
        verifiedRg &&
        verifiedcnpjcpf &&
        datadenascimento &&
        verifiedTelefone &&
        verifiedEmail &&
        verifiedNome
      ) {
        setErrodadosInseridos(false);
        return true;
      }
      setErrodadosInseridos(true);
    };

    if (verifiedDta()) {
      localStorage.setItem('nomecompleto', nome);
      localStorage.setItem('rgssp', rg);
      localStorage.setItem('cnpjcpf', cnpjcpf);
      localStorage.setItem('datadenascimento', datadenascimento);
      localStorage.setItem('telefone', telefone);
      localStorage.setItem('email', eMail);
      localStorage.setItem('ssp', ssp);
      window.location.replace('/singUp2');
    }
  };
  return (
    <Grid
      width="100%"
      height="100%"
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
            <img src={picProfile} alt="picProfile" className="picProfile" />
          </InLine>
          <InLine position="relative" bottom="10%" left="2%">
            <Link
              style={{
                top: '10%',
                color: '#71cd8c',
                textDecoration: 'none',
              }}
              to="/singUp"
            >
              {/* <H6 text-align="center" color="green-rimarsy-700">
                Adicionar Foto de Perfil
              </H6> */}
            </Link>
          </InLine>
        </Flex>
        <Div className="titleProfileData">
          <H2 color="green-primary-700">Preencha os campos </H2>
        </Div>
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
                  Nome Completo:
                </Text>
                <Input
                  onChange={(e) => setNomeCompleto(e.target.value)}
                  type="text"
                  name="nomeCompleto"
                  value={nomeCompleto}
                  width="80%"
                />
              </Div>
              <Div
                as="label"
                gridColumn={{
                  xsm: '1 / span 2',
                  md: '1 / span 1',
                }}
                margin="5px"
              >
                <Text fontSize="15px" as="h1" color="#353D49">
                  RG:
                </Text>
                <Input
                  onChange={(e) => setRg(e.target.value)}
                  type="text"
                  name="rgSsp"
                  value={rg}
                  width="90%"
                />
              </Div>
              <Div
                as="label"
                gridColumn={{
                  xsm: '1 / span 2',
                  md: '2 / span 2',
                }}
                margin="5px"
              >
                <Text fontSize="15px" as="h1" color="#353D49">
                  SSP:
                </Text>
                <Input
                  onChange={(e) => setSSP(e.target.value)}
                  type="text"
                  name="cnpjCpf"
                  value={ssp}
                  width="60%"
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
                  CNPJ/CPF:
                </Text>
                <Input
                  onChange={(e) => setCNPJCPF(e.target.value)}
                  type="number"
                  name="cnpjCpf"
                  value={cnpjCpf}
                  width="80%"
                />
              </Div>

              <Div
                as="label"
                gridColumn={{
                  xsm: '1 / span 2',
                  md: '1 / span 1',
                }}
                margin="5px"
              >
                <Text fontSize="15px" as="h1" color="#353D49">
                  Data de Nascimento:
                </Text>
                <Input
                  onChange={(e) => setDataDeNascimento(e.target.value)}
                  type="date"
                  name="dataDeNascimento"
                  value={dataDeNascimento}
                  width="90%"
                />
              </Div>
              <Div
                as="label"
                gridColumn={{
                  xsm: '1 / span 2',
                  md: '2 / span 1',
                }}
                margin="5px"
              >
                <Text fontSize="15px" as="h1" color="#353D49">
                  Celular:
                </Text>
                <Input
                  onChange={(e) => setcelular(e.target.value)}
                  type="number"
                  name="celular"
                  value={celular}
                  width="60%"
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
                  E-mail
                </Text>
                <Input
                  onChange={(e) => setEmail(e.target.value)}
                  type="text"
                  name="email"
                  value={email}
                  width="80%"
                />
              </Div>
            </Grid>
          </form>
        </Div>
        <Flex
          margin="10px"
          paddingRight="20%"
          alignContent="center"
          alignItems="center"
          justifyContent={{
            xsm: 'start',
            md: 'center',
          }}
        >
          <Button
            backgroundColor="green-primary-200"
            type="submit"
            width="150px"
            onClick={() =>
              cadastrarDados(
                nomeCompleto,
                rg,
                cnpjCpf,
                dataDeNascimento,
                celular,
                email,
              )
            }
            name="proximo"
          >
            PRÓXIMO
          </Button>
        </Flex>
        {ErrodadosInseridos && (
          <Div>
            <Text
              textAlign="left"
              fontSize="11px"
              color="red"
              fontWeight="bolder"
              as="h1"
            >
              Verifique se todos os dados foram inseridos e ses: telefone com
              ddd, cpf/cnpj/email validos
            </Text>
          </Div>
        )}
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
  );
}

export default SingUp;
