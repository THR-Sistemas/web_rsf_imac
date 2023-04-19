import React, { useState } from 'react';
import { IUserOrganizationUnit } from 'types/User';
import { GradientCard, IGradientCardData } from 'components/GradientCard';
import { IProgressCardData, ProgressBarCard } from 'components/ProgressBarCard';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';

interface Props {
  progressCardContent: IProgressCardData[];
  gradientGreenCardContent: IGradientCardData[];
  gradientBlueCardContent: IGradientCardData[];
  onNextPage: (id: number) => void;
  onPreviousPage: (id: number) => void;
  userOrganizationUnits: IUserOrganizationUnit[];
  isLoading: boolean;
  isRefetching: boolean;
}

const DashboardDefault = ({
  progressCardContent,
  gradientGreenCardContent,
  gradientBlueCardContent,
  onNextPage,
  onPreviousPage,
  userOrganizationUnits,
  isLoading,
  isRefetching,
}: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextPage = () => {
    if (currentIndex >= userOrganizationUnits?.length - 1) return;

    setCurrentIndex(currentIndex + 1);
    onNextPage?.(currentIndex + 1);
  };

  const prevPage = () => {
    if (currentIndex <= 0) return;

    setCurrentIndex(currentIndex - 1);
    onPreviousPage?.(currentIndex - 1);
  };

  return (
    <>
      <Text
        as="h1"
        mt={{
          xxsm: '1rem',
          xsm: '1rem',
          sm: '2rem',
        }}
        textAlign="center"
        fontSize={{
          xxsm: '1.25rem',
          xsm: '1.5rem',
          md: '1.75rem',
        }}
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        {userOrganizationUnits?.[currentIndex]?.organization_unit.name}
      </Text>

      <Flex
        minHeight="33.5rem"
        maxWidth="1210px"
        margin="auto"
        my="2rem"
        position="relative"
        alignItems="center"
        justifyContent="center"
        flexDirection={{ xxsm: 'column', xl: 'row' }}
      >
        <Div width={{ xxsm: '100%', xl: '50%' }}>
          <ProgressBarCard
            content={progressCardContent}
            title="Acumulativo"
            isLoading={isLoading}
            isRefetching={isRefetching}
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
          <Div
            minHeight="15.313rem"
            maxHeight="15.313rem"
            height="15.313rem"
            overflow="auto"
            className="scroll_table"
            maxWidth={{ xxsm: '100%', xl: '30rem' }}
            mb="1rem"
            width="100%"
          >
            <GradientCard
              content={gradientGreenCardContent}
              bgColor="green"
              title={
                userOrganizationUnits?.[currentIndex]?.organization_unit
                  .name === 'Presidência'
                  ? 'Processos por departamento'
                  : 'Média de dias em análise de um processo por técnico'
              }
            ></GradientCard>
          </Div>

          <Div
            minHeight="15.313rem"
            maxHeight="15.313rem"
            height="15.313rem"
            overflow="auto"
            className="scroll_table"
            maxWidth={{ xxsm: '100%', xl: '30rem' }}
            width="100%"
          >
            <GradientCard
              content={gradientBlueCardContent}
              bgColor="blue"
              title={
                userOrganizationUnits?.[currentIndex]?.organization_unit
                  .name === 'Presidência'
                  ? 'Licenças emitidas nos últimos 5 anos'
                  : 'Processos por Técnico'
              }
            ></GradientCard>
          </Div>
        </Flex>

        <Flex
          position="absolute"
          bottom="-3rem"
          left="50%"
          transform="translateX(-50%)"
          alignItems="center"
          justifyContent="center"
          style={{ columnGap: '14px' }}
        >
          <Img
            src="/icons/chevron_left.svg"
            width="1.5rem"
            height="20px"
            cursor="pointer"
            onClick={() => prevPage()}
          />
          {userOrganizationUnits?.map((dashboard, index) => {
            return (
              <>
                <Div
                  key={'index' + index}
                  height={index === currentIndex ? '12px' : '10px'}
                  width={index === currentIndex ? '12px' : '10px'}
                  borderRadius="50%"
                  backgroundColor={
                    index === currentIndex
                      ? 'dark-primary-600'
                      : 'dark-primary-100'
                  }
                  style={{ transition: 'all 0.7s ease' }}
                ></Div>
              </>
            );
          })}
          <Img
            src="/icons/chevron_right.svg"
            width="1.5rem"
            height="20px"
            cursor="pointer"
            onClick={() => nextPage()}
          />
        </Flex>
      </Flex>
    </>
  );
};

export { DashboardDefault };
