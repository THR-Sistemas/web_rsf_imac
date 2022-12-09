import Text from '../../../components/styled/Texts/Text';
import profileDataBackgroud from '../../../images/Icons/halfProfile.png';
import Button from '../../../components/Buttons/DefaultButton';
import Div from '../../../components/styled/Containers/Div';
import Input from '../../../components/styled/Inputs/InputText/Input';
import Label from '../../../components/styled/Containers/Labels/index';
import H2 from '../../../components/styled/Texts/H2';
import Modal from '../../../components/styled/Containers/Modal';
import Background from '../../../components/styled/Containers/Background';
import Ok from '../../../images/Icons/Ok.png';
import x from '../../../images/Icons/x.png';
import { Link } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function SingUp2() {
  const [showModal, setShowModal] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [creationAuthorized, setCreationAuthorized] = useState(false);

  const validarSenha = () => {
    if (password === confirmPassword && confirmPassword.length >= 8) {
      localStorage.setItem('password', password);
      return true;
    }

    return false;
  };

  useEffect(() => {
    const cnpjCpf = localStorage.getItem('cnpjcpf');
    const nomeCompleto = localStorage.getItem('nomecompleto');
    const rgSsp = localStorage.getItem('rgssp');
    const dataDeNascimento = localStorage.getItem('datadenascimento');
    const celular = localStorage.getItem('telefone');
    const email = localStorage.getItem('email');
    const senha = localStorage.getItem('password');

    const dataCreation = {
      username: cnpjCpf,
      password: senha,
      name: nomeCompleto,
      email: email,
      identity_document: rgSsp,
      ssp: '',
      birthday: dataDeNascimento,
      mobile_number: celular,
      is_superuser: true,
    };

    console.log(dataCreation);
    axios
      .post('https://crm.justutorial.com.br/api/users/', dataCreation)
      .then((response) => {
        console.log(response.data);
      });
  }, [creationAuthorized]);

  const cadastrarSenha = () => {
    if (validarSenha()) {
      setCreationAuthorized(true);
      setShowModal((prev) => !prev);
    }
  };

  return (
    <>
      {showModal ? (
        <Background>
          <Modal>
            <Div position="absolute" right="3%" top="3%">
              <Link
                style={{
                  top: '10%',
                  color: '#71cd8c',
                  textDecoration: 'none',
                }}
                to="/login"
              >
                <img src={x} height="10px" alt="ok" />
              </Link>
            </Div>
            <Div>
              <img src={Ok} height="80px" alt="ok" />
            </Div>
            <Div>
              <H2 color="dark-primary-900">Cadastro realizado com sucesso</H2>
            </Div>
          </Modal>
        </Background>
      ) : null}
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
                    <Text fontSize="15px" as="h1" color="#353D49">
                      Senha:
                    </Text>
                    <Input
                      width="100%"
                      type="text"
                      name="password"
                      onChange={(e) => setPassword(e.target.value)}
                      value={password}
                    />
                  </Label>
                </Div>
                <Div marginTop="30px">
                  <Label>
                    <Text fontSize="15px" as="h1" color="#353D49">
                      Confirme sua senha:
                    </Text>
                    <Input
                      width="100%"
                      type="text"
                      name="validaSenha"
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      value={confirmPassword}
                    />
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
                onClick={() => cadastrarSenha()}
              >
                CONCLUIR
              </Button>
            </Div>
          </Div>
        </Div>
      </Div>
    </>
  );
}

export default SingUp2;
