import React from 'react';
// import { Link, Outlet } from 'react-router-dom'
import Flex from '../styled/Containers/Flex';
import { Outlet } from 'react-router-dom';
import Div from '../styled/Containers/Div';

const Navbar = () => {
  return (
    <>
      <Flex
        as="nav"
        width="100vw"
        height="70px"
        bg="dark-primary-100"
        alignItems="center"
        justifyContent={{
          xsm: 'center',
          sm: 'space-between',
        }}
        pl={{
          xsm: '0',
        }}
      ></Flex>

      <Div position="relative">
        <Outlet />
      </Div>
    </>
  );
};

export default Navbar;
