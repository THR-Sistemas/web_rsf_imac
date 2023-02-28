import React from 'react';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import Grid from 'components/styled/Containers/Grid';
import { ViewTaskProcessForm } from './ViewTaskProcessForm';
// import { useParams } from 'react-router-dom';

const ViewTaskProcess = () => {
  // const { id } = useParams();

  // const { data, isLoading } = useQuery<
  //   IProperties,
  //   AxiosError<ResponseErrors>,
  //   IProperties
  // >(['getProperty'], () => getTaskById(id!), {
  //   onError: (error) => toast.error(parseErrors(error)),
  //   refetchOnMount: 'always',
  // });

  return (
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
        <Text mb="0.375rem" textAlign="center">
          Número do Processo
        </Text>
        <Grid
          minHeight="10.25rem"
          backgroundColor="#ECEDF1"
          width="100%"
          mb="1.875rem"
          borderRadius="15px"
          p="1.25rem"
          gridTemplateColumns="repeat(3, 1fr)"
          gridColumnGap="3.25rem"
        >
          <Flex
            flexDirection="column"
            justifyContent="space-between"
            style={{ rowGap: '0.5rem' }}
          >
            <Flex style={{ columnGap: '0.25rem' }}>
              <Text fontSize="1rem">CAE:</Text>
              <Text fontSize="1rem" fontWeight="700">
                LO-001/2023
              </Text>
            </Flex>
            <Flex style={{ columnGap: '0.25rem' }}>
              <Text fontSize="1rem">Processo:</Text>
              <Text fontSize="1rem" fontWeight="700">
                LO-001/2023
              </Text>
            </Flex>
            <Flex style={{ columnGap: '0.25rem' }}>
              <Text fontSize="1rem">Nº Licença:</Text>
              <Text fontSize="1rem" fontWeight="700">
                LO-001/2023
              </Text>
            </Flex>
            <Flex style={{ columnGap: '0.25rem' }}>
              <Text fontSize="1rem">Área:</Text>
              <Text fontSize="1rem" fontWeight="700">
                LO-001/2023
              </Text>
            </Flex>
          </Flex>
          <Flex
            flexDirection="column"
            justifyContent="space-between"
            style={{ rowGap: '0.5rem' }}
          >
            <Flex style={{ columnGap: '0.25rem' }}>
              <Text fontSize="1rem">Propriedade:</Text>
              <Text fontSize="1rem" fontWeight="700">
                LO-001/2023
              </Text>
            </Flex>
            <Flex style={{ columnGap: '0.25rem' }}>
              <Text fontSize="1rem">Atividades:</Text>
              <Text fontSize="1rem" fontWeight="700">
                LO-001/2023
              </Text>
            </Flex>
          </Flex>
          <Flex
            flexDirection="column"
            justifyContent="space-between"
            style={{ rowGap: '0.5rem' }}
          >
            <Flex style={{ columnGap: '0.25rem' }}>
              <Text fontSize="1rem">Proprietário:</Text>
              <Text fontSize="1rem" fontWeight="700">
                LO-001/2023
              </Text>
            </Flex>
            <Flex style={{ columnGap: '0.25rem' }}>
              <Text fontSize="1rem">Atendimento:</Text>
              <Text fontSize="1rem" fontWeight="700">
                LO-001/2023
              </Text>
            </Flex>
          </Flex>
        </Grid>

        <ViewTaskProcessForm />
      </Flex>
    </Flex>
  );
};

export { ViewTaskProcess };
