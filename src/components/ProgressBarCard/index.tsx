import React from 'react';
import Div from 'components/styled/Containers/CenterDiv';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import { Progress } from 'components/styled/Progress/Progress';

interface Props {
  title?: string;
  content?: IProgressCardData[];
  isLoading: boolean;
  isRefetching: boolean;
}

export interface IProgressCardData {
  label?: string;
  quantity?: number;
  max?: number;
}

const ProgressBarCard = ({
  title,
  content,
  isLoading,
  isRefetching,
}: Props) => {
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
          textAlign={{
            xxsm: 'center',
            xsm: 'center',
            sm: 'left',
            md: 'left',
          }}
          color="dark-primary-700"
          fontSize={{
            xxsm: '1rem',
            xsm: '1.25rem',
            md: '2rem',
            lg: '2.25rem',
          }}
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
                flexDirection={{
                  xxsm: 'column',
                  xsm: 'column',
                  sm: 'column',
                  md: 'row',
                }}
                justifyContent="space-between"
                background={index % 2 === 0 ? 'rgba(255, 255, 255, 0.2)' : ''}
                padding="0.875rem"
                alignItems={{
                  xxsm: 'center',
                  xsm: 'center',
                  md: 'baseline',
                }}
              >
                <Text
                  textAlign={{
                    xxsm: 'center',
                    xsm: 'center',
                    sm: 'left',
                    md: 'left',
                  }}
                  fontSize="1.25rem"
                >
                  {line.label}
                </Text>
                <Text
                  textAlign={{
                    xxsm: 'center',
                    xsm: 'center',
                    sm: 'right',
                    md: 'right',
                  }}
                  fontSize={{
                    xxsm: '3.5rem',
                    xsm: '4rem',
                    md: '4.375rem',
                  }}
                  fontWeight="700"
                  color="blue-secondary-700"
                >
                  {line.max}
                </Text>
              </Flex>

              {index % 2 === 0 || !line.quantity ? null : (
                <>
                  {isLoading || isRefetching ? null : (
                    <>
                      <Progress
                        value={line.quantity}
                        max={line.max}
                        height="12px"
                        barColor={index % 2 === 0 ? greenLinear : blueLinear}
                      ></Progress>
                    </>
                  )}
                </>
              )}
            </Flex>
          );
        })}
      </Div>
    </>
  );
};

export { ProgressBarCard };
