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
`;

export default Buttom;
