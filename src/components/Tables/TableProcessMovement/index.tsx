import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Text from 'components/styled/Texts/Text';
import React, { useEffect, useState } from 'react';
import Div from '../../styled/Containers/Div';

interface Props {
  tableHeaders: string[];
  tableBody: object[][];
  areColumnsEquallySized: boolean;
  columnsSizesInPercentage?: number[];
}

const TableProcessMovement = ({
  tableHeaders,
  tableBody,
  areColumnsEquallySized,
  columnsSizesInPercentage,
}: Props) => {
  const [columnsSizes, setColumnsSizes] = useState('');

  useEffect(() => {
    if (!columnsSizesInPercentage) return;
    let sizeFormatted = '';
    columnsSizesInPercentage.forEach((size, index) => {
      sizeFormatted = `${sizeFormatted} ${
        index === columnsSizesInPercentage.length - 1 ? '1fr' : size + '%'
      }`;
    });
    setColumnsSizes(sizeFormatted);
  }, []);

  return (
    <>
      <Grid
        gridTemplateRows="1fr"
        gridTemplateColumns="1fr"
        overflow="auto"
        className="scroll_table"
      >
        <Grid
          gridTemplateRows="1fr"
          gridTemplateColumns={`repeat(${tableHeaders.length}, 1fr)`}
          gridGap="4px"
        >
          {tableHeaders.map((header, i) => {
            return (
              <Flex
                width="100%"
                minHeight="3.5rem"
                backgroundColor={i % 2 ? '#D4D8DE' : 'dark-primary-600'}
                alignItems="center"
                justifyContent="center"
                borderTopLeftRadius={i % 2 ? '0rem' : '1rem'}
                borderTopRightRadius={i % 2 ? '1rem' : '0rem'}
                key={header + i}
                px="2rem"
              >
                <Text
                  color={i % 2 ? 'dark-primary-800' : '#F0F0F0'}
                  fontSize={{
                    xxsm: '0.8rem',
                    xsm: '0.8rem',
                    md: '0.8rem',
                    lg: '0.9rem',
                    xl: '1rem',
                    '2xl': '1.2rem',
                  }}
                  fontWeight="700"
                >
                  {header}
                </Text>
              </Flex>
            );
          })}
        </Grid>
        <Grid
          gridTemplateRows="1fr"
          gridTemplateColumns={`repeat(${tableBody.length}, 1fr)`}
          gridGap="4px"
        >
          {tableBody.map((row) => {
            return (
              <Div key={Math.random()}>
                {row.map((rowContent, index) => {
                  return (
                    <Grid
                      gridTemplateColumns={
                        areColumnsEquallySized
                          ? `repeat(${Object.keys(rowContent).length}, 1fr)`
                          : `${columnsSizes || '1fr'}`
                      }
                      gridGap="4px"
                      marginY="4px"
                      key={Math.random()}
                    >
                      {Object.values(rowContent).map((value) => {
                        return (
                          <>
                            {
                              <Flex
                                width="100%"
                                height={{
                                  xxsm: '4rem',
                                  xsm: '4rem',
                                  md: '4rem',
                                  lg: '2.5rem',
                                  xl: '2.5rem',
                                }}
                                alignItems="center"
                                justifyContent="center"
                                backgroundColor={
                                  index % 2 ? '#D2D5DF' : '#ECEDF1'
                                }
                                style={{ wordBreak: 'break-word' }}
                              >
                                <Text
                                  textAlign="center"
                                  color="dark-primary-700"
                                  fontSize={{
                                    xxsm: '0.7rem',
                                    xsm: '0.7rem',
                                    md: '0.7rem',
                                    lg: '0.8rem',
                                    xl: '1rem',
                                    '2xl': '1rem',
                                  }}
                                  fontWeight="500"
                                >
                                  {value}
                                </Text>
                              </Flex>
                            }
                          </>
                        );
                      })}
                    </Grid>
                  );

                  // <Text backgroundColor={index % 2 ? 'gray' : 'white'}>
                  //   {rowContent}
                  // </Text>
                })}
              </Div>
            );
          })}
        </Grid>
      </Grid>
    </>
  );
};

export { TableProcessMovement };
