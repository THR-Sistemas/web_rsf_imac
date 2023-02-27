import React from 'react';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';

const ViewTaskProcess = () => {
  return (
    <Flex
      width="100%"
      flexDirection="column"
      justifyContent="center"
      p={{
        xxsm: '0rem',
        xsm: '0rem',
        md: '2.5rem',
      }}
    >
      {' '}
      <Flex
        padding="2rem"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        position="relative"
      >
        {' '}
        <Text mb="0.375rem" textAlign="center">
          {' '}
          Número do Processo{' '}
        </Text>{' '}
        <Flex
          minHeight="4.125rem"
          backgroundColor="#ECEDF1"
          maxWidth={{
            xxsm: '200px',
            xsm: '291px',
            md: '291px',
          }}
          mb="1.875rem"
          borderRadius="15px"
          style={{ placeItems: 'center' }}
        >
          {' '}
          <Text px="3.75rem" fontSize="1.5rem">
            {' '}
            LO-001/2023{' '}
          </Text>{' '}
        </Flex>{' '}
      </Flex>{' '}
    </Flex>
  );
};
export { ViewTaskProcess };
