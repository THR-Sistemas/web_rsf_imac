import React from 'react';
import Img from 'components/styled/Images/Img';
import Div from 'components/styled/Containers/Div';
import DefaultButton from 'components/Buttons/DefaultButton';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import { useNavigate } from 'react-router-dom';
import useViewport from 'hooks/useViewPort';

const Protocol = () => {
  const navigate = useNavigate();

  const { isMobile, isTablet } = useViewport();

  return (
    <>
      <Div
        position="absolute"
        top={{
          md: '50%',
          lg: '60%',
          xl: '70%',
        }}
        left={{
          md: '-20%',
          lg: '-20%',
          xl: '-10%',
        }}
        transform="translateY(-50%)"
        display={{
          xxsm: 'none',
          xsm: 'none',
          md: 'block',
          lg: 'block',
        }}
      >
        <Img src="/images/acre.png"></Img>
      </Div>
      <Flex
        width="100%"
        flexDirection="column"
        justifyContent="center"
        px={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
          lg: '2rem',
          xl: '2rem',
          '2xl': '4rem',
        }}
        position="relative"
      >
        <Flex
          padding="2rem"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          position="relative"
        >
          <Flex
            width="100%"
            alignSelf={{
              xxsm: 'center',
              xsm: 'center',
              md: 'center',
              lg: 'start',
            }}
          >
            <DefaultButton
              mb="1rem"
              height="2.125rem"
              minWidth="5.75rem"
              backgroundColor="#D4D8DE"
              border="none"
              borderRadius="100px"
              onClick={() => navigate('/')}
            >
              <Img
                src="/icons/arrow_left.svg"
                size="0.75rem"
                mr="0.25rem"
              ></Img>
              Voltar
            </DefaultButton>
          </Flex>

          <Flex mb="1.875rem" style={{ placeItems: 'center' }}>
            <Text
              px={{
                xxsm: '1rem',
                xsm: '1rem',
                md: '3.75rem',
              }}
              fontSize={{
                xxsm: '1.5rem',
                xsm: '1.5rem',
                md: '1.8rem',
              }}
              fontWeight="600"
              color="green-primary-700"
            >
              Processo: LO-001/2023
            </Text>
          </Flex>

          <Flex
            width={{
              xxsm: '100%',
              xsm: '100%',
              md: '100%',
              lg: '90%',
            }}
            border="2px solid #AFB7C2"
            borderRadius="6px"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
          >
            <Flex
              width="100%"
              p="1rem"
              justifyContent="space-between"
              alignItems="center"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
              borderBottom="2px solid #AFB7C2"
              borderRadius="4px"
              backgroundColor="dark-primary-50"
            >
              <Flex
                width={{
                  xxsm: '40%',
                  xsm: '40%',
                  md: '100%',
                }}
                justifyContent="center"
                alignItems="center"
              >
                <Text fontSize="1rem" fontWeight="400" color="dark-primary-700">
                  Data da abertura da Solicitação:{' '}
                  <Text as="b" width="100%">
                    28/05/2023
                  </Text>{' '}
                </Text>
              </Flex>

              {isMobile ? (
                <>
                  <Flex
                    p="0"
                    width="100%"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Div as="hr" width="100%" color="#AFB7C2" mt="1rem" />
                  </Flex>
                </>
              ) : null}

              <Flex width="20%" justifyContent="center" alignItems="center">
                <Div
                  as="hr"
                  width={{
                    xxsm: '0%',
                    xsm: '0%',
                    md: '30%',
                    lg: '20%',
                  }}
                  transform="rotate(90deg)"
                  display={{
                    xxsm: 'none',
                    xsm: 'none',
                    md: 'block',
                    lg: 'block',
                  }}
                  color="#AFB7C2"
                />
              </Flex>

              <Flex
                width={{
                  xxsm: '40%',
                  xsm: '40%',
                  md: '100%',
                }}
                justifyContent="center"
                alignItems="center"
                mt={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '0rem',
                }}
              >
                <Text fontSize="1rem" fontWeight="400" color="dark-primary-700">
                  Tipologia da Licença:{' '}
                  <Text as="b" width="100%">
                    Licença de Operação
                  </Text>{' '}
                </Text>
              </Flex>
            </Flex>

            <Flex
              width="100%"
              height="10rem"
              p="1rem"
              justifyContent="center"
              flexDirection="column"
              alignItems="center"
            >
              <Text
                fontSize={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '1.15rem',
                }}
                fontWeight="400"
                color="dark-primary-700"
              >
                Nome do Representante Legal:
              </Text>

              <Text
                as="b"
                mt="0.5rem"
                fontSize={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '1.5rem',
                }}
                color="dark-primary-700"
              >
                Raimundo Otacílio Dourado Neto
              </Text>
            </Flex>

            <Flex
              width="100%"
              minHeight="14rem"
              justifyContent="center"
              // alignItems="center"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'column',
                lg: 'row',
              }}
              borderTop="2px solid #AFB7C2"
              borderRadius="4px"
              style={{ wordWrap: 'break-word' }}
            >
              <Flex
                width={{
                  xxsm: '100%',
                  xsm: '100%',
                  md: '100%',
                  lg: '40%',
                }}
                px={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '1rem',
                  lg: '2rem',
                }}
                py="0.5rem"
                flexDirection="column"
                justifyContent="center"
                alignItems="start"
              >
                <Flex
                  width="100%"
                  my={{
                    xxsm: '1rem',
                    xsm: '1rem',
                    md: '1rem',
                    lg: '0.5rem',
                  }}
                >
                  <Text
                    fontSize="1rem"
                    fontWeight="400"
                    color="dark-primary-700"
                  >
                    Código CAE: {''}
                    <Text as="b">27500</Text>
                  </Text>
                </Flex>
                <Flex
                  width="100%"
                  mb={{
                    xxsm: '1rem',
                    xsm: '1rem',
                    md: '1rem',
                    lg: '0.5rem',
                  }}
                >
                  <Text
                    fontSize="1rem"
                    fontWeight="400"
                    color="dark-primary-700"
                  >
                    Nome da Propriedade: {''}
                    <Text as="b">Posto Fulano Ltda</Text>
                  </Text>
                </Flex>
                <Flex width="100%">
                  <Text
                    fontSize="1rem"
                    fontWeight="400"
                    color="dark-primary-700"
                  >
                    Município da propriedade: {''}
                    <Text as="b">Senador Guiomard</Text>
                  </Text>
                </Flex>
              </Flex>

              {isMobile || isTablet ? (
                <>
                  <Flex
                    mb="1rem"
                    width="100%"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Div as="hr" width="100%" color="#AFB7C2" mt="1rem" />
                  </Flex>
                </>
              ) : null}

              <Flex width="10%" justifyContent="center" alignItems="center">
                <Div
                  as="hr"
                  width="100%"
                  transform="rotate(90deg)"
                  display={{
                    xxsm: 'none',
                    xsm: 'none',
                    md: 'none',
                    lg: 'block',
                  }}
                  color="#AFB7C2"
                />
              </Flex>

              <Flex
                width={{
                  xxsm: '100%',
                  xsm: '100%',
                  md: '100%',
                  lg: '40%',
                }}
                px={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '1rem',
                  lg: '2rem',
                }}
                py="0.5rem"
                flexDirection="column"
                justifyContent="center"
                alignItems="start"
              >
                <Flex width="100%" mb="1rem">
                  <Text
                    fontSize="1rem"
                    fontWeight="400"
                    color="dark-primary-700"
                  >
                    Unidade Organizacional: {''}
                    <Text as="b">DIS - Divisão de Indústria e Serviços</Text>
                  </Text>
                </Flex>

                <Flex
                  width="100%"
                  mb={{
                    xxsm: '1rem',
                    xsm: '1rem',
                    md: '1rem',
                    lg: '0rem',
                  }}
                >
                  <Text
                    fontSize="1rem"
                    fontWeight="400"
                    color="dark-primary-700"
                  >
                    Atividades: {''}
                    <Text as="b">
                      Serviços, Estocagem e Distribuição de Produtos, Postos de
                      venda de gasolina e outros combustíveis
                    </Text>
                  </Text>
                </Flex>
              </Flex>

              {isMobile || isTablet ? (
                <>
                  <Flex
                    width="100%"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Div as="hr" width="100%" color="#AFB7C2" mb="1rem" />
                  </Flex>
                </>
              ) : null}

              {isMobile || isTablet ? (
                <Flex
                  width={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: '100%',
                    lg: '25%',
                  }}
                  minHeight="100%"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Img src="/images/qrcode.svg" width="6rem" />
                </Flex>
              ) : (
                <Flex
                  width={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: '100%',
                    lg: '25%',
                  }}
                  minHeight="100%"
                  justifyContent="center"
                  alignItems="center"
                  borderLeft="2px solid #AFB7C2"
                  borderRadius="4px"
                >
                  <Img
                    src="/images/qrcode.svg"
                    width="9.125rem"
                    height="9.125rem"
                  />
                </Flex>
              )}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </>
  );
};

export { Protocol };
