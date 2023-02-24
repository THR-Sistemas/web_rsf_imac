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
      <Grid gridTemplateRows="1fr" gridTemplateColumns="1fr">
        <Grid
          gridTemplateRows="1fr"
          gridTemplateColumns={`repeat(${tableHeaders.length}, 1fr)`}
          gridGap="4px"
        >
          {tableHeaders.map((header, i) => {
            return (
              <Flex
                minHeight="3.5rem"
                // backgroundColor="dark-primary-600"
                backgroundColor={i % 2 ? '#D4D8DE' : 'dark-primary-600'}
                alignItems="center"
                justifyContent="center"
                borderTopLeftRadius={i % 2 ? '0rem' : '1rem'}
                borderTopRightRadius={i % 2 ? '1rem' : '0rem'}
                key={header + i}
              >
                <Text
                  color={i % 2 ? 'dark-primary-800' : 'white'}
                  fontSize="1.2rem"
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
                                backgroundColor={
                                  index % 2 ? 'dark-primary-100' : '#ECEDF1'
                                }
                                minHeight="2rem"
                                alignItems="center"
                                justifyContent="center"
                              >
                                <Text
                                  color="dark-primary-800"
                                  fontSize="1rem"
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
