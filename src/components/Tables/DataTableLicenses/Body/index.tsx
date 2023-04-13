/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import useViewport from '../../../../hooks/useViewPort';
import Flex from '../../../styled/Containers/Flex';
import Grid from '../../../styled/Containers/Grid';
import Img from '../../../styled/Images/Img';
import Text from '../../../styled/Texts/Text';
import Div from '../../../styled/Containers/Div';

interface Props {
  columns: Array<string>;
  tableData: Array<any>;
}

const Body = ({ columns, tableData }: Props) => {
  const { isMobile } = useViewport();
  const tableColumnWidthPercentage = 100 / columns.length;

  const [selectedRow, setSelectedRow] = useState<any>(null);

  const generateBodyRow = (row: any, index: number) => {
    return (
      <Flex
        as="tr"
        key={Math.random()}
        width="100%"
        height="3rem"
        mb="0.75rem"
        px="0.75rem"
        py="1rem"
        justifyContent="center"
        alignItems="center"
        borderRadius="0.5rem"
        className="table_row__hover"
        cursor="pointer"
      >
        {Object.entries(row).map(([prop, value]: any) => {
          if (!columns.includes(prop)) return null;

          return (
            <Flex
              as="td"
              height="100%"
              key={Math.random() * 1000}
              justifyContent={{
                md: 'center',
                lg: 'space-between',
                xl: 'space-between',
                '2xl': 'space-between',
              }}
              alignItems="center"
              width={tableColumnWidthPercentage + '%'}
              cursor="pointer"
              fontSize={{
                xxsm: '1rem',
                xsm: '0.6rem',
                md: '0.7rem',
                lg: '0.8rem',
                xl: '0.9rem',
                '2xl': '1rem',
              }}
              style={{
                wordWrap: 'break-word',
                fontWeight: '400',
              }}
              px="0.5rem"
            >
              {typeof value === 'function' ? value(row, index) : value}
            </Flex>
          );
        })}
      </Flex>
    );
  };

  const generateBodyRowMobile = (row: any, index: number) => {
    const values = Object.entries(row).filter(([prop]: any) =>
      columns.includes(prop),
    );
    const [column] = values[0];

    return (
      <Grid
        as="tr"
        key={Math.random() * index}
        width="95%"
        mb="0.75rem"
        px="0.75rem"
        py="1rem"
        gridTemplateColumns="repeat(2, minmax(0, 1fr))"
        borderRadius="0.75rem"
        onClick={() => {
          if (selectedRow && selectedRow.id === row.id) {
            setSelectedRow(null);
          } else {
            setSelectedRow(row);
          }
        }}
      >
        <Flex as="td" justifyContent="space-between">
          {row[column]}
        </Flex>
        <Flex as="td" height="1.5rem" width="2rem" justifySelf="end">
          <Img
            cursor="pointer"
            className={`transition-transform duration-200 ${
              selectedRow?.id === row.id ? 'rotate-90' : ''
            }`}
            src="/icons/chevron_right.svg"
            ml={{
              xxsm: '2rem',
            }}
          />
        </Flex>
        {selectedRow?.id === row.id && (
          <Grid as="td" gridColumn="span 2 / span 2" gridGap="0.5rem">
            {values.map(([col, val]) => (
              <Text as="span" key={Math.random()}>
                {typeof val === 'function' ? val(row) : val}
              </Text>
            ))}
          </Grid>
        )}
      </Grid>
    );
  };

  return (
    <Div
      as="tbody"
      width="100%"
      height="calc(100vh - 350px)"
      mt="1.5rem"
      mb="0.5rem"
      display="block"
      overflow="auto"
      className="scroll_table"
    >
      {isMobile
        ? tableData.map((row, index) => generateBodyRowMobile(row, index))
        : tableData.map((row, index) => generateBodyRow(row, index))}
    </Div>
  );
};

export default Body;
