import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { AuthContext } from 'contexts/Auth/AuthContext';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from 'utils/routes';

const DashboardMenu = () => {
  const { getUser } = useContext(AuthContext);

  const attendantMenus = [
    {
      label: 'Central de Tarefas',
      icon: '/icons/task_center_icons.svg',
      navigateTo: ROUTES.taskCenter,
    },
    {
      label: 'Consultar Processo',
      icon: '/icons/consult_process_icon.svg',
      navigateTo: ROUTES.processes,
    },
    {
      label: 'Caixa de Entrada',
      icon: '/icons/notifications_icon.svg',
      navigateTo: ROUTES.notifications,
    },
    {
      label: 'Cadastro de Propriedade',
      icon: '/icons/property_icon.svg',
      navigateTo: ROUTES.properties,
    },
    {
      label: 'Cadastros',
      icon: '/icons/registrations_icon.svg',
      navigateTo: ROUTES.registrationsScreen,
    },
  ];

  const notAttendantMenus = [
    {
      label: 'Central de Tarefas',
      icon: '/icons/task_center_icons.svg',
      navigateTo: ROUTES.taskCenter,
    },
    {
      label: 'Consultar Processo',
      icon: '/icons/consult_process_icon.svg',
      navigateTo: ROUTES.processes,
    },
    {
      label: 'Cadastro de Propriedade',
      icon: '/icons/property_icon.svg',
      navigateTo: ROUTES.properties,
    },
  ];

  const navigate = useNavigate();

  return (
    <>
      <Grid
        gridTemplateColumns={{
          xxsm: '100%',
          xsm: '100%',
          sm: '50% 50%',
          md: '50% 50%',
          lg: `repeat(${
            getUser().is_attendant
              ? attendantMenus.length
              : notAttendantMenus.length
          }, 1fr)`,
        }}
        gridTemplateRows={
          getUser().is_attendant
            ? {
                xxsm: '25% 25% 25% 25%',
                xsm: '25% 25% 25% 25%',
                sm: '33.3% 33.3% 33.3%',
                md: '33.3% 33.3% 33.3%',
                lg: '100%',
              }
            : {
                xxsm: '33.3% 33.3% 33.3%',
                xsm: '33.3% 33.3% 33.3%',
                sm: '50% 50%',
                md: '50% 50%',
                lg: '100%',
              }
        }
        gridGap="0.625rem"
        mb={
          getUser().is_attendant
            ? {
                xxsm: '10rem',
                xsm: '10rem',
                sm: '2rem',
                md: '2rem',
                lg: '0rem',
              }
            : {
                xxsm: '4rem',
                xsm: '4rem',
                sm: '2rem',
                md: '2rem',
                lg: '0rem',
              }
        }
      >
        {getUser().is_attendant
          ? attendantMenus.map((menu) => {
              return (
                <Flex
                  key={menu.label}
                  background="#F1F3F5"
                  minHeight="5rem"
                  alignItems="center"
                  px="1rem"
                  justifyContent="space-between"
                  borderRadius="6px"
                  onClick={() => navigate(menu.navigateTo)}
                  cursor="pointer"
                >
                  <Text
                    color="dark-primary-800"
                    fontWeight="700"
                    fontSize="1rem"
                  >
                    {menu.label}
                  </Text>
                  <Img src={menu.icon} size="24px" cursor="pointer"></Img>
                </Flex>
              );
            })
          : notAttendantMenus.map((menu) => {
              return (
                <Flex
                  key={menu.label}
                  background="#F1F3F5"
                  minHeight="5rem"
                  alignItems="center"
                  px="1rem"
                  justifyContent="space-between"
                  borderRadius="6px"
                  onClick={() => navigate(menu.navigateTo)}
                  cursor="pointer"
                >
                  <Text
                    color="dark-primary-800"
                    fontWeight="700"
                    fontSize="1rem"
                  >
                    {menu.label}
                  </Text>
                  <Img src={menu.icon} size="24px" cursor="pointer"></Img>
                </Flex>
              );
            })}
      </Grid>
    </>
  );
};

export { DashboardMenu };
