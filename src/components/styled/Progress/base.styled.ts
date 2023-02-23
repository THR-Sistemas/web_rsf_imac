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

interface Props {
  barColor?: string;
}

const BaseProgress = styled.progress<
  ColorProps &
    SpaceProps &
    ColorProps &
    LayoutProps &
    SpaceProps &
    BorderProps &
    PositionProps &
    BackgroundProps &
    TypographyProps &
    Props
>`
${layout}
${space}
${position}
${typography}
${background}
${border}
${color}
outline: none;
&[value] {
  ::-webkit-progress-value {
      background: ${({ barColor }: Props) => barColor};
  }
}
`;

export { BaseProgress };
