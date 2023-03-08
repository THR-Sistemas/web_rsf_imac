import React, { useEffect, useState } from 'react';
import { ITask } from 'types/Task';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import Div from '../../styled/Containers/Div';

interface Props {
  tableHeaders: string[];
  tableBody: object[][];
  areColumnsEquallySized: boolean;
  columnsSizesInPercentage?: number[];
  handleSets: (data: ITask, index: number) => void;
  task?: ITask;
  children: JSX.Element | null;
}

const TableWithDetails = ({
  tableHeaders,
  tableBody,
  areColumnsEquallySized,
  columnsSizesInPercentage,
  handleSets,
  task,
  children,
}: Props) => {
  const [columnsSizes, setColumnsSizes] = useState('');

  const [canShow, setCanShow] = useState<boolean[]>([]);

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

  const handleDetail = (index: number) => {
    let tempCanShowInfo = structuredClone(canShow);

    let tempEmptyInfo = [];

    tempEmptyInfo[index] =
      typeof tempCanShowInfo[index] === 'boolean'
        ? !tempCanShowInfo[index]
        : true;

    setCanShow(tempEmptyInfo);

    handleSets(task!, index);
  };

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
                minWidth="100%"
                minHeight="2.5rem"
                alignItems="center"
                justifyContent="center"
                backgroundColor={
                  i % 2 ? 'dark-primary-400' : 'dark-primary-600'
                }
                color="white"
                borderRadius="4px"
                px={{
                  xxsm: '4rem',
                  xsm: '4rem',
                  md: '2rem',
                }}
                key={header + i}
              >
                <Text
                  textAlign="center"
                  width="100%"
                  color="white"
                  fontSize={{
                    xxsm: '0.8rem',
                    xsm: '0.8rem',
                    md: '0.8rem',
                    lg: '0.9rem',
                    xl: '0.9rem',
                    '2xl': '1rem',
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
          width="100%"
          gridTemplateRows="1fr"
          gridTemplateColumns={`repeat(${tableBody?.length}, 1fr)`}
          gridGap="8px"
        >
          {tableBody.map((row) => {
            return (
              <>
                <Div key={Math.random()}>
                  {row.map((rowContent, index) => {
                    return (
                      <>
                        <Grid
                          width="100%"
                          gridTemplateColumns={
                            areColumnsEquallySized
                              ? `repeat(${
                                  Object.keys(rowContent).length + 1
                                }, 1fr)`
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
                                    key={value}
                                    width="100%"
                                    height={{
                                      xxsm: '6rem',
                                      xsm: '6rem',
                                      sm: '5rem',
                                      md: '4rem',
                                      lg: '4rem',
                                      xl: '4rem',
                                      '2xl': '3rem',
                                    }}
                                    backgroundColor={
                                      index % 2 ? 'dark-primary-100' : '#ECEDF1'
                                    }
                                    alignItems="center"
                                    justifyContent="center"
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
                          <Flex
                            backgroundColor={
                              index % 2 ? 'dark-primary-100' : '#ECEDF1'
                            }
                            width="100%"
                            zIndex="1000"
                            justifyContent="center"
                            alignItems="center"
                            cursor="pointer"
                            onClick={() => handleDetail(index)}
                          >
                            {canShow[index] ? (
                              <Img
                                src="/icons/details_icon_open.svg"
                                cursor="pointer"
                              />
                            ) : (
                              <Img
                                src="/icons/details_icon.svg"
                                cursor="pointer"
                              />
                            )}
                          </Flex>
                        </Grid>
                        {canShow[index] ? children : null}
                      </>
                    );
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
