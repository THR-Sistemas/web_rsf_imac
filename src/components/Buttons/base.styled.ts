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
  JustifyContentProps,
  AlignItemsProps,
  justifyContent,
  PositionProps,
  position,
  fontWeight,
  FontWeightProps,
} from 'styled-system';

interface Props {
  cursor?: string;
}

const Buttom = styled.button<
  ColorProps &
    FontSizeProps &
    LayoutProps &
    SpaceProps &
    BorderProps &
    JustifyContentProps &
    PositionProps &
    FontWeightProps &
    AlignItemsProps &
    Props
>`
${layout}
${border}
${space}
${color}
${fontSize}
${fontWeight}
${justifyContent}
${position}
cursor: ${(props: Props) => props.cursor ?? 'default'}
`;

export default Buttom;
