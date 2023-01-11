import styled from 'styled-components';
import {
  space,
  position,
  layout,
  border,
  opacity,
  SpaceProps,
  PositionProps,
  LayoutProps,
  BorderProps,
  OpacityProps,
} from 'styled-system';

interface Props {
  cursor?: string;
}

const BaseImage = styled.img<
  SpaceProps & PositionProps & LayoutProps & BorderProps & OpacityProps & Props
>`
${space}
${position}
${layout}
${border}
${opacity}
cursor: ${(props: Props) => props.cursor ?? 'default'}
`;

export default BaseImage;
