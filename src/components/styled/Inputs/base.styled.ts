import {
  layout,
  space,
  typography,
  border,
  color,
  LayoutProps,
  SpaceProps,
  TypographyProps,
  BorderProps,
  ColorProps,
} from 'styled-system';
import styled from 'styled-components';

const BaseInput = styled.input<
  LayoutProps & SpaceProps & TypographyProps & BorderProps & ColorProps
>`
${layout}
${space}
${typography}
${border}
${color}
outline: none;
`;

export default BaseInput;
