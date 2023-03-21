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
        height="8rem"
        mb="0.75rem"
        justifyContent="space-between"
        alignItems="center"
        className="table_row__hover_task"
        cursor="pointer"
        borderLeft="1px solid #909AAA"
        borderTop="1px solid #909AAA"
        borderBottom="1px solid #909AAA"
        backgroundColor="#ECEDF1"
      >
        {Object.entries(row).map(([prop, value]: any) => {
          if (!columns.includes(prop)) return null;

          return (
            <Flex
              as="td"
              key={Math.random() * 1000}
              justifyContent="center"
              alignItems="center"
              width={tableColumnWidthPercentage + '%'}
              height="100%"
              cursor="pointer"
              fontWeight="400"
              p={{
                xxsm: '1rem',
                xsm: '0rem',
                md: '0rem',
                lg: '0rem',
                xl: '1rem',
              }}
              fontSize={{
                xxsm: '1rem',
                xsm: '0.6rem',
                md: '0.7rem',
                lg: '0.8rem',
              }}
              style={{
                wordWrap: 'break-word',
                wordBreak: 'break-all',
              }}
              borderRight="1px solid #909AAA"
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
        fontSize={{
          xxsm: '1rem',
          xsm: '1rem',
          md: '0.7rem',
          lg: '0.8rem',
        }}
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
