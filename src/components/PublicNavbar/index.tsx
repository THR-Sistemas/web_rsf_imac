import React from 'react';
import { Outlet } from 'react-router-dom';
import Flex from '../styled/Containers/Flex';
import Div from '../styled/Containers/Div';
import BackgroundImage from '../styled/Images/BackgroundImage';

const PublicNavbar = () => {
  return (
    <>
      <Flex
        as="nav"
        width="100vw"
        height="var(--navbar-height)"
        bg="dark-primary-100"
        alignItems="center"
        pl={{
          xxsm: '0',
          xsm: '0',
        }}
        backgroundImage="url('/icons/navbar_icon.svg')"
        backgroundSize="cover"
        backgroundRepeat="no-repeat"
        backgroundPosition="100% 0%"
        position="fixed"
        top="0"
        zIndex="999"
      ></Flex>

      <BackgroundImage />

      <Div position="relative">
        <Outlet />
      </Div>
    </>
  );
};

export { PublicNavbar };
