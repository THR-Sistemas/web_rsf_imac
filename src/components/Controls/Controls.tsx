import Div from 'components/styled/Containers/Div';
import React from 'react';

interface ControlProps {
  children: JSX.Element;
}

const Controls: React.FC<ControlProps> = ({ children }) => {
  return <Div>{children}</Div>;
};

export default Controls;
