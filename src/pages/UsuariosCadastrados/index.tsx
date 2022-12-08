import React, { useState } from 'react';
import Div from '../../components/styled/Containers/Div';
import DivCenter from '../../components/styled/Containers/CenterDiv';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import Grid from '../../components/styled/Containers/Grid';
import './meu.css';
import { Link } from 'react-router-dom';
import SearchBar from '../../components/SearchBar';
import UsuarioIcon from '../../images/Icons/UsuarioIcon.png';
import EditarIcon from '../../images/Icons/editarIcon.png';
import Button from '../../components/Buttons/DefaultButton';

const UsuariosCadastrados = () => {
  const [showSearchBarInMobile, setShowSearchBarInMobile] =
    useState<boolean>(false);
  const handleSearchTerm = async (searchTerm: string) => {
    try {
      console.log(searchTerm);
      // const response = await axios.get(`approval-panel?term${searchTerm}`)

      // approvalItems(response.data)
    } catch (error) {
      // Handle response error
    }
  };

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
        <Grid gridTemplateColumns="73% 37.7%">
          <Text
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
            Cadastro de Usuário
          </Text>
          <Flex alignItems="center" mt={{ xsm: '1rem', md: '0rem' }}>
            <SearchBar
              handleSearch={handleSearchTerm}
              activeOnMobile={setShowSearchBarInMobile}
              isActiveOnMobile={showSearchBarInMobile}
            />
          </Flex>
        </Grid>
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
          <Grid gridTemplateColumns="2.8% 90% 4% 10%">
            <img id="setaGoLink" src={UsuarioIcon} height="20px" alt="ok" />
            <Text
              as="h1"
              fontSize={{
                xsm: '1.3rem',
                sm: '1.5rem',
                lg: '0.8rem',
              }}
              marginTop="4px"
            >
              Administrador do usuário
            </Text>
            <Link to="/UsuariosCadastrados">
              <img
                id="downloadIcon"
                src="./images/document_download_icon.svg"
                height="20px"
                alt="download"
              />
            </Link>
            <Link to="/UsuariosCadastrados">
              <img
                id="editarIcon"
                src={EditarIcon}
                height="17px"
                alt="download"
              />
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
          <Grid gridTemplateColumns="2.8% 90% 4% 10%">
            <img id="setaGoLink" src={UsuarioIcon} height="20px" alt="ok" />
            <Text
              as="h1"
              fontSize={{
                xsm: '1.3rem',
                sm: '1.5rem',
                lg: '0.8rem',
              }}
              marginTop="4px"
            >
              Administrador do usuário
            </Text>
            <Link to="/UsuariosCadastrados">
              <img
                id="downloadIcon"
                src="./images/document_download_icon.svg"
                height="20px"
                alt="download"
              />
            </Link>
            <Link to="/UsuariosCadastrados">
              <img
                id="editarIcon"
                src={EditarIcon}
                height="17px"
                alt="download"
              />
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
          <Grid gridTemplateColumns="2.8% 90% 4% 10%">
            <img id="setaGoLink" src={UsuarioIcon} height="20px" alt="ok" />
            <Text
              as="h1"
              fontSize={{
                xsm: '1.3rem',
                sm: '1.5rem',
                lg: '0.8rem',
              }}
              marginTop="4px"
            >
              Administrador do usuário
            </Text>
            <Link to="/UsuariosCadastrados">
              <img
                id="downloadIcon"
                src="./images/document_download_icon.svg"
                height="20px"
                alt="download"
              />
            </Link>
            <Link to="/UsuariosCadastrados">
              <img
                id="editarIcon"
                src={EditarIcon}
                height="17px"
                alt="download"
              />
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
          <Grid gridTemplateColumns="2.8% 90% 4% 10%">
            <img id="setaGoLink" src={UsuarioIcon} height="20px" alt="ok" />
            <Text
              as="h1"
              fontSize={{
                xsm: '1.3rem',
                sm: '1.5rem',
                lg: '0.8rem',
              }}
              marginTop="4px"
            >
              Administrador do usuário
            </Text>
            <Link to="/UsuariosCadastrados">
              <img
                id="downloadIcon"
                src="./images/document_download_icon.svg"
                height="20px"
                alt="download"
              />
            </Link>
            <Link to="/UsuariosCadastrados">
              <img
                id="editarIcon"
                src={EditarIcon}
                height="17px"
                alt="download"
              />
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
          <Grid gridTemplateColumns="2.8% 90% 4% 10%">
            <img id="setaGoLink" src={UsuarioIcon} height="20px" alt="ok" />
            <Text
              as="h1"
              fontSize={{
                xsm: '1.3rem',
                sm: '1.5rem',
                lg: '0.8rem',
              }}
              marginTop="4px"
            >
              Administrador do usuário
            </Text>
            <Link to="/UsuariosCadastrados">
              <img
                id="downloadIcon"
                src="./images/document_download_icon.svg"
                height="20px"
                alt="download"
              />
            </Link>
            <Link to="/UsuariosCadastrados">
              <img
                id="editarIcon"
                src={EditarIcon}
                height="17px"
                alt="download"
              />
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
          <Grid gridTemplateColumns="2.8% 90% 4% 10%">
            <img id="setaGoLink" src={UsuarioIcon} height="20px" alt="ok" />
            <Text
              as="h1"
              fontSize={{
                xsm: '1.3rem',
                sm: '1.5rem',
                lg: '0.8rem',
              }}
              marginTop="4px"
            >
              Administrador do usuário
            </Text>
            <Link to="/UsuariosCadastrados">
              <img
                id="downloadIcon"
                src="./images/document_download_icon.svg"
                height="20px"
                alt="download"
              />
            </Link>
            <Link to="/UsuariosCadastrados">
              <img
                id="editarIcon"
                src={EditarIcon}
                height="17px"
                alt="download"
              />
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
          <Grid gridTemplateColumns="2.8% 90% 4% 10%">
            <img id="setaGoLink" src={UsuarioIcon} height="20px" alt="ok" />
            <Text
              as="h1"
              fontSize={{
                xsm: '1.3rem',
                sm: '1.5rem',
                lg: '0.8rem',
              }}
              marginTop="4px"
            >
              Administrador do usuário
            </Text>
            <Link to="/UsuariosCadastrados">
              <img
                id="downloadIcon"
                src="./images/document_download_icon.svg"
                height="20px"
                alt="download"
              />
            </Link>
            <Link to="/UsuariosCadastrados">
              <img
                id="editarIcon"
                src={EditarIcon}
                height="17px"
                alt="download"
              />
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
          <Grid gridTemplateColumns="2.8% 90% 4% 10%">
            <img id="setaGoLink" src={UsuarioIcon} height="20px" alt="ok" />
            <Text
              as="h1"
              fontSize={{
                xsm: '1.3rem',
                sm: '1.5rem',
                lg: '0.8rem',
              }}
              marginTop="4px"
            >
              Administrador do usuário
            </Text>
            <Link to="/UsuariosCadastrados">
              <img
                id="downloadIcon"
                src="./images/document_download_icon.svg"
                height="20px"
                alt="download"
              />
            </Link>
            <Link to="/UsuariosCadastrados">
              <img
                id="editarIcon"
                src={EditarIcon}
                height="17px"
                alt="download"
              />
            </Link>
          </Grid>
        </Div>
      </Flex>
      <Div marginTop="4%">
        <Button
          backgroundColor="green-primary-300"
          type="submit"
          width="250px"
          name="cadastrarUsuario"
        >
          CADASTRAR
        </Button>
      </Div>
    </DivCenter>
  );
};

export default UsuariosCadastrados;
