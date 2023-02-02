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

const Buttom = styled.button<
  ColorProps &
    FontSizeProps &
    LayoutProps &
    SpaceProps &
    BorderProps &
    JustifyContentProps &
    PositionProps &
    FontWeightProps &
    AlignItemsProps
>`
${layout}
${border}
${space}
${color}
${fontSize}
${fontWeight}
${justifyContent}
${position}
`;

export default Buttom;
