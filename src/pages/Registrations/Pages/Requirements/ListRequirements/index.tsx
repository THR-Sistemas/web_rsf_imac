import React from 'react';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { Link, useNavigate } from 'react-router-dom';
import GridNone from 'components/styled/Containers/GridNone';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import DefaultButton from 'components/Buttons/DefaultButton';
import { getAllRequirements } from 'services/http/requirement';
import { IPaginate } from 'types/Pagination';
import { IRequirement } from 'types/Requirement';
import { LoadingModal } from 'components/LoadingModal';
import { Title } from 'components/styled/Texts/Title';
import { Header } from 'components/Header';

const ListRequirements = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQuery<
    IPaginate<IRequirement>,
    AxiosError<ResponseErrors>,
    IPaginate<IRequirement>
  >(
    ['getAllRequirements'],
    () => getAllRequirements({ limit: 999, offset: 0 }),
    {
      onError: (error) => parseErrors(error),
      refetchOnMount: 'always',
    },
  );

  return (
    <>
      {isLoading && <LoadingModal />}
      <Div minHeight="90vh" overflowY="hidden">
        <Header>
          <Title>Requerimentos</Title>
        </Header>

        <Flex as="main" flexDirection="column" alignItems="center" mb="2rem">
          <Div as="table" width="80%">
            <Div
              as="thead"
              display={{
                // xxsm: 'none',
                // xsm: 'none',
                md: 'grid',
              }}
              pb="0.5rem"
              borderBottom="1px solid #353D49"
            >
              <GridNone as="tr" gridTemplateColumns="repeat(2, 1fr)">
                <Div as="th" justifySelf="start">
                  Tipologia da licença
                </Div>
                <Div as="th" justifySelf="end" mr="1.5rem">
                  Visualizar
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
              {data?.results?.map((licenseType) => {
                return (
                  <Grid
                    key={licenseType.id}
                    as="tr"
                    gridTemplateColumns={{
                      xxsm: '100%',
                      xsm: '100%',
                      md: 'repeat(3, 1fr)',
                    }}
                    gridTemplateRows={{
                      xxsm: 'repeat(3, fr)',
                      xsm: 'repeat(3, fr)',
                      md: '100%',
                    }}
                    alignItems="center"
                    mb="1rem"
                    px="1.5rem"
                    py="0.3rem"
                    maxHeight="15rem"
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
                        fontSize="0.875rem"
                        textAlign="center"
                        color="dark-primary-300"
                      >
                        {licenseType.name}
                      </Text>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                    ></Div>
                    <Div
                      as="td"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                      onClick={() =>
                        navigate(`/requirements/document/${licenseType.id}`)
                      }
                    >
                      <Img
                        size="16px"
                        src="/icons/search_icon.svg"
                        cursor="pointer"
                      />
                    </Div>
                  </Grid>
                );
              })}
              {data?.results?.map((licenseType) => {
                return (
                  <Grid
                    key={licenseType.id}
                    as="tr"
                    gridTemplateColumns={{
                      xxsm: '100%',
                      xsm: '100%',
                      md: 'repeat(3, 1fr)',
                    }}
                    gridTemplateRows={{
                      xxsm: 'repeat(3, fr)',
                      xsm: 'repeat(3, fr)',
                      md: '100%',
                    }}
                    alignItems="center"
                    mb="1rem"
                    px="1.5rem"
                    py="0.3rem"
                    maxHeight="15rem"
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
                        fontSize="0.875rem"
                        textAlign="center"
                        color="dark-primary-300"
                      >
                        {licenseType.name}
                      </Text>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                    ></Div>
                    <Div
                      as="td"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                      onClick={() =>
                        navigate(`/requirements/document/${licenseType.id}`)
                      }
                    >
                      <Img
                        size="16px"
                        src="/icons/search_icon.svg"
                        cursor="pointer"
                      />
                    </Div>
                  </Grid>
                );
              })}
            </Div>

            <Flex justifyContent="center" alignItems="center">
              <Flex my="2rem" justifySelf="center">
                <Link to="/">
                  <DefaultButton
                    backgroundColor="dark-primary-200"
                    type="submit"
                    width={{
                      xxsm: '10rem',
                      xsm: '10rem',
                      sm: '10rem',
                      md: '12rem',
                      lg: '15rem',
                    }}
                  >
                    Voltar
                  </DefaultButton>
                </Link>
              </Flex>
            </Flex>
          </Div>
        </Flex>
      </Div>
    </>
  );
};

export { ListRequirements };
