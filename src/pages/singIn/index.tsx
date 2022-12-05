import { SmallBold, H6Bold, InputLogin } from '../../assets/styles';
import './index.css';
import backgroudLogin from '../../images/backgroundLogin.png';
import Ellipse from '../../images/ellipse/Ellipse.png';
// import linha1 from '../../images/lines/linha-1.png';
// import linha2 from '../../images/lines/linha-2.png';
// import linha3 from '../../images/lines/linha-3.png';
import GreenButton from '../../components/Buttons/greenButton';
import ImacLogo from '../../components/IMAC/imacLogo';
import { Link } from 'react-router-dom';
import Div from '../../components/styled/Containers/Div';
import Small from '../../components/styled/Texts/Small';
import H3 from '../../components/styled/Texts/H3';
import H6 from '../../components/styled/Texts/H6';
import React, { useState } from 'react';
import x from '../../images/Icons/x.png';
import Modal from '../../components/styled/Containers/Modal';
import Button from '../../components/styled/Buttons/Button';
import Input from '../../components/styled/Inputs/InputText/Input';
import ConfirmEmail from '../../images/Icons/confirmaEmail.png';

function SingIn() {
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);

  const openModal = () => {
    setShowModal((prev) => !prev);
  };

  const openModal2 = () => {
    setShowModal2((prev) => !prev);
    setShowModal((prev) => !prev);
  };

  const openModal3 = () => {
    setShowModal2((prev) => !prev);
  };

  return (
    <>
      <div className="AppImac">
        <header
          style={{ backgroundImage: `url(${backgroudLogin})` }}
          className="App-header"
        >
          {showModal ? (
            <Modal>
              <Div padding="10px" position="absolute" right="3%" top="3%">
                <Link
                  style={{
                    top: '10%',
                    color: '#71cd8c',
                    textDecoration: 'none',
                  }}
                  to="/login"
                  onClick={openModal}
                >
                  <img src={x} height="10px" alt="ok" />
                </Link>
              </Div>
              <Div>
                <H3 color="#232932" fontWeight="900">
                  Seja Bem-vindo!
                </H3>
              </Div>
              <Div width="80%">
                <Small fontSize="10px" color="#232932" fontWeight="900">
                  Preencha seu CPF abaixo para que possamos
                </Small>
                <Div marginTop="-5%">
                  <Small fontSize="10px" color="black" fontWeight="900">
                    localizar o seu cadastro
                  </Small>
                </Div>
              </Div>
              <Div marginTop="10px" marginBottom="10px">
                <H6 fontWeight="900" color="#353D49">
                  CPF
                </H6>
                <Input width="100%" type="text" name="E-mail" />
              </Div>
              <Button
                width="150px"
                backgroundColor="green-primary-700"
                type="submit"
                onClick={openModal2}
              >
                Enviar
              </Button>
            </Modal>
          ) : null}
          {showModal2 ? (
            <Modal>
              <Div padding="10px" position="absolute" right="3%" top="3%">
                <Link
                  style={{
                    color: '#71cd8c',
                    textDecoration: 'none',
                  }}
                  to="/login"
                  onClick={openModal3}
                >
                  <img src={x} height="10px" alt="ok" />
                </Link>
              </Div>
              <Div>
                <img height="240px" src={ConfirmEmail} alt="confirmEmail" />
              </Div>
            </Modal>
          ) : null}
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
                <InputLogin type="text" name="cpf" />
                <H6Bold>SENHA</H6Bold>
                <InputLogin type="text" name="senha" />
              </div>
              <div className="cpfSelection">
                <input className="checkbox" type="checkbox" />
                <Small>Lembrar CPF</Small>
              </div>
              <a onClick={openModal}>
                <SmallBold color="#D6DF24" className="forgotPassword">
                  Esqueci minha senha
                </SmallBold>
              </a>
            </div>
            <div className="buttonEntrar">
              <GreenButton name="ENTRAR" />
            </div>
            <div>
              <Link
                style={{
                  top: '10%',
                  color: '#71cd8c',
                  textDecoration: 'none',
                }}
                to="/singUp"
              >
                <SmallBold color="#D6DF24">Cadastre-se</SmallBold>
              </Link>
            </div>
          </div>
          <div className="aviso">
            <SmallBold>
              O Instituto de Meio Ambiente do Acre – IMAC, Autarquia Estadual,
              foi criada através da lei nº 851,de 23 de outubro de 1986 e tem
              como princípio básico ser o executor da política ambiental do
              Estado, dentro dos preceitos estabelecidos pela Lei nº 1117/94.
            </SmallBold>
          </div>
        </header>
      </div>
    </>
  );
}

export default SingIn;
