import React, { useContext } from 'react';
import Flex from '../styled/Containers/Flex';
import { Outlet } from 'react-router-dom';
import Div from '../styled/Containers/Div';
import BackgroundImage from '../styled/Images/BackgroundImage';
import Img from '../styled/Images/Img';
import Text from '../styled/Texts/Text';
import SideBarMenu from '../SideBarMenu';
import { Link } from 'react-router-dom';
import { AuthContext } from 'contexts/Auth/AuthContext';

const Navbar = () => {
  const { getUser } = useContext(AuthContext);
  return (
    <>
      <Flex
        // position="fixed"
        // zIndex="100"
        as="nav"
        width="100vw"
        height="var(--navbar-height)"
        bg="dark-primary-100"
        alignItems="center"
        pl={{
          xxsm: '0',
          xsm: '0',
        }}
        backgroundImage="url('/images/navbar_icon.svg')"
        backgroundSize="cover"
        backgroundRepeat="no-repeat"
        backgroundPosition="100% 0%"
        position="fixed"
        top="0"
        zIndex="999"
      >
        <Link to="profile">
          {/* <Div
            ml="1.25rem"
            p="0.5rem"
            bg="green-primary-300"
            borderRadius="50%"
            cursor="pointer"
          > */}
          <Img
            src="/images/perfil.svg"
            height="2.2rem"
            width="2.2rem"
            cursor="pointer"
            ml="1.25rem"
          />
          {/* </Div> */}
        </Link>

        <Text
          display={{
            xxsm: 'none',
            xsm: 'none',
            md: 'inline-block',
          }}
          ml="1rem"
          fontSize="1.1rem"
          color="white"
        >
          Olá,
        </Text>
        <Text
          display={{
            xxsm: 'none',
            xsm: 'none',
            md: 'inline-block',
          }}
          ml="0.3rem"
          fontSize="1.1rem"
          color="white"
          fontWeight="600"
        >
          {getUser()?.name}
        </Text>
        <Link to="/profile">
          <Img
            display={{
              xxsm: 'none',
              xsm: 'none',
              md: 'inline-block',
            }}
            src="/images/edit_icon.svg"
            height="1.5rem"
            width="1.5rem"
            ml="1rem"
            cursor="pointer"
          />
        </Link>
      </Flex>

      <BackgroundImage />

      <Div position="relative">
        <SideBarMenu />

        <Div
          paddingTop="var(--navbar-height)"
          paddingLeft="var(--sidebar-width)"
        >
          <Outlet />
        </Div>
      </Div>
    </>
  );
};

export default Navbar;
