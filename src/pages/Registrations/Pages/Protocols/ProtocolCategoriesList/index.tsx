import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import GridNone from 'components/styled/Containers/GridNone';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { ROUTES } from 'utils/routes';

interface ICategories {
  name: string;
  route: string;
}

const ProtocolCategories = () => {
  const navigate = useNavigate();

  const categoryList: ICategories[] = [
    {
      name: 'Licença',
      route: ROUTES.license('cb80f6f5-c120-4886-852b-801316996dad'),
    },
    {
      name: 'Modelo de Publicação',
      route: ROUTES.publicationTemplate('f34d3731-3ee8-497a-85c0-a806986eccf7'),
    },
    {
      name: 'Termo de Compromisso',
      route: ROUTES.commitmentTerm('036fc887-78e0-44e9-8d9f-67bfa3f6db67'),
    },
    {
      name: 'Termo de Encerramento',
      route: ROUTES.closureTerm('339ea854-866d-4903-a5db-aa0476d72aeb'),
    },
  ];

  return (
    <>
      <Div minHeight="90vh" overflowY="hidden" paddingBottom="5rem">
        <Flex
          marginX="auto"
          alignItems="center"
          justifyContent="center"
          flexDirection={{
            xxs: 'column',
            lg: 'row',
          }}
          style={{ rowGap: '1rem' }}
          my="2rem"
          mb="3rem"
        >
          <Text
            as="h1"
            textAlign="center"
            fontSize={{
              xxsm: '1.5rem',
              xsm: '1.5rem',
              md: '1.75rem',
            }}
            fontWeight="700"
            lineHeight="34px"
            color="green-primary-700"
          >
            Categoria de Minuta
          </Text>
        </Flex>

        <Flex as="main" flexDirection="column" alignItems="center">
          <Div as="table" width="80%">
            <Div
              as="thead"
              display={{
                md: 'grid',
              }}
              pb="0.5rem"
              borderBottom="1px solid #353D49"
            >
              <Flex
                as="tr"
                flexDirection={{
                  xxsm: 'column',
                  xsm: 'column',
                  md: 'row',
                }}
                mb="1rem"
              >
                <Div as="td" mr="0.25rem">
                  <Link
                    to="/registrations/parameterizations"
                    style={{
                      textDecoration: 'none',
                      color: '#909AAA',
                      fontWeight: '700',
                    }}
                  >
                    Parametrizações
                  </Link>
                </Div>
                <Div as="td">
                  <Img
                    src="/icons/chevron_left.svg"
                    style={{
                      transform: 'rotate(180deg)',
                    }}
                  />
                </Div>

                <Div as="td" ml="0.25rem">
                  <Text fontWeight="700">Categoria de Minuta</Text>
                </Div>
              </Flex>

              <GridNone as="tr" gridTemplateColumns="repeat(2, 1fr)">
                <Div as="th" justifySelf="start">
                  Categoria de Minuta
                </Div>
                <Div as="th" justifySelf="end" mr="1.5rem">
                  Acesso
                </Div>
              </GridNone>
            </Div>

            <Div
              as="tbody"
              display="block"
              maxHeight="50vh"
              overflow="auto"
              mt="0.5rem"
              className="scroll_table"
            >
              {categoryList.map((category, i) => {
                return (
                  <Grid
                    key={i}
                    as="tr"
                    gridTemplateColumns={{
                      xxsm: '100%',
                      xsm: '100%',
                      md: 'repeat(2, 1fr)',
                    }}
                    gridTemplateRows={{
                      xxsm: 'repeat(2, 2rem)',
                      xsm: 'repeat(2, 2rem)',
                      md: '100%',
                    }}
                    alignItems="center"
                    mb="1rem"
                    px="1.5rem"
                    py="0.3rem"
                    gridRowGap={{
                      xxsm: '1rem',
                      xsm: '0rem',
                      md: '0rem',
                    }}
                    maxHeight="10rem"
                    bg="dark-primary-50"
                    borderRadius="0.65rem"
                    className="registrations_list__hover"
                  >
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        sm: 'center',
                        md: 'start',
                      }}
                    >
                      <Text
                        fontWeight="700"
                        fontSize={{
                          xxsm: '0.75rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                          md: '1rem',
                          lg: '1.2rem',
                        }}
                      >
                        {category.name}
                      </Text>
                    </Div>

                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                      onClick={() => {
                        navigate(`${category?.route}`);
                      }}
                    >
                      <Img src="/icons/arrow_icon.svg" cursor="pointer" />
                    </Div>
                  </Grid>
                );
              })}
            </Div>
          </Div>
        </Flex>

        <Div
          display={{
            xxsm: 'none',
            xsm: 'none',
            md: 'block',
          }}
          position="absolute"
          right="1.3rem"
          bottom="1.3rem"
        >
          <Img src="/icons/brasil_icon.svg" />
        </Div>
      </Div>
    </>
  );
};

export { ProtocolCategories };
