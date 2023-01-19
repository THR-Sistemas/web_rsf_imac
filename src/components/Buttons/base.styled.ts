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
} from 'styled-system';

const Buttom = styled.button<
  ColorProps &
    FontSizeProps &
    LayoutProps &
    SpaceProps &
    BorderProps &
    JustifyContentProps &
    AlignItemsProps
>`
${layout}
${border}
${space}
${color}
${fontSize}
${justifyContent}
`;

export default Buttom;
