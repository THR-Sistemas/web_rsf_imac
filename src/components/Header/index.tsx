import { GoBackButton } from 'components/Buttons/GoBackButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import React from 'react';

interface Props {
  showGoBackButton?: boolean;
  [key: string]: any;
}

const Header = ({ showGoBackButton, children, ...props }: Props) => {
  return (
    <>
      <Flex
        position="relative"
        width="90%"
        my="1.25rem"
        alignItems="center"
        justifyContent="center"
        flexDirection={{
          xxsm: 'column',
          xsm: 'column',
          md: 'row',
        }}
        style={{ rowGap: '1rem' }}
        {...props}
      >
        {showGoBackButton && (
          <GoBackButton
            position={{
              xxsm: 'relative',
              md: 'absolute',
            }}
            left="0"
          >
            Voltar
          </GoBackButton>
        )}
        <Div
          width="100%"
          paddingLeft={
            showGoBackButton
              ? {
                  xxsm: '0',
                  md: '5.75rem',
                }
              : 0
          }
        >
          {children}
        </Div>
      </Flex>
    </>
  );
};

export { Header };
