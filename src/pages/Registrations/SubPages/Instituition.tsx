import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import React from 'react';

const Instituition = () => {
  return (
    <Div mt="1rem">
      <Text
        as="h1"
        mt={{
          xsm: '1rem',
          sm: '2rem',
          md: '3rem',
          '2xl': '6.5rem',
        }}
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Instituição
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center"></Flex>

      <Div
        display={{
          xsm: 'none',
          md: 'block',
        }}
        position="absolute"
        right="1.3rem"
        bottom="1.3rem"
      >
        <Img src="/images/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default Instituition;
