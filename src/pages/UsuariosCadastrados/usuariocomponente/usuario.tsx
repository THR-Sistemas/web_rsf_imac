import Flex from '../../../components/styled/Containers/Flex';
import Div from '../../../components/styled/Containers/Div';
import Grid from '../../../components/styled/Containers/Grid';
import Text from '../../../components/styled/Texts/Text';
import UsuarioIcon from '../../../images/Icons/UsuarioIcon.png';
import { Link } from 'react-router-dom';
import EditarIcon from '../../../images/Icons/editarIcon.png';

const Usuario = (props: any) => {
  const name = props.usuario.name;
  return (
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
            {name}
          </Text>
          <Link to="/DetalhesUsuario">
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
  );
};

export default Usuario;
