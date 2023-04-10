import React from 'react';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import Grid from 'components/styled/Containers/Grid';
import { AnalyzeTaskProcessForm } from './AnalyzeTaskProcessForm';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getTaskById } from 'services/http/task';
import { ITask } from 'types/Task';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Img from 'components/styled/Images/Img';

const AnalyzeTaskProcess = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery<
    ITask,
    AxiosError<ResponseErrors>,
    ITask
  >(['getTaskById'], () => getTaskById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  return (
    <>
      {isLoading && <LoadingModal />}
      <Flex
        width="100%"
        flexDirection="column"
        justifyContent="center"
        p={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '2.5rem',
        }}
      >
        <Flex
          padding="2rem"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          position="relative"
        >
          <Flex
            flexDirection={{ xxs: 'column', lg: 'row' }}
            width="100%"
            position="relative"
            style={{ rowGap: '1rem' }}
          >
            <DefaultButton
              height="2.125rem"
              minWidth="5.75rem"
              backgroundColor="#D4D8DE"
              border="none"
              borderRadius="100px"
              onClick={() => navigate(-1)}
              cursor="pointer"
              position="relative"
              style={{ alignSelf: 'start' }}
            >
              <Img
                src="/icons/arrow_left.svg"
                size="0.75rem"
                mr="0.25rem"
              ></Img>
              Voltar
            </DefaultButton>
            <Text
              as="h1"
              mb="2rem"
              fontSize="1.6rem"
              color="green-primary-700"
              textAlign="center"
              mx="auto"
            >
              Processo: {data?.process_number} - {data?.process}
            </Text>
          </Flex>
          <Grid
            minHeight="10.25rem"
            backgroundColor="#ECEDF1"
            width="100%"
            mb="1.875rem"
            borderRadius="15px"
            p="1.25rem"
            gridTemplateColumns={{
              xxs: 'repeat(1, 1fr)',
              lg: 'repeat(3, 1fr)',
            }}
            gridColumnGap="3.25rem"
            style={{ wordBreak: 'break-word' }}
          >
            <Flex
              flexDirection="column"
              justifyContent="space-between"
              style={{ rowGap: '0.5rem' }}
              mt={{
                xxsm: '0.5rem',
                xsm: '0.5rem',
                md: '0.5rem',
                lg: '0rem',
              }}
            >
              <Flex style={{ columnGap: '0.25rem' }}>
                <Text fontSize="1rem">
                  {data?.property.car_number ? 'CAR: ' : 'CAE: '}

                  <Text as="b" fontSize="1rem" fontWeight="700">
                    {data?.property.car_number
                      ? data?.property.car_number
                      : data?.property?.cae_number}
                  </Text>
                </Text>
              </Flex>
              <Flex width="100%" style={{ columnGap: '0.25rem' }}>
                <Text fontSize="1rem">
                  Nº Licença:{' '}
                  <Text as="b" fontSize="1rem" fontWeight="700">
                    {data?.status === 'licenca_emitida' ? 'xxx' : 'Em Análise'}
                  </Text>
                </Text>
              </Flex>
              <Flex style={{ columnGap: '0.25rem' }}>
                <Text fontSize="1rem">
                  Processo:{' '}
                  <Text as="b" fontSize="1rem" fontWeight="700">
                    {data?.process}
                  </Text>
                </Text>
              </Flex>
              <Flex style={{ columnGap: '0.25rem' }}>
                <Text fontSize="1rem">
                  Área:{' '}
                  <Text as="b" fontSize="1rem" fontWeight="700">
                    {data?.solicitation?.activity?.organization_unit?.name}
                  </Text>
                </Text>
              </Flex>
            </Flex>

            <Flex
              flexDirection="column"
              justifyContent="space-between"
              style={{ rowGap: '0.5rem' }}
              mt={{
                xxsm: '0.5rem',
                xsm: '0.5rem',
                md: '0.5rem',
                lg: '0rem',
              }}
            >
              <Flex style={{ columnGap: '0.25rem' }}>
                <Text fontSize="1rem">
                  Propriedade:{' '}
                  <Text as="b" fontSize="1rem" fontWeight="700">
                    {data?.property?.name}
                  </Text>
                </Text>
              </Flex>
              <Flex style={{ columnGap: '0.25rem' }}>
                <Text fontSize="1rem">
                  Atividades:{' '}
                  <Text as="b" fontSize="1rem" fontWeight="700">
                    {data?.solicitation?.activity?.name}
                  </Text>
                </Text>
              </Flex>
            </Flex>

            <Flex
              flexDirection="column"
              justifyContent="space-between"
              style={{ rowGap: '0.5rem' }}
              mt={{
                xxsm: '0.5rem',
                xsm: '0.5rem',
                md: '0.5rem',
                lg: '0rem',
              }}
            >
              <Flex style={{ columnGap: '0.25rem' }}>
                <Text fontSize="1rem">
                  Proprietário:{' '}
                  <Text as="b" fontSize="1rem" fontWeight="700">
                    {data?.property?.local_representatives[0]?.name}
                  </Text>
                </Text>
              </Flex>
              <Flex style={{ columnGap: '0.25rem' }}>
                <Text fontSize="1rem">
                  Atendimento:{' '}
                  <Text as="b" fontSize="1rem" fontWeight="700">
                    {data?.organization_unit?.name}
                  </Text>
                </Text>
              </Flex>
            </Flex>
          </Grid>

          {data && (
            <AnalyzeTaskProcessForm propertyId={data.property.id} task={data} />
          )}
        </Flex>
      </Flex>
    </>
  );
};

export { AnalyzeTaskProcess };
