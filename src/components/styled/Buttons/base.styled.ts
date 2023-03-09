import styled from 'styled-components';
import {
  color,
  fontSize,
  layout,
  border,
  space,
  letterSpacing,
  padding,
  fontWeight,
  FontSizeProps,
  ColorProps,
  LayoutProps,
  SpaceProps,
  BorderProps,
  LetterSpacingProps,
  PaddingProps,
  FontWeightProps,
  position,
  PositionProps,
} from 'styled-system';

interface Props {
  cursor?: string;
}

const BaseButton = styled.button<
  ColorProps &
    FontSizeProps &
    LayoutProps &
    SpaceProps &
    BorderProps &
    LetterSpacingProps &
    PaddingProps &
    FontWeightProps &
    PositionProps &
    Props
>`
${layout}
${border}
${space}
${color}
${fontSize}
${letterSpacing}
${padding}
${fontWeight}
${position}
cursor: ${(props: Props) => props.cursor ?? 'default'}
`;

export default BaseButton;
