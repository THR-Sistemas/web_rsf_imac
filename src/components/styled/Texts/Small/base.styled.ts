import styled from 'styled-components';
import {
  color,
  typography,
  space,
  ColorProps,
  TypographyProps,
  SpaceProps,
} from 'styled-system';

const BaseText = styled.small<ColorProps & TypographyProps & SpaceProps>`
${color}
${space}
${typography}
`;

export default BaseText;
