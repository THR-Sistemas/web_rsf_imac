import { useContext } from 'react';
import Div from '../../components/styled/Containers/Div';
import Flex from '../../components/styled/Containers/Flex';
import Grid from '../../components/styled/Containers/Grid';
import Text from '../../components/styled/Texts/Text';
import Picture from '../../components/Picture/ index';
import UserForm from './Form';
import { IUserPut, putUser } from 'services/http/user';
import { AuthContext } from 'contexts/Auth/AuthContext';
import User from 'types/User';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { getUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const MySwal = withReactContent(Swal);

  const onSubmit = async (cpf: string, userPutData: IUserPut) => {
    const dataFormatted = JSON.stringify(userPutData);

    try {
      await putUser(cpf, userPutData);

      localStorage.setItem('user', dataFormatted);

      MySwal.fire({
        title: <p>Edição realizada com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate('/');
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Grid
        width="100%"
        height="100%"
        gridTemplateColumns={{
          xxsm: '100%',
          xsm: '100%',
          lg: '60% 40%',
          xl: '50% 50%',
        }}
      >
        <Flex
          as="main"
          flexDirection="column"
          pl={{
            xxsm: '1rem',
            xsm: '1rem',
            md: '5rem',
            lg: '3rem',
          }}
          pr={{
            xxsm: '1rem',
            xsm: '1rem',
            md: '5rem',
            lg: '0rem',
          }}
          pt={{
            xxsm: '1.5rem',
            xsm: '1.5rem',
            md: '3rem',
          }}
        >
          <Text
            as="h1"
            textAlign={{
              xxsm: 'center',
              xsm: 'center',
              md: 'start',
            }}
            fontWeight="bolder"
            color="green-primary-700"
          >
            Meu Perfil
          </Text>

          <Flex
            alignItems="center"
            justifyContent={{
              xxsm: 'center',
              xsm: 'center',
              md: 'start',
            }}
            mt="1.5rem"
          >
            {/* <Div
              borderRadius="50%"
              bg="green-primary-700"
              px="0.6rem"
              py="0.5rem"
            > */}
            {/* <Img
              src="/icons/picProfile.svg"
              alt="Ícone representando uma pessoa"
              height="4rem"
              width="4rem"
            /> */}
            {/* </Div> */}
            {/* <Flex alignItems="center" cursor="pointer">
              <Img
                src="/icons/camera_icon.svg"
                alt="Ícone verde de camêra"
                ml="1rem"
                cursor="pointer"
              />
              <Text ml="0.5rem" color="green-primary-700" fontWeight="bolder">
                Alterar Foto
              </Text>
            </Flex> */}
          </Flex>

          <UserForm onSubmit={onSubmit} userData={getUser() as User} />
        </Flex>
        <Div
          display={{
            xxsm: 'none',
            xsm: 'none',
            lg: 'block',
          }}
        >
          <Flex height="100%" alignItems="center" justifyContent="center">
            <Div
              width={{
                lg: '380px',
                xl: '470px',
              }}
              height={{
                lg: '320px',
                xl: '390px',
              }}
            >
              <Picture
                minWidthShow={1024}
                src="/gifs/user_profile.gif"
                alt="GIF de cadeado se fechando"
                height="100%"
                width="100%"
              />
            </Div>
          </Flex>
        </Div>
      </Grid>
    </>
  );
};

export default Profile;
