import Div from 'components/styled/Containers/CenterDiv';
import Flex from 'components/styled/Containers/Flex';
import { Progress } from 'components/styled/Progress/Progress';
import Text from 'components/styled/Texts/Text';
import React from 'react';

interface Props {
  title?: string;
  content?: IProgressCardData[];
}

export interface IProgressCardData {
  label: string;
  quantity: number;
  max: number;
}

const ProgressBarCard = ({ title, content }: Props) => {
  const greenLinear =
    'linear-gradient(0.14deg, #009444 0.13%, #8CBE29 99.89%);';
  const blueLinear = 'linear-gradient(0.14deg, #196DBB 0.13%, #71B5EB 99.89%);';

  return (
    <>
      <Div
        minHeight="31.625rem"
        maxHeight="31.625rem"
        borderRadius="15px"
        py="0.875rem"
        background="rgba(255, 255, 255, 0.7);"
        style={{ boxShadow: '0px 8px 10px rgba(53, 61, 73, 0.15)' }}
      >
        <Text
          color="dark-primary-700"
          fontSize="2.25rem"
          fontWeight="700"
          mb="1rem"
          mt="3.5rem"
          width="90%"
        >
          {title}
        </Text>
        {content?.map((line, index) => {
          return (
            <Flex
              flexDirection="column"
              width="90%"
              key={Math.random() * index}
              mb="4.5rem"
            >
              <Flex
                key={Math.random() * index}
                justifyContent="space-between"
                background={index % 2 === 0 ? 'rgba(255, 255, 255, 0.2)' : ''}
                padding="0.875rem"
                alignItems="baseline"
              >
                <Text fontSize="1.25rem">{line.label}</Text>
                <Text
                  fontSize="4.375rem"
                  fontWeight="700"
                  color="blue-secondary-700"
                >
                  {line.max}
                </Text>
              </Flex>
              <Progress
                value={line.quantity}
                max={line.max}
                height="12px"
                barColor={index % 2 === 0 ? greenLinear : blueLinear}
              ></Progress>
            </Flex>
          );
        })}
      </Div>
    </>
  );
};

export { ProgressBarCard };
