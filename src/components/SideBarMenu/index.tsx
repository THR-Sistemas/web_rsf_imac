import React, { useContext } from 'react';
import { NotificationContext } from 'contexts/Notifications/NotificationsContext';
import { AuthContext } from 'contexts/Auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import Div from '../styled/Containers/Div';
import Flex from '../styled/Containers/Flex';
import Grid from '../styled/Containers/Grid';
import Img from '../styled/Images/Img';
import Text from '../styled/Texts/Text';

import './style.css';

const SideBarMenu = () => {
  const navigate = useNavigate();

  const { getUser } = useContext(AuthContext);
  const { notificationsNumber } = useContext(NotificationContext);
  const { logout } = useContext(AuthContext);

  const displaySideBarMenuOnMobile = (event: React.MouseEvent<HTMLElement>) => {
    event.currentTarget.classList.toggle('rotate');

    const sideBar = document.getElementsByTagName('aside')[0];
    sideBar.classList.toggle('sidebar__expanded');
  };

  return (
    <>
      {getUser()?.is_collaborator ? (
        <Grid
          as="aside"
          height={{
            xxsm: 'calc(100vh - var(--navbar-height))',
            xsm: 'calc(100vh - var(--navbar-height))',
            md: 'calc(100vh - var(--navbar-height))',
          }}
          width="var(--sidebar-width)"
          gridTemplateRows={{
            xsm: '50px repeat(7, 70px) auto',
            md: 'repeat(7, 70px) auto',
          }}
          gridGap="0.5rem"
          bg="dark-primary-50"
          className="sidebar"
          position="fixed"
          top="var(--navbar-height)"
          zIndex="998"
        >
          <Div
            height="100%"
            width="100%"
            pl="1rem"
            pt="1rem"
            display={{
              sm: 'flex',
              md: 'none',
            }}
          >
            <Img
              src="/icons/gray_chevron.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
              className="image_holder__transition"
              onClick={displaySideBarMenuOnMobile}
            />
          </Div>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/')}
          >
            <Img
              src="/icons/home_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Home
            </Text>
          </Flex>

          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/notifications')}
          >
            <Img
              src="/icons/gray_bell_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            {notificationsNumber !== 0 && (
              <Flex
                justifyContent="center"
                alignItems="center"
                height="1.2rem"
                width="1.2rem"
                position="absolute"
                zIndex="100"
                left="2.5rem"
                bg="#D0342C"
                borderRadius="50%"
                color="white"
                style={{
                  fontWeight: '400',
                  fontSize: '1rem',
                }}
              >
                {notificationsNumber > 9 ? '9+' : notificationsNumber}
              </Flex>
            )}
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Caixa de Entrada
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/properties', { state: 'me' })}
          >
            <Img
              src="/icons/gray_location_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Minhas Propriedades
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/requests')}
          >
            <Img
              src="/icons/gray_file_list_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Minhas Solicitações
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            // pt="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/personal-licenses')}
          >
            <Img
              src="/icons/gray_certificate_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Minhas Licenças
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/requirements')}
          >
            <Img
              src="/icons/gray_requirements_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Requerimentos
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/dashboard')}
          >
            <Img
              src="/icons/gray_panel_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Painel do Colaborador
            </Text>
          </Flex>

          <Flex
            alignItems={{
              xsm: 'start',
              md: 'end',
            }}
            height="100%"
            width="100%"
            pl="1rem"
            pb="2rem"
            pt="1rem"
          >
            <Flex
              cursor="pointer"
              justifyContent="center"
              onClick={() => logout()}
            >
              <Img
                src="/icons/logout_icon.svg"
                width="2rem"
                height="2rem"
                cursor="pointer"
              />
              <Text
                as="p"
                pt="0.5rem"
                fontWeight="400"
                ml="1rem"
                color="dark-primary-400"
              >
                Sair
              </Text>
            </Flex>
          </Flex>
        </Grid>
      ) : (
        <Grid
          as="aside"
          height={{
            xxsm: 'calc(100vh - var(--navbar-height))',
            xsm: 'calc(100vh - var(--navbar-height))',
            md: 'calc(100vh - var(--navbar-height))',
          }}
          width="var(--sidebar-width)"
          gridTemplateRows={{
            xsm: '50px repeat(6, 70px) auto',
            md: 'repeat(6, 70px) auto',
          }}
          gridGap="0.5rem"
          bg="dark-primary-50"
          className="sidebar"
          position="fixed"
          top="var(--navbar-height)"
          zIndex="998"
        >
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/')}
          >
            <Img
              src="/icons/home_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Home
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/notifications')}
          >
            <Img
              src="/icons/gray_bell_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            {notificationsNumber !== 0 && (
              <Flex
                justifyContent="center"
                alignItems="center"
                height="1.2rem"
                width="1.2rem"
                position="absolute"
                zIndex="100"
                left="2.5rem"
                bg="#D0342C"
                borderRadius="50%"
                color="white"
                style={{
                  fontWeight: '400',
                  fontSize: '1rem',
                }}
              >
                {notificationsNumber > 9 ? '9+' : notificationsNumber}
              </Flex>
            )}
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Caixa de Entrada
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/properties', { state: 'me' })}
          >
            <Img
              src="/icons/gray_location_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Minhas Propriedades
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/requests')}
          >
            <Img
              src="/icons/gray_file_list_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Minhas Solicitações
            </Text>
          </Flex>
          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            // pt="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/personal-licenses')}
          >
            <Img
              src="/icons/gray_certificate_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Minhas Licenças
            </Text>
          </Flex>

          <Flex
            alignItems="center"
            flexWrap="wrap"
            height="100%"
            width="100%"
            pl="1rem"
            cursor="pointer"
            className="sidebar_item__lateral_bar sidebar_item_underline"
            onClick={() => navigate('/requirements')}
          >
            <Img
              src="/icons/gray_requirements_icon.svg"
              width="2rem"
              height="2rem"
              cursor="pointer"
            />
            <Text as="p" fontWeight="400" ml="1rem" color="dark-primary-400">
              Requerimentos
            </Text>
          </Flex>
          <Flex
            alignItems={{
              xsm: 'start',
              md: 'end',
            }}
            height="100%"
            width="100%"
            pl="1rem"
            pb="2rem"
            pt="1rem"
          >
            <Flex
              cursor="pointer"
              justifyContent="center"
              onClick={() => logout()}
            >
              <Img
                src="/icons/logout_icon.svg"
                width="2rem"
                height="2rem"
                cursor="pointer"
              />
              <Text
                as="p"
                pt="0.5rem"
                fontWeight="400"
                ml="1rem"
                color="dark-primary-400"
              >
                Sair
              </Text>
            </Flex>
          </Flex>
        </Grid>
      )}
    </>
  );
};

export default SideBarMenu;
