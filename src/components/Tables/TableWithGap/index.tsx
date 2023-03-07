import React, { useEffect, useState } from 'react';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Div from '../../styled/Containers/Div';
import Text from 'components/styled/Texts/Text';

interface Props {
  tableHeaders: string[];
  tableBody?: object[][];
  areColumnsEquallySized: boolean;
  columnsSizesInPercentage?: number[];
}

const TableWithGap = ({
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
                minHeight="3.25rem"
                backgroundColor={
                  i % 2 ? 'dark-primary-400' : 'dark-primary-600'
                }
                alignItems="center"
                justifyContent="center"
                borderTopLeftRadius={i % 2 ? '0rem' : '1rem'}
                borderTopRightRadius={i % 2 ? '1rem' : '0rem'}
                key={header + i}
                px={{
                  xxsm: '2rem',
                  xsm: '2rem',
                  md: '2rem',
                }}
              >
                <Text
                  color="white"
                  fontSize={{
                    xxsm: '0.8rem',
                    xsm: '0.8rem',
                    md: '0.8rem',
                    lg: '0.9rem',
                    xl: '1rem',
                    '2xl': '1.2rem',
                  }}
                  fontWeight="600"
                >
                  {header}
                </Text>
              </Flex>
            );
          })}
        </Grid>
        <Grid
          gridTemplateRows="1fr"
          gridTemplateColumns={`repeat(${tableBody?.length}, 1fr)`}
          gridGap="4px"
        >
          {tableBody?.map((row, i) => {
            return (
              <Div key={i}>
                {row.map((rowContent, index) => {
                  return (
                    <Grid
                      key={index}
                      width="100%"
                      gridTemplateColumns={
                        areColumnsEquallySized
                          ? `repeat(${Object.keys(rowContent).length}, 1fr)`
                          : `${columnsSizes || '1fr'}`
                      }
                      gridGap="4px"
                      marginY="4px"
                    >
                      {Object.values(rowContent).map((value) => {
                        return (
                          <>
                            {
                              <Flex
                                key={value}
                                width="100%"
                                height={{
                                  xxsm: '6rem',
                                  xsm: '6rem',
                                  md: '6rem',
                                  lg: '3rem',
                                  xl: '3rem',
                                }}
                                alignItems="center"
                                justifyContent="center"
                                backgroundColor={
                                  index % 2 ? 'dark-primary-100' : '#ECEDF1'
                                }
                                style={{ wordBreak: 'break-word' }}
                              >
                                <Text
                                  width="100%"
                                  textAlign="center"
                                  fontSize={{
                                    xxsm: '0.7rem',
                                    xsm: '0.7rem',
                                    md: '0.7rem',
                                    lg: '0.8rem',
                                    xl: '0.9rem',
                                    '2xl': '0.9rem',
                                  }}
                                  fontWeight="400"
                                  color="dark-primary-800"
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
                })}
              </Div>
            );
          })}
        </Grid>
      </Grid>
    </>
  );
};

export { TableWithGap };
