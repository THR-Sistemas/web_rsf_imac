import React from 'react';
import useViewport from '../../../../hooks/useViewPort';
import { IPage, IpageCustom } from '../../../../reducers/page';
import Div from '../../../styled/Containers/Div';
import Flex from '../../../styled/Containers/Flex';
import Text from '../../../styled/Texts/Text';

interface Props {
  pages: Array<IpageCustom>;
  currentPage: IPage;
}

export default function Header({ pages, currentPage }: Props) {
  const { isTablet, isMobile, isDesktop } = useViewport();

  if (isTablet || isMobile || isDesktop) {
    return (
      <Flex height="70px" flexDirection="column" justifyContent="center">
        <Flex
          width="100%"
          height="0.75rem"
          flexDirection="row"
          justifyContent="space-between"
          color="dark-primary-300"
        >
          {pages.map((page) => {
            if (page.number === currentPage.number) {
              return (
                <Div width="1.5rem" height="1.5rem" key={page.number}>
                  {page.title}
                </Div>
              );
            }

            return null;
          })}
        </Flex>
      </Flex>
    );
  }

  return (
    <Flex justifyContent="space-between" borderBottom="2px solid #afb7c2">
      {pages.map((page) => (
        <Text
          fontSize="1rem"
          color="dark-primary-300"
          fontWeight="700"
          key={page.number}
          style={{
            paddingBottom: '0.5rem',
            borderBottom: `${
              page.number === currentPage.number ? '4px solid #019544' : '0px'
            }`,
          }}
        >
          {page.title}
        </Text>
      ))}
    </Flex>
  );
}
