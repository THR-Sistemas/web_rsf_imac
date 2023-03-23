import React, { useContext, useEffect, useRef, useState } from 'react';
import useViewport from '../../../../hooks/useViewPort';
import Flex from '../../../styled/Containers/Flex';
import Grid from '../../../styled/Containers/Grid';
import Img from '../../../styled/Images/Img';
import Text from '../../../styled/Texts/Text';
import Div from '../../../styled/Containers/Div';
import { ROUTES } from 'utils/routes';
import { AuthContext } from 'contexts/Auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { SolicitationEnum } from 'utils/enums/solicitations.enum';

interface Props {
  columns: Array<string>;
  tableData: Array<any>;
}

const Body = ({ columns, tableData }: Props) => {
  const navigate = useNavigate();
  const { getUser } = useContext(AuthContext);

  const { isMobile } = useViewport();
  const tableColumnWidthPercentage = 100 / columns.length;

  const modalRef = useRef<HTMLDivElement>(null);

  const [showActions, setShowActions] = useState<{
    show: boolean;
    showId: string;
  }>({
    show: false,
    showId: '',
  });

  const [selectedRow, setSelectedRow] = useState<any>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const targetElement = event.target as Element;
      const divElement = modalRef.current as HTMLDivElement;

      if (
        divElement &&
        !divElement.contains(event.target as Node) &&
        targetElement.tagName !== 'svg' &&
        targetElement.tagName !== 'path'
      ) {
        setTimeout(() => {
          setShowActions({ show: false, showId: '' });
        }, 100);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [modalRef]);

  const generateBodyRow = (row: any, index: number, idRow: string) => {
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
            <>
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
            </>
          );
        })}
        <Flex
          width="11.11111111111111%"
          height="100%"
          position="relative"
          alignItems="center"
          justifyContent="center"
        >
          <Flex
            alignItems="center"
            justifyContent="center"
            flexDirection="column"
          >
            <Img
              src="/icons/arrow_down.svg"
              cursor="pointer"
              onClick={() => {
                setTimeout(() => {
                  setShowActions({ show: true, showId: idRow });

                  if (selectedRow && selectedRow.id === row.id) {
                    setSelectedRow(null);
                  } else {
                    setSelectedRow(row);
                  }
                }, 100);
              }}
            />
          </Flex>

          {showActions.show && showActions.showId === idRow ? (
            <Flex justifyContent="center" alignItems="center" ref={modalRef}>
              <Flex
                alignItems="center"
                justifyContent="center"
                flexDirection="row"
                style={{
                  columnGap: '0.5rem',
                }}
                position="absolute"
                top="5rem"
                right={{
                  sm: '1rem',
                  md: '2rem',
                  lg: '3rem',
                  xl: '3rem',
                }}
                py="1rem"
                px="0.5rem"
                backgroundColor="#EFF0F3"
                borderRadius="4px"
                className="shadow"
              >
                <Flex
                  width="100%"
                  minWidth={{
                    sm: '6rem',
                    md: '7rem',
                    lg: '8rem',
                    xl: '8rem',
                  }}
                  minHeight="2rem"
                  alignItems="center"
                  justifyContent="center"
                  backgroundColor="blue-secondary-300"
                  color="white"
                  onClick={() => navigate(ROUTES.viewTaskProcess(idRow))}
                  cursor="pointer"
                  borderRadius="4px"
                  p="0.5rem"
                >
                  <img
                    src="/icons/eye_icon_white.svg"
                    height="28rem"
                    alt="View process"
                  />
                  <Text
                    fontSize={{
                      xxsm: '1rem',
                      xsm: '1rem',
                      sm: '0.8rem',
                      md: '0.8rem',
                      lg: '0.8rem',
                      xl: '0.8rem',
                    }}
                    fontWeight="600"
                    display="block"
                    ml="0.5rem"
                  >
                    Visualizar
                  </Text>
                </Flex>

                <Flex
                  width="100%"
                  minWidth={{
                    sm: '6rem',
                    md: '7rem',
                    lg: '8rem',
                    xl: '8rem',
                  }}
                  minHeight="2rem"
                  alignItems="center"
                  justifyContent="center"
                  backgroundColor="blue-secondary-800"
                  color="white"
                  cursor="pointer"
                  onClick={() => navigate(ROUTES.dispatch(idRow))}
                  borderRadius="4px"
                  p="0.5rem"
                >
                  <img
                    src="/icons/dispatch_icon.svg"
                    height="28rem"
                    alt="Dispatch process"
                  />
                  <Text
                    fontSize={{
                      xxsm: '1rem',
                      xsm: '1rem',
                      sm: '0.8rem',
                      md: '0.8rem',
                      lg: '0.8rem',
                      xl: '0.8rem',
                    }}
                    fontWeight="600"
                    display="block"
                    ml="0.5rem"
                  >
                    Despachar
                  </Text>
                </Flex>

                {getUser().function.name === 'Técnico Ambiental' && (
                  <>
                    <Flex
                      width="100%"
                      minWidth={{
                        sm: '6rem',
                        md: '7rem',
                        lg: '8rem',
                        xl: '8rem',
                      }}
                      minHeight="2rem"
                      alignItems="center"
                      justifyContent="center"
                      backgroundColor="dark-primary-300"
                      color="white"
                      cursor={
                        selectedRow?.status !==
                          SolicitationEnum.aguardando_analise_tecnica &&
                        selectedRow?.status !== SolicitationEnum.licenca_emitida
                          ? 'pointer'
                          : 'not-allowed'
                      }
                      onClick={() => {
                        if (
                          selectedRow?.status !==
                            SolicitationEnum.aguardando_analise_tecnica &&
                          selectedRow?.status !==
                            SolicitationEnum.licenca_emitida
                        ) {
                          navigate(ROUTES.returnProcess(idRow));
                        }
                      }}
                      borderRadius="4px"
                      p="0.5rem"
                    >
                      <img
                        src="/icons/arrow_left_white.svg"
                        height="28rem"
                        width="20rem"
                        alt="Return process"
                      />
                      <Text
                        fontSize={{
                          xxsm: '1rem',
                          xsm: '1rem',
                          sm: '0.8rem',
                          md: '0.8rem',
                          lg: '0.8rem',
                          xl: '0.8rem',
                        }}
                        fontWeight="600"
                        display="block"
                        ml="0.5rem"
                      >
                        Devolver
                      </Text>
                    </Flex>

                    <Flex
                      width="100%"
                      minWidth={{
                        sm: '6rem',
                        md: '7rem',
                        lg: '8rem',
                        xl: '8rem',
                      }}
                      minHeight="2rem"
                      alignItems="center"
                      justifyContent="center"
                      backgroundColor="green-complementary-700"
                      color="white"
                      onClick={() => navigate(ROUTES.analyzeTaskProcess(idRow))}
                      cursor="pointer"
                      borderRadius="4px"
                      p="0.5rem"
                    >
                      <img
                        src="/icons/search_icon_white.svg"
                        height="28rem"
                        width="20rem"
                        alt="Analyze process"
                      />
                      <Text
                        fontSize={{
                          xxsm: '1rem',
                          xsm: '1rem',
                          sm: '0.8rem',
                          md: '0.8rem',
                          lg: '0.8rem',
                          xl: '0.8rem',
                        }}
                        fontWeight="600"
                        display="block"
                        ml="0.5rem"
                      >
                        Analisar
                      </Text>
                    </Flex>
                  </>
                )}
              </Flex>
            </Flex>
          ) : null}
        </Flex>
      </Flex>
    );
  };

  const generateBodyRowMobile = (row: any, index: number, idRow: string) => {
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
          <>
            <Grid as="td" gridColumn="span 2 / span 2" gridGap="0.5rem">
              {values.map(([col, val]) => (
                <Text as="span" key={Math.random() + col}>
                  {typeof val === 'function' ? val(row) : val}
                </Text>
              ))}
            </Grid>

            <Flex
              width="100%"
              height="100%"
              alignItems="center"
              justifyContent="center"
              flexDirection="column"
              style={{
                rowGap: '1rem',
              }}
              mt="0.5rem"
            >
              <Flex
                width="100%"
                minWidth={{
                  xxsm: '6rem',
                  xsm: '6rem',
                  sm: '6rem',
                  md: '7rem',
                  lg: '8rem',
                  xl: '8rem',
                }}
                alignItems="center"
                justifyContent="center"
                backgroundColor="blue-secondary-300"
                color="white"
                onClick={() => navigate(ROUTES.viewTaskProcess(idRow))}
                cursor="pointer"
                borderRadius="4px"
                p="0.15rem"
              >
                <img
                  src="/icons/eye_icon_white.svg"
                  height="28rem"
                  alt="View process"
                />
                <Text
                  fontSize="0.7rem"
                  fontWeight="600"
                  display="block"
                  ml="0.5rem"
                >
                  Visualizar
                </Text>
              </Flex>

              <Flex
                width="100%"
                minWidth={{
                  xxsm: '6rem',
                  xsm: '6rem',
                  sm: '6rem',
                  md: '7rem',
                  lg: '8rem',
                  xl: '8rem',
                }}
                alignItems="center"
                justifyContent="center"
                backgroundColor="blue-secondary-800"
                color="white"
                onClick={() => navigate(ROUTES.dispatch(idRow))}
                cursor="pointer"
                borderRadius="4px"
                p="0.15rem"
              >
                <img
                  src="/icons/dispatch_icon.svg"
                  height="28rem"
                  alt="Dispatch process"
                />
                <Text
                  fontSize="0.7rem"
                  fontWeight="600"
                  display="block"
                  ml="0.5rem"
                >
                  Despachar
                </Text>
              </Flex>

              {getUser().function.name === 'Técnico Ambiental' && (
                <>
                  <Flex
                    width="100%"
                    minWidth={{
                      xxsm: '6rem',
                      xsm: '6rem',
                      sm: '6rem',
                      md: '7rem',
                      lg: '8rem',
                      xl: '8rem',
                    }}
                    alignItems="center"
                    justifyContent="center"
                    backgroundColor="dark-primary-300"
                    color="white"
                    cursor={
                      selectedRow?.status !==
                        SolicitationEnum.aguardando_analise_tecnica &&
                      selectedRow?.status !== SolicitationEnum.licenca_emitida
                        ? 'pointer'
                        : 'not-allowed'
                    }
                    onClick={() => {
                      if (
                        selectedRow?.status !==
                          SolicitationEnum.aguardando_analise_tecnica &&
                        selectedRow?.status !== SolicitationEnum.licenca_emitida
                      ) {
                        navigate(ROUTES.returnProcess(idRow));
                      }
                    }}
                    borderRadius="4px"
                    p="0.15rem"
                  >
                    <img
                      src="/icons/arrow_left_white.svg"
                      height="28rem"
                      width="20rem"
                      alt="Return process"
                    />
                    <Text
                      fontSize="0.7rem"
                      fontWeight="600"
                      display="block"
                      ml="0.5rem"
                    >
                      Devolver
                    </Text>
                  </Flex>

                  <Flex
                    width="100%"
                    minWidth={{
                      xxsm: '6rem',
                      xsm: '6rem',
                      sm: '6rem',
                      md: '7rem',
                      lg: '8rem',
                      xl: '8rem',
                    }}
                    alignItems="center"
                    justifyContent="center"
                    backgroundColor="green-complementary-700"
                    color="white"
                    onClick={() => navigate(ROUTES.analyzeTaskProcess(idRow))}
                    cursor="pointer"
                    borderRadius="4px"
                    p="0.15rem"
                  >
                    <img
                      src="/icons/search_icon_white.svg"
                      height="28rem"
                      width="20rem"
                      alt="Analyze process"
                    />
                    <Text
                      fontSize="0.7rem"
                      fontWeight="600"
                      display="block"
                      ml="0.5rem"
                    >
                      Analisar
                    </Text>
                  </Flex>
                </>
              )}
            </Flex>
          </>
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
        ? tableData.map((row, index) =>
            generateBodyRowMobile(row, index, row.id),
          )
        : tableData.map((row, index) => generateBodyRow(row, index, row.id))}
    </Div>
  );
};

export default Body;
