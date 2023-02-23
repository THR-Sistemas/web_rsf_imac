import Div from 'components/styled/Containers/CenterDiv';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import React from 'react';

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
      <Div
        background={bgColor === 'green' ? greenLinear : blueLinear}
        minHeight="15.313rem"
        maxHeight="15.313rem"
        borderRadius="15px"
        py="0.875rem"
      >
        <Text color="white" fontSize="0.875rem" my="0.75rem">
          {title}
        </Text>
        {content?.map((line, index) => {
          return (
            <Flex
              key={Math.random() * index}
              justifyContent="space-between"
              width="90%"
              background={index % 2 === 0 ? 'rgba(255, 255, 255, 0.2)' : ''}
              padding="0.875rem"
              color="white"
              fontSize="1.125rem"
            >
              <Text>{line.startContent}</Text>
              <Text>{line.endContent}</Text>
            </Flex>
          );
        })}
      </Div>
    </>
  );
};

export { GradientCard };
