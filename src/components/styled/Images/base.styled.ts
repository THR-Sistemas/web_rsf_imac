import styled from 'styled-components';
import {
  space,
  position,
  layout,
  border,
  SpaceProps,
  PositionProps,
  LayoutProps,
  BorderProps,
} from 'styled-system';

interface Props {
  cursor?: string;
}

const BaseImage = styled.img<
  SpaceProps & PositionProps & LayoutProps & BorderProps & Props
>`
${space}
${position}
${layout}
${border}
cursor: ${(props: Props) => props.cursor ?? 'default'}
`;

export default BaseImage;
