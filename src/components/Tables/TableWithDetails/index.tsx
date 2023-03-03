/* eslint-disable @typescript-eslint/no-unused-vars */
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Label from 'components/styled/Containers/Labels';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
// import Img from 'components/styled/Images/Img';
import React, { useEffect, useState } from 'react';
import Div from '../../styled/Containers/Div';

interface Props {
  tableHeaders: string[];
  tableBody: object[][];
  areColumnsEquallySized: boolean;
  areHeadersEquallySized: boolean;
  columnsSizesInPercentage?: number[];
  headersSizesInPercentage?: number[];
  // children: JSX.Element;
}

const TableWithDetails = ({
  tableHeaders,
  tableBody,
  areColumnsEquallySized,
  areHeadersEquallySized,
  columnsSizesInPercentage,
  headersSizesInPercentage,
}: // children,
Props) => {
  const [columnsSizes, setColumnsSizes] = useState('');
  const [headerSizes, setHeaderSizes] = useState('');

  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    if (!columnsSizesInPercentage) return;
    let sizeFormatted = '';
    columnsSizesInPercentage.forEach((size, index) => {
      sizeFormatted = `${sizeFormatted} ${
        index === columnsSizesInPercentage.length - 1 ? '1fr' : size + '%'
      }`;
    });
    setColumnsSizes(sizeFormatted);
  }, [columnsSizesInPercentage]);

  useEffect(() => {
    if (!headersSizesInPercentage) return;
    let sizeFormatted = '';
    headersSizesInPercentage.forEach((size, index) => {
      sizeFormatted = `${sizeFormatted} ${
        index === headersSizesInPercentage.length - 1 ? '1fr' : size + '%'
      }`;
    });
    setHeaderSizes(sizeFormatted);
  }, [headersSizesInPercentage]);

  return (
    <>
      <Grid gridTemplateRows="1fr" gridTemplateColumns="1fr">
        <Grid
          gridTemplateRows="1fr"
          // gridTemplateColumns={`repeat(${tableHeaders.length}, 1fr)`}
          gridTemplateColumns={
            areHeadersEquallySized
              ? `repeat(${tableHeaders.length}, 1fr)`
              : `${headerSizes || '1fr'}`
          }
          gridGap="1rem"
        >
          {tableHeaders.map((header, i) => {
            return (
              <Flex
                minHeight="2.375rem"
                backgroundColor="dark-primary-600"
                color="white"
                alignItems="center"
                justifyContent="center"
                borderRadius="3px"
                key={header + i}
              >
                <span>{header}</span>
              </Flex>
            );
          })}
        </Grid>
        <Grid
          gridTemplateRows="1fr"
          // gridTemplateColumns={`repeat(${tableBody.length}, 1fr)`}
          gridTemplateColumns={
            areColumnsEquallySized
              ? `repeat(${tableBody.length}, 1fr)`
              : `${columnsSizes || '1fr'}`
          }
          gridGap="1rem"
        >
          {tableBody.map((row) => {
            return (
              <>
                <Div key={Math.random()}>
                  {row.map((rowContent, index) => {
                    return (
                      <Grid
                        gridTemplateColumns={
                          areColumnsEquallySized
                            ? `repeat(${Object.keys(rowContent).length}, 1fr)`
                            : `${columnsSizes || '1fr'}`
                        }
                        gridGap="2px"
                        marginY="2px"
                        key={Math.random()}
                      >
                        {Object.values(rowContent).map((value) => {
                          return (
                            <>
                              {
                                <>
                                  <Flex
                                    backgroundColor={
                                      index % 2 ? 'dark-primary-100' : '#ECEDF1'
                                    }
                                    minHeight="2rem"
                                    alignItems="center"
                                    justifyContent="center"
                                  >
                                    {value}
                                  </Flex>

                                  {/* <Img
                                    src="/icons/details_icon.svg"
                                    cursor="pointer"
                                  /> */}
                                </>
                              }
                            </>
                          );
                        })}
                        {/* {children} */}
                      </Grid>
                    );

                    // <Text backgroundColor={index % 2 ? 'gray' : 'white'}>
                    //   {rowContent}
                    // </Text>
                  })}
                </Div>
              </>
            );
          })}
        </Grid>
      </Grid>
    </>
  );
};

export { TableWithDetails };
