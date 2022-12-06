import { PBold } from '../../assets/styles';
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

function SingUp() {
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
                  <PBold color="#353D49">Nome Completo:</PBold>
                  <Input width="100%" type="text" name="name" />
                </Label>
              </Div>
              <Grid gridTemplateColumns="255px 255px">
                <Label>
                  <PBold color="#353D49">RG/SSP:</PBold>
                  <Input width="90%" type="text" name="RG/SSP" />
                </Label>
                <Label>
                  <PBold color="#353D49">CNPJ/CPF:</PBold>
                  <Input width="90%" type="text" name="CNPJ/CPF" />
                </Label>
              </Grid>
              <Grid gridTemplateColumns="255px 255px">
                <Label>
                  <PBold color="#353D49">Data de Nascimento:</PBold>
                  <Input width="90%" type="text" name="Data de Nascimento" />
                </Label>
                <Label>
                  <PBold color="#353D49">Celular:</PBold>
                  <Input width="90%" type="text" name="Celular" />
                </Label>
              </Grid>
              <Div>
                <Label>
                  <PBold color="#353D49">E-mail</PBold>
                  <Input width="100%" type="text" name="E-mail" />
                </Label>
              </Div>
            </form>
          </Div>
          <Div>
            <Link
              style={{
                top: '10%',
                color: '#71cd8c',
                textDecoration: 'none',
              }}
              to="/singUp2"
            >
              <Button
                backgroundColor="green-primary-200"
                type="submit"
                width="150px"
                marginLeft="35%"
              >
                PRÓXIMO
              </Button>
            </Link>
          </Div>
        </Div>
      </Flex>
    </Div>
  );
}

export default SingUp;
