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
} from 'styled-system';

const BaseButton = styled.button<
  ColorProps & FontSizeProps & LayoutProps & SpaceProps & BorderProps
>`
${layout}
${border}
${space}
${color}
${fontSize}
height: 40px;
padding-top: 5px;
cursor: pointer;
color: white;
border: none;
cursor: pointer;
align-items: center;
justify-content: center;
align-self: center;
`;

export default BaseButton;
