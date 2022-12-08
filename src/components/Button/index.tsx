import styled from 'styled-components';
import {
  color,
  fontSize,
  layout,
  border,
  space,
  FontSizeProps,
  ColorProps,
  LayoutProps,
  SpaceProps,
  BorderProps,
} from 'styled-system';

const Buttom = styled.button<
  ColorProps & FontSizeProps & LayoutProps & SpaceProps & BorderProps
>`
${layout}
${border}
${space}
${color}
${fontSize}
width: 80%;
height: 40px;
border: 0px solid black;
padding-top: 5px;
border-radius: 8px;
cursor: pointer;
`;

export default Buttom;
