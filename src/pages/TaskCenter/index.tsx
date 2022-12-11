import React from 'react';
import Img from 'components/styled/Images/Img';
import Flex from 'components/styled/Containers/Flex';
import Div from 'components/styled/Containers/Div';

const TaskCenter = () => {
  return (
    <Flex
      width="100%"
      height="100%"
      justifyContent="center"
      alignItems="center"
    >
      <Div
        height="40%"
        width={{
          md: '100%',
          lg: '50%',
        }}
      >
        <Img src="/gifs/under_construction.gif" height="100%" width="100%" />
      </Div>
    </Flex>
  );
};

export default TaskCenter;
