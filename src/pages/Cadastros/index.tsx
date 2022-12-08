import React from 'react';
import Div from '../../components/styled/Containers/Div';
import DivCenter from '../../components/styled/Containers/CenterDiv';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import setaGo from '../../images/Icons/setaGo.png';
import Grid from '../../components/styled/Containers/Grid';
import './meu.css';
import { Link } from 'react-router-dom';

const Cadastros = () => {
  return (
    <DivCenter width="100%" px="1.25rem">
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
      >
        <Div paddingRight="17.5%">
          <Text
            backgroundColor="white"
            as="h1"
            color="green-primary-700"
            ml={{
              lg: '10rem',
              xl: '15rem',
            }}
            fontSize={{
              xsm: '1.5rem',
              sm: '1.7rem',
              lg: '2rem',
            }}
            textAlign="center"
          >
            Bem-vindo à IMAC
          </Text>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Área (Divisão Atendimento)
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Documentos
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Enquadramento de atividades
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Instituição
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Tipo de requerente
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Tipologia da licença
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Usuários
            </Text>
            <Link to="/UsuariosCadastrados">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Tipo Propriedade
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
        marginBottom="-1%"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Estado civil
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Flex
        width="100%"
        my="1rem"
        justifyContent="center"
        alignContent="center"
        flexDirection={{
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
      >
        <Div
          id="DivLink"
          border="1px solid #DCDCDC"
          background="#ECEDF1"
          height="2.5em"
          borderRadius="8px"
          width="90%"
          paddingTop="0.8%"
          padding="0.8%"
          color="dark-primary-900"
        >
          <Grid gridTemplateColumns="98% 100%">
            <Text
              as="h1"
              fontSize={{
                xsm: '1.5rem',
                sm: '1.7rem',
                lg: '1rem',
              }}
            >
              Logadouro
            </Text>
            <Link to="/Cadastros">
              <img id="setaGoLink" src={setaGo} height="10px" alt="ok" />
            </Link>
          </Grid>
        </Div>
      </Flex>
    </DivCenter>
  );
};

export default Cadastros;
