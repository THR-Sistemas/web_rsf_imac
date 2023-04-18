import React from 'react';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';

interface Props {
  title?: string;
  bgColor: 'green' | 'blue';
  content?: IGradientCardData[];
}

export interface IGradientCardData {
  startContent: string;
  endContent: string;
}

const GradientCard = ({ title, bgColor, content }: Props) => {
  const greenLinear =
    'linear-gradient(0.14deg, #009444 0.13%, #8CBE29 99.89%);';
  const blueLinear = 'linear-gradient(0.14deg, #196DBB 0.13%, #71B5EB 99.89%);';

  return (
    <>
      <Flex
        flexDirection="column"
        alignItems="center"
        justifyContent="start"
        background={bgColor === 'green' ? greenLinear : blueLinear}
        minHeight="15.313rem"
        borderRadius="15px"
        py="0.875rem"
      >
        <Text
          px="0.25rem"
          textAlign="center"
          color="white"
          fontSize={{
            xxsm: '0.75rem',
            xsm: '1rem',
          }}
          fontWeight="600"
          my="0.75rem"
        >
          {title}
        </Text>
        {content?.map((line, index) => {
          return (
            <Flex
              key={Math.random() * index}
              justifyContent="space-between"
              alignItems="center"
              width="90%"
              height="100%"
              background={index % 2 === 0 ? 'rgba(255, 255, 255, 0.2)' : ''}
              padding="0.875rem"
              color="white"
              fontSize={{
                xxsm: '0.8rem',
                xsm: '0.9rem',
                sm: '1rem',
                md: '1.125rem',
              }}
            >
              <Text
                width={{
                  xxsm: bgColor === 'green' ? '78%' : '85%',
                  xsm: bgColor === 'green' ? '78%' : '85%',
                  sm: bgColor === 'green' ? '80%' : '85%',
                  md: bgColor === 'green' ? '80%' : '85%',
                  lg: '80%',
                  xl: bgColor === 'green' ? '78%' : '85%',
                }}
              >
                {line.startContent}
              </Text>
              <Text
                width={{
                  xxsm: bgColor === 'green' ? '17%' : '5%',
                  xsm: bgColor === 'green' ? '17%' : '5%',
                  sm: bgColor === 'green' ? '10%' : '5%',
                  md: bgColor === 'green' ? '10%' : '5%',
                  lg: bgColor === 'green' ? '8%' : '5%',
                  xl: bgColor === 'green' ? '17%' : '5%',
                }}
                fontWeight="700"
              >
                {line.endContent}
              </Text>
            </Flex>
          );
        })}
      </Flex>
    </>
  );
};

export { GradientCard };
