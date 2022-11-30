import styled from 'styled-components';
import {
  space,
  position,
  layout,
  SpaceProps,
  BorderProps,
  LayoutProps,
} from 'styled-system';

interface Props {
  cursor?: string;
}

const BaseImage = styled.img<SpaceProps & BorderProps & LayoutProps & Props>`
${space}
${position}
${layout}
cursor: ${(props: Props) => props.cursor ?? 'default'}
`;

export default BaseImage;
