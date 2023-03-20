import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';

import React, { useState, cloneElement } from 'react';
import { ISteps, IStepsProps } from 'types/Stepper';
import Img from 'components/styled/Images/Img';
import Div from 'components/styled/Containers/Div';

interface Props extends IStepsProps {
  steps: ISteps[];
  isDisabled?: boolean;
}

const StepperWithArrowAtHeader = ({
  steps,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  defaultValue,
  isDisabled,
}: Props) => {
  const [currentPage, setCurrentPage] = useState(0);

  return (
    <>
      <Flex flexDirection="column" width="100%" my="2rem">
        <Flex
          backgroundColor="dark-primary-50"
          minHeight="3.625rem"
          pt="1.625rem"
          pb="0.625rem"
          px="5%"
          mb="0.375rem"
          borderRadius="8px"
          position="relative"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          justifyContent="center"
          alignItems="center"
        >
          {steps.map((step, index) => {
            return (
              <Flex
                width={`${100 / steps.length}%`}
                p="0.5rem"
                alignItems="center"
                justifyContent="center"
                onClick={() => setCurrentPage(index)}
                cursor="pointer"
                key={Math.random()}
              >
                <Img
                  src="/icons/table_arrow_icon.svg"
                  position="absolute"
                  top="-4px"
                  display={index === currentPage ? 'flex' : 'none'}
                ></Img>
                <Text
                  color={
                    index === currentPage
                      ? 'green-primary-800'
                      : 'dark-primary-200'
                  }
                  fontSize={{
                    xxsm: '0.7rem',
                    xsm: '1rem',
                    sm: '1rem',
                    md: '0.8rem',
                    lg: '1rem',
                  }}
                  fontWeight="700"
                  textAlign="center"
                >
                  {step.header}
                </Text>
              </Flex>
            );
          })}
        </Flex>
        <Flex>
          {steps.map((step, index) => {
            return (
              <Div
                key={Math.random()}
                display={index === currentPage ? 'flex' : 'none'}
                width="100%"
                mt="2rem"
              >
                {cloneElement(step.content, { isDisabled })}
              </Div>
            );
          })}
        </Flex>
      </Flex>
    </>
  );
};

export { StepperWithArrowAtHeader };
