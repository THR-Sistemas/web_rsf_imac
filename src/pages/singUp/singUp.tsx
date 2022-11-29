import { H4Bold, Input, PBold } from '../../assets/styles';
import profileDataBackgroud from '../../images/Icons/profileDataBackgroud.png';
import picProfile from '../../images/Icons/picProfileDark.png';
import StandarButtom from '../../components/Buttons/standart/standarButtom';
import './singUp.css';

function SingUp() {
  return (
    <div className="a">
      <div className="profileData">
        <img src={picProfile} alt="picProfile" className="picProfile" />
        <div className="titleProfileData">
          <H4Bold color="#353D49">Preencha os campos</H4Bold>
        </div>
        <div>
          <form>
            <label>
              <PBold color="#353D49">Nome Completo:</PBold>
              <Input type="text" name="name" />
            </label>
            <div>
              <label className="labelA">
                <PBold color="#353D49">RG/SSP:</PBold>
                <Input Width="240px" type="text" name="RG/SSP" />
              </label>
              <label className="labelB">
                <PBold color="#353D49">CNPJ/CPF:</PBold>
                <Input Width="240px" type="text" name="CNPJ/CPF" />
              </label>
            </div>
            <div>
              <label className="labelA">
                <PBold color="#353D49">Data de Nascimento:</PBold>
                <Input Width="240px" type="text" name="Data de Nascimento" />
              </label>
              <label className="labelB">
                <PBold color="#353D49">Celular:</PBold>
                <Input Width="240px" type="text" name="Celular" />
              </label>
            </div>
            <div className="singleLabel">
              <label>
                <PBold color="#353D49">E-mail</PBold>
                <Input type="text" name="E-mail" />
              </label>
            </div>
            {/* <input type="submit" value="Submit" /> */}
          </form>
        </div>
        <div className="newProfileButton">
          <StandarButtom name="PRÓXIMO" />
        </div>
      </div>
      <div className="profileDataBackgroud">
        <img src={profileDataBackgroud} alt="picProfile" />
      </div>
    </div>
  );
}

export default SingUp;
