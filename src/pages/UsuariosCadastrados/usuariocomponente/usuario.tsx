import Flex from '../../../components/styled/Containers/Flex';
import Div from '../../../components/styled/Containers/Div';
import Grid from '../../../components/styled/Containers/Grid';
import Text from '../../../components/styled/Texts/Text';
import UsuarioIcon from '../../../images/Icons/UsuarioIcon.png';
import { Link } from 'react-router-dom';
import EditarIcon from '../../../images/Icons/editarIcon.png';
import Img from 'components/styled/Images/Img';

interface IProps {
  name: string;
  id: string;
}

const Usuario = ({ name, id }: IProps) => {
  return (
    <Flex
      width="90%"
      my="1rem"
      justifyContent="center"
      alignContent="center"
      flexDirection={{
        xxsm: 'column',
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
        width="100%"
        paddingTop="0.8%"
        padding="0.8%"
        color="dark-primary-900"
      >
        <Grid
          gridTemplateColumns={{
            xxsm: '20% 50% 20% 20%',
            xsm: '8% 82% 10% 10%',
            sm: '5% 82% 20% 20%',
            md: '5% 86% 20% 20%',
            lg: '4% 86% 20% 20%',
            xl: '2.8% 86% 20% 20%',
            '2xl': '2.8% 90% 20% 20%',
          }}
        >
          <Img
            id="setaGoLink"
            src={UsuarioIcon}
            height="20px"
            alt="ok"
            mt={{
              xxsm: '0.5rem',
              xsm: '0.5rem',
              sm: '0.5em',
              md: '0.4rem',
              lg: '0rem',
              xl: '0rem',
            }}
          />
          <Text
            as="h1"
            fontSize={{
              xxsm: '0.8rem',
              xsm: '0.8rem',
              sm: '0.9rem',
              lg: '0.8rem',
            }}
            ml={{
              xsm: '0px',
              lg: '0px',
            }}
            mt={{
              xxsm: '0.5rem',
              xsm: '0.6rem',
              sm: '0.5rem',
              md: '0.4rem',
              lg: '0.2rem',
              xl: '0rem',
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
            <Div
              paddingRight="1rem"
              mt={{
                xxsm: '0.5rem',
                xsm: '0rem',
                sm: '0em',
                md: '0rem',
                lg: '0rem',
                xl: '0rem',
              }}
            >
              <Link to={`/DetalhesUsuario/${id}`}>
                <img
                  id="downloadIcon"
                  src="./images/document_download_icon.svg"
                  height="20px"
                  alt="download"
                />
              </Link>
            </Div>

            <Div
              paddingRight="0rem"
              mt={{
                xxsm: '0.5rem',
                xsm: '0rem',
                sm: '0em',
                md: '0rem',
                lg: '0rem',
                xl: '0rem',
              }}
            >
              <Link to={`/EditarUsuario/${id}`}>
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
