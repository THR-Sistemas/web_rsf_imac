import Flex from '../../../components/styled/Containers/Flex';
import Div from '../../../components/styled/Containers/Div';
import Grid from '../../../components/styled/Containers/Grid';
import Text from '../../../components/styled/Texts/Text';
import UsuarioIcon from '../../../images/Icons/UsuarioIcon.png';
import { Link } from 'react-router-dom';
import EditarIcon from '../../../images/Icons/editarIcon.png';

const Usuario = (props: any) => {
  const name = props.usuario.name;
  const rgVisualizar = props.usuario.identity_document;
  const cpfVisualizar = props.usuario.username;
  const celularVisualizar = props.usuario.mobile_number;
  const emailVisualizar = props.usuario.email;
  const dataDeNacimentoVisualizar = props.usuario.birth_date;
  const senhaVisualizar = props.usuario.password;
  const isSuperUserVisualizar = props.usuario.is_superuser;

  const visualizarCadastro = () => {
    localStorage.setItem('nomeVisualizar', name);
    localStorage.setItem('rgVisualizar', rgVisualizar);
    localStorage.setItem('cpfVisualizar', cpfVisualizar);
    localStorage.setItem('celularVisualizar', celularVisualizar);
    localStorage.setItem('emailVisualizar', emailVisualizar);
    localStorage.setItem(
      'dataDeNacimentoVisualizar',
      dataDeNacimentoVisualizar,
    );
    localStorage.setItem('senhaVisualizar', senhaVisualizar);
    localStorage.setItem(
      'isSuperUserVisualizar',
      isSuperUserVisualizar ? 'superuser' : 'user',
    );
  };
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
      marginBottom="-5px"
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
              xsm: '0.8rem',
              sm: '0.9rem',
              lg: '0.8rem',
            }}
            ml={{
              xsm: '18px',
              lg: '0px',
            }}
            mt={{
              xsm: '7px',
              lg: '4px',
            }}
          >
            {name}
          </Text>
          <Flex
            ml={{
              xsm: '-30px',
              lg: '30px',
              sm: '5px',
            }}
            mt={{
              xsm: '10px',
              lg: '0px',
              sm: '5px',
            }}
          >
            <Div paddingRight="1rem">
              <Link to="/DetalhesUsuario" onClick={visualizarCadastro}>
                <img
                  id="downloadIcon"
                  src="./images/document_download_icon.svg"
                  height="20px"
                  alt="download"
                />
              </Link>
            </Div>

            <Div paddingRight="0rem">
              <Link to="/EditarUsuario" onClick={visualizarCadastro}>
                <img
                  id="editarIcon"
                  src={EditarIcon}
                  height="17px"
                  alt="download"
                />
              </Link>
            </Div>
          </Flex>
        </Grid>
      </Div>
    </Flex>
  );
};

export default Usuario;
