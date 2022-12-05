import styled from 'styled-components';
import {
  space,
  color,
  layout,
  border,
  position,
  background,
  ColorProps,
  LayoutProps,
  SpaceProps,
  BorderProps,
  PositionProps,
  BackgroundProps,
} from 'styled-system';

interface Props {
  cursor?: string;
  float?: string;
  hover?: string;
}

const BaseContainer = styled.div<
  ColorProps &
    LayoutProps &
    SpaceProps &
    BorderProps &
    PositionProps &
    BackgroundProps &
    Props
>`
${space}
${color}
${layout}
${border}
${position}
${background}
cursor: ${({ cursor }: Props) => cursor ?? 'default'};
float: ${({ float }: Props) => float ?? 'none'};
`;

export default BaseContainer;
