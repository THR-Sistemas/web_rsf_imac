import { Small, P, H6 } from '../../assets/styles';
import './App.css';
import backgroudLogin from './images/backgroundLogin.png';
import Ellipse from './images/ellipse/Ellipse.png';
import linha1 from './images/lines/linha-1.png';
import linha2 from './images/lines/linha-2.png';
import linha3 from './images/lines/linha-3.png';
import GreenButton from '../../components/Buttons/greenButton';

function App() {
  return (
    <div className="AppImac">
      <header
        style={{ backgroundImage: `url(${backgroudLogin})` }}
        className="App-header"
      >
        <img src={Ellipse} className="App-ellipse" alt="Ellipse" />
        <div className="backgroundLines">
          <img src={linha1} className="linha1" alt="linha1" />
          <img src={linha2} className="linha2" alt="linha2" />
          <img src={linha3} className="linha3" alt="linha3" />
        </div>
        <div className="login">
          <div className="forgotPassword">
            <input type="checkbox" />
            <P>Lembrar CPF</P>
            <P color="#D6DF24">Esqueci minha senha</P>
          </div>
          <div className="buttonEntrar">
            <GreenButton name="ENTRAR" />
          </div>
          <div>
            <H6 color="#D6DF24">Cadastre-se</H6>
          </div>
        </div>
        <div className="aviso">
          <Small>
            O Instituto de Meio Ambiente do Acre – IMAC, Autarquia Estadual, foi
            criada através da lei nº 851,de 23 de outubro de 1986 e tem como
            princípio básico ser o executor da política ambiental do Estado,
            dentro dos preceitos estabelecidos pela Lei nº 1117/94.
          </Small>
        </div>
      </header>
    </div>
  );
}

export default App;
