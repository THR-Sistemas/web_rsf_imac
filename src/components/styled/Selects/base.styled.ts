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
  PositionProps,
  BackgroundProps,
  position,
  background,
} from 'styled-system';
import styled from 'styled-components';

const BaseSelect = styled.select<
  ColorProps &
    SpaceProps &
    ColorProps &
    LayoutProps &
    SpaceProps &
    BorderProps &
    PositionProps &
    BackgroundProps &
    TypographyProps
>`
${layout}
${space}
${position}
${typography}
${background}
${border}
${color}
outline: none;
`;

export default BaseSelect;
