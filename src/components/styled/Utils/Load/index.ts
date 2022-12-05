import {
  layout,
  position,
  border,
  LayoutProps,
  PositionProps,
  BorderProps,
} from 'styled-system';
import styled, { keyframes } from 'styled-components';

const rotate = keyframes`
from {
  transform: rotate(0deg);
}

to {
  transform: rotate(360deg);
}
`;

const Load = styled.div<LayoutProps & PositionProps & BorderProps>`
${layout};
${position};
${border};

transition: all 0.2s ease-in;
animation-name: ${rotate};
animation-duration: 0.7s;
animation-iteration-count: infinite;
animation-timing-function: linear;
`;

export default Load;
