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
import Label from '../../components/styled/Containers/Labels/index';
import H2 from '../../components/styled/Texts/H2';
import { Link } from 'react-router-dom';
import H6 from '../../components/styled/Texts/H6';
import React, { useState } from 'react';

function SingUp() {
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [rgSsp, setRgSSP] = useState('');
  const [cnpjCpf, setCNPJCPF] = useState('');
  const [dataDeNascimento, setDataDeNascimento] = useState('');
  const [celular, setcelular] = useState('');
  const [email, setEmail] = useState('');

  const cadastrarDados = (
    nome: string,
    rgssp: any,
    cnpjcpf: any,
    datadenascimento: any,
    telefone: any,
    eMail: any,
  ) => {
    const verifiedRg = rgssp.length >= 7;
    const verifiedcnpjcpf = cnpjcpf.length === 11 || cnpjcpf.length === 14;
    const verifiedTelefone = telefone.length === 11;
    const verifiedEmail = eMail.indexOf('@') > 0;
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
        return true;
      }
      return false;
    };

    if (verifiedDta()) {
      localStorage.setItem('nomecompleto', nome);
      localStorage.setItem('rgssp', rgssp);
      localStorage.setItem('cnpjcpf', cnpjcpf);
      localStorage.setItem('datadenascimento', datadenascimento);
      localStorage.setItem('telefone', telefone);
      localStorage.setItem('email', eMail);
      window.location.replace('/singUp2');
    }
  };
  return (
    <Div
      style={{ backgroundImage: `url(${profileDataBackgroud})` }}
      backgroundRepeat="no-repeat"
      backgroundSize="50%"
      backgroundPosition="right"
      px="3rem"
      border="1px solid #DCDCDC"
      height="100vh"
      width="100vw"
    >
      <Flex>
        <Div className="profileData">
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
              <H6 text-align="center" color="green-rimarsy-700">
                Adicionar Foto de Perfil
              </H6>
            </Link>
          </InLine>
          <Div className="titleProfileData">
            <H2 color="green-primary-700">Preencha os campos </H2>
          </Div>
          <Div>
            <form>
              <Div>
                <Label>
                  <Text fontSize="15px" as="h1" color="#353D49">
                    Nome Completo:
                  </Text>
                  <Input
                    onChange={(e) => setNomeCompleto(e.target.value)}
                    type="text"
                    name="nomeCompleto"
                    value={nomeCompleto}
                    width="100%"
                  />
                </Label>
              </Div>
              <Grid gridTemplateColumns="255px 255px">
                <Label>
                  <Text fontSize="15px" as="h1" color="#353D49">
                    RG/SSP:
                  </Text>
                  <Input
                    onChange={(e) => setRgSSP(e.target.value)}
                    type="number"
                    name="rgSsp"
                    value={rgSsp}
                    width="90%"
                  />
                </Label>
                <Label>
                  <Text fontSize="15px" as="h1" color="#353D49">
                    CNPJ/CPF:
                  </Text>
                  <Input
                    onChange={(e) => setCNPJCPF(e.target.value)}
                    type="number"
                    name="cnpjCpf"
                    value={cnpjCpf}
                    width="90%"
                  />
                </Label>
              </Grid>
              <Grid gridTemplateColumns="255px 255px">
                <Label>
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
                </Label>
                <Label>
                  <Text fontSize="15px" as="h1" color="#353D49">
                    Celular:
                  </Text>
                  <Input
                    onChange={(e) => setcelular(e.target.value)}
                    type="number"
                    name="celular"
                    value={celular}
                    width="90%"
                  />
                </Label>
              </Grid>
              <Div>
                <Label>
                  <Text fontSize="15px" as="h1" color="#353D49">
                    E-mail
                  </Text>
                  <Input
                    onChange={(e) => setEmail(e.target.value)}
                    type="text"
                    name="email"
                    value={email}
                    width="100%"
                  />
                </Label>
              </Div>
            </form>
          </Div>
          <Div>
            <Button
              backgroundColor="green-primary-200"
              type="submit"
              width="150px"
              marginLeft="35%"
              onClick={() =>
                cadastrarDados(
                  nomeCompleto,
                  rgSsp,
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
          </Div>
        </Div>
      </Flex>
    </Div>
  );
}

export default SingUp;
