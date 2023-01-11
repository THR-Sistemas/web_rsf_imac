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
cursor: ${(props: Props) => props.cursor ?? 'default'}
`;

export default BaseButton;
