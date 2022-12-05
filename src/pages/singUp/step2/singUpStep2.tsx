import { PBold } from '../../../assets/styles';
import profileDataBackgroud from '../../../images/Icons/halfProfile.png';
import Button from '../../../components/styled/Buttons/Button';
import Div from '../../../components/styled/Containers/Div';
import Input from '../../../components/styled/Inputs/InputText/Input';
import Label from '../../../components/styled/Containers/Labels/index';
import H2 from '../../../components/styled/Texts/H2';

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
      <Div width="45%" marginTop="15%">
        <Div width="100%">
          <Div>
            <H2 color="green-primary-700">Preencha os campos </H2>
          </Div>
          <Div>
            <form>
              <Div marginTop="30px">
                <Label>
                  <PBold color="#353D49">Senha:</PBold>
                  <Input width="100%" type="text" name="name" />
                </Label>
              </Div>
              <Div marginTop="30px">
                <Label>
                  <PBold color="#353D49">Confirme sua senha:</PBold>
                  <Input width="100%" type="text" name="name" />
                </Label>
              </Div>
            </form>
          </Div>
          <Div>
            <Button
              backgroundColor="green-primary-700"
              type="submit"
              width="150px"
              marginLeft="35%"
              marginTop="30px"
            >
              CONCLUIR
            </Button>
          </Div>
        </Div>
      </Div>
    </Div>
  );
}

export default SingUp;
