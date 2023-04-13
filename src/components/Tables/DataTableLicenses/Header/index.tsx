import useViewport from '../../../../hooks/useViewPort';
import React from 'react';
import { Order, TableHeader } from '../types';
import Flex from '../../../styled/Containers/Flex';
import Img from '../../../styled/Images/Img';
import Text from '../../../styled/Texts/Text';
import theme from '../../../../themes/default.theme';

interface Props {
  tableHeader: Array<TableHeader>;
  orderBy: Order;
  setOrderBy: React.Dispatch<React.SetStateAction<Order>>;
}

const Header = ({ tableHeader, orderBy, setOrderBy }: Props) => {
  const { isMobile } = useViewport();
  const tableColumnWidthPercentage = isMobile ? 100 : 100 / tableHeader.length;

  const orderTable = (orderTerm: string | undefined) => {
    if (!orderTerm) return;

    if (orderTerm === orderBy.by) {
      setOrderBy({ by: '', ascendent: !orderBy.ascendent });
    } else {
      setOrderBy({ by: orderTerm, ascendent: true });
    }
  };

  const generateHeaderItem = (header: TableHeader) => {
    if (header.canOrder) {
      return (
        <Flex
          as="th"
          width={tableColumnWidthPercentage + '%'}
          mb="0.5rem"
          key={header.label}
          onClick={() => orderTable(header.propName)}
        >
          {header.canOrder && (
            <Img
              src="/icons/pink_arrow_down.svg"
              className={`${
                header.propName === orderBy.by ? 'rotate-180' : ''
              }`}
            />
          )}
          <Text as="p" ml="0.75rem">
            {header.label}
          </Text>
        </Flex>
      );
    }

    return (
      <Flex
        as="th"
        width={tableColumnWidthPercentage + '%'}
        mb="0.5rem"
        justifyContent={header.align ?? null}
        key={header.label + header.label}
      >
        {header.canOrder && <Img src="/icons/pink_arrow_down.svg" />}
        <Text
          fontSize={{
            xxsm: '1rem',
            xsm: '0.8rem',
            sm: '0.7rem',
            md: '0.8rem',
            lg: '0.9rem',
            xl: '1rem',
          }}
        >
          {header.label}
        </Text>
      </Flex>
    );
  };

  return (
    <Flex
      as="thead"
      width="100%"
      borderBottom={`1px solid ${theme.colors['dark-primary-800']}`}
    >
      <Flex as="tr" width="100%">
        {isMobile
          ? generateHeaderItem(tableHeader[0])
          : tableHeader.map((header: TableHeader) =>
              generateHeaderItem(header),
            )}
      </Flex>
    </Flex>
  );
};

export default Header;
