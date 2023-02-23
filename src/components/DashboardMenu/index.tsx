import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import React from 'react';

interface Props {
  userPermissions?: any;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const DashboardMenu = ({ userPermissions }: Props) => {
  const menus = [
    { label: 'Cadastro de Propriedade', icon: '/icons/property_icon.svg' },
    { label: 'Cadastro de Propriedade', icon: '/icons/property_icon.svg' },
    { label: 'Cadastro de Propriedade', icon: '/icons/property_icon.svg' },
    { label: 'Cadastro de Propriedade', icon: '/icons/property_icon.svg' },
    { label: 'Cadastro de Propriedade', icon: '/icons/property_icon.svg' },
  ];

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
            >
              <Text color="dark-primary-800" fontWeight="700" fontSize="1rem">
                {menu.label}
              </Text>
              <Img src={menu.icon} size="24px"></Img>
            </Flex>
          );
        })}
      </Grid>
    </>
  );
};

export { DashboardMenu };
