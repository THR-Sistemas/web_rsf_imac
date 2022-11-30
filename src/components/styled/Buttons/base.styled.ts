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

const BaseButton = styled.button<
  ColorProps & FontSizeProps & LayoutProps & SpaceProps & BorderProps
>`
${layout}
${border}
${space}
${color}
${fontSize}
`;

export default BaseButton;
