import { SmallBold, H6Bold, Small, InputLogin } from '../../assets/styles';
import './SingIn.css';
import backgroudLogin from '../../images/backgroundLogin.png';
import Ellipse from '../../images/ellipse/Ellipse.png';
// import linha1 from '../../images/lines/linha-1.png';
// import linha2 from '../../images/lines/linha-2.png';
// import linha3 from '../../images/lines/linha-3.png';
import GreenButton from '../../components/Buttons/greenButton';
import ImacLogo from '../../components/IMAC/imacLogo';
import { Link } from 'react-router-dom';

function SingIn() {
  return (
    <div className="AppImac">
      <header
        style={{ backgroundImage: `url(${backgroudLogin})` }}
        className="App-header"
      >
        <img src={Ellipse} className="App-ellipse" alt="Ellipse" />
        {/* <div className="backgroundLines">
          <img src={linha1} className="linha1" alt="linha1" />
          <img src={linha2} className="linha2" alt="linha2" />
          <img src={linha3} className="linha3" alt="linha3" />
        </div> */}
        <div className="login">
          <div>
            <div id="imacLogo">
              <ImacLogo footerLogo="true" />
            </div>
            <div className="loginData">
              <H6Bold>CPF</H6Bold>
              <InputLogin type="text" name="inputText" />
              <H6Bold>SENHA</H6Bold>
              <InputLogin type="text" name="inputText" />
            </div>
            <div className="cpfSelection">
              <input className="checkbox" type="checkbox" />
              <Small>Lembrar CPF</Small>
            </div>
            <SmallBold color="#D6DF24" className="forgotPassword">
              Esqueci minha senha
            </SmallBold>
          </div>
          <div className="buttonEntrar">
            <GreenButton name="ENTRAR" />
          </div>
          <div>
            <Link to="/singUp">
              <SmallBold color="#D6DF24">Cadastre-se</SmallBold>
            </Link>
          </div>
        </div>
        <div className="aviso">
          <SmallBold>
            O Instituto de Meio Ambiente do Acre – IMAC, Autarquia Estadual, foi
            criada através da lei nº 851,de 23 de outubro de 1986 e tem como
            princípio básico ser o executor da política ambiental do Estado,
            dentro dos preceitos estabelecidos pela Lei nº 1117/94.
          </SmallBold>
        </div>
      </header>
    </div>
  );
}

export default SingIn;
