import { AuthContext } from 'contexts/Auth/AuthContext';
import React, { useContext } from 'react';
import Div from 'components/styled/Containers/Div';
import Text from 'components/styled/Texts/Text';
import { GradientCard, IGradientCardData } from 'components/GradientCard';
import { IProgressCardData, ProgressBarCard } from 'components/ProgressBarCard';
import Flex from 'components/styled/Containers/Flex';
import { DashboardMenu } from 'components/DashboardMenu';

const Dashboard = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { getUser } = useContext(AuthContext);

  const gradientCardContent: IGradientCardData[] = [
    { startContent: 'Teste', endContent: '1000' },
    { startContent: 'Teste', endContent: '1000' },
    { startContent: 'Teste', endContent: '1000' },
    { startContent: 'Teste', endContent: '1000' },
  ];

  const progressCardContent: IProgressCardData[] = [
    { label: 'Teste', quantity: 1000, max: 5000 },
    { label: 'Teste', quantity: 1000, max: 5000 },
  ];

  return (
    <Div px="1rem">
      <Div
        mt={{
          xxsm: '1rem',
          xsm: '1rem',
          sm: '2rem',
          md: '3rem',
          lg: '3rem',
          xl: '3rem',
          '2xl': '3rem',
        }}
        maxWidth="1210px"
        margin="auto"
      >
        <DashboardMenu></DashboardMenu>
      </Div>

      <Text
        as="h1"
        mt={{
          xxsm: '1rem',
          xsm: '1rem',
          sm: '2rem',
          md: '3rem',
          lg: '3rem',
          xl: '3rem',
          '2xl': '3rem',
        }}
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Divisão
      </Text>

      <Flex
        minHeight="35.5rem"
        maxWidth="1210px"
        margin="auto"
        my="3rem"
        position="relative"
        alignItems="center"
        justifyContent="center"
        flexDirection={{ xxsm: 'column', xl: 'row' }}
      >
        <Div width={{ xxsm: '100%', xl: '50%' }}>
          <ProgressBarCard
            content={progressCardContent}
            title="Acumulativo"
          ></ProgressBarCard>
        </Div>

        {/* Gray Background */}
        <Div
          position="absolute"
          zIndex="-1"
          height="115%"
          top="0"
          width="60%"
          backgroundColor="dark-primary-100"
          right="0"
          opacity="50%"
          borderTopLeftRadius="70px"
          borderBottomRightRadius="70px"
        ></Div>

        <Flex
          width={{ xxsm: '100%', xl: '50%' }}
          flexDirection="column"
          alignItems="end"
          paddingRight={{ xxsm: '0', xl: '1.875rem' }}
          mt={{ xxsm: '1rem', xl: '0' }}
        >
          <Div maxWidth={{ xxsm: '100%', xl: '30rem' }} mb="1rem" width="100%">
            <GradientCard
              content={gradientCardContent}
              bgColor="green"
              title="Média de dias em análise de um processo por técnico"
            ></GradientCard>
          </Div>
          <Div maxWidth={{ xxsm: '100%', xl: '30rem' }} width="100%">
            <GradientCard
              content={gradientCardContent}
              bgColor="blue"
              title="Média de dias em análise de um processo por técnico"
            ></GradientCard>
          </Div>
        </Flex>
      </Flex>
    </Div>
  );
};

export { Dashboard };
