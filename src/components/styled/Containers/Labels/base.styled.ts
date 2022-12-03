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
}

let cursor = `cursor ${(props: Props) => props.cursor ?? 'default'}`;

const BaseLabel = styled.label<
  ColorProps &
    SpaceProps &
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
${cursor}
`;

export default BaseLabel;
