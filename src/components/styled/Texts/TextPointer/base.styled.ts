import styled from 'styled-components';
import {
  color,
  typography,
  space,
  layout,
  ColorProps,
  TypographyProps,
  SpaceProps,
  LayoutProps,
} from 'styled-system';

const BaseTextPointer = styled.p<
  ColorProps & TypographyProps & SpaceProps & LayoutProps
>`
${color}
${space}
${typography}
${layout}
`;

export default BaseTextPointer;
