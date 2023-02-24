import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface Props {
  userPermissions?: any;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const DashboardMenu = ({ userPermissions }: Props) => {
  const menus = [
    {
      label: 'Central de Tarefas',
      icon: '/icons/property_icon.svg',
      navigateTo: '/task-center',
    },
    {
      label: 'Consultar Processo',
      icon: '/icons/property_icon.svg',
      navigateTo: '/processes',
    },
    {
      label: 'Caixa de Entrada',
      icon: '/icons/property_icon.svg',
      navigateTo: '/notifications',
    },
    {
      label: 'Cadastro de Propriedade',
      icon: '/icons/property_icon.svg',
      navigateTo: '/register/property',
    },
    {
      label: 'Cadastros',
      icon: '/icons/property_icon.svg',
      navigateTo: '/registrations',
    },
  ];

  const navigate = useNavigate();

  return (
    <>
      <Grid
        gridTemplateColumns={`repeat(${menus.length}, 1fr)`}
        gridGap="0.625rem"
      >
        {menus.map((menu) => {
          return (
            <Flex
              background="#F1F3F5"
              minHeight="5rem"
              alignItems="center"
              px="1rem"
              justifyContent="space-between"
              borderRadius="6px"
              onClick={() => navigate(menu.navigateTo)}
              cursor="pointer"
            >
              <Text color="dark-primary-800" fontWeight="700" fontSize="1rem">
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
