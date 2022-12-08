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

const BaseText = styled.p<
  ColorProps & TypographyProps & SpaceProps & LayoutProps
>`
${color}
${space}
${typography}
${layout}
`;

export default BaseText;
