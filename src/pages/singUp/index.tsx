import { PBold } from '../../assets/styles';
import profileDataBackgroud from '../../images/Icons/halfProfile.png';
import picProfile from '../../images/Icons/picProfileDark.png';
import './index.css';
import Button from '../../components/styled/Buttons/Button';
import Div from '../../components/styled/Containers/Div';
import Flex from '../../components/styled/Containers/Flex';
import Input from '../../components/styled/Inputs/InputText/Input';
import Grid from '../../components/styled/Containers/Grid';
import Label from '../../components/styled/Containers/Labels/index';
import H4 from '../../components/styled/Texts/H4';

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
          <img src={picProfile} alt="picProfile" className="picProfile" />
          <Div className="titleProfileData">
            <H4 font-weight="700" color="#353D49">
              Preencha os campos
            </H4>
          </Div>
          <Div>
            <form>
              <Div>
                <Label>
                  <PBold color="#353D49">Nome Completo:</PBold>
                  <Input width="100%" type="text" name="name" />
                </Label>
              </Div>
              <Grid>
                <Label>
                  <PBold color="#353D49">RG/SSP:</PBold>
                  <Input width="90%" type="text" name="RG/SSP" />
                </Label>
                <Label>
                  <PBold color="#353D49">CNPJ/CPF:</PBold>
                  <Input width="90%" type="text" name="CNPJ/CPF" />
                </Label>
              </Grid>
              <Grid>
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
            <Button
              backgroundColor="dark-primary-400"
              type="submit"
              width="150px"
              marginLeft="35%"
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
