import { H4Bold, Input, PBold } from '../../assets/styles';
import picProfile from '../../images/Icons/picProfileDark.png';
import './singUp.css';

function SingUp() {
  return (
    <div>
      <div className="profileData">
        <div>
          <img src={picProfile} alt="picProfile" />
        </div>
        <div>
          <H4Bold color="#353D49">Preencha os campos</H4Bold>
        </div>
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
          <label>
            <PBold color="#353D49">E-mail</PBold>
            <Input type="text" name="E-mail" />
          </label>
          {/* <input type="submit" value="Submit" /> */}
        </form>
      </div>
    </div>
  );
}

export default SingUp;
