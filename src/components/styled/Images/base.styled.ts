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
  BackgroundProps,
  background,
} from 'styled-system';

interface Props {
  cursor?: string;
  transition?: string;
}

const BaseImage = styled.img<
  SpaceProps &
    PositionProps &
    LayoutProps &
    BorderProps &
    OpacityProps &
    BackgroundProps &
    Props
>`
${space}
${position}
${layout}
${border}
${opacity}
${background}
cursor: ${(props: Props) => props.cursor ?? 'default'};
transition: ${({ transition }: Props) => transition};
`;

export default BaseImage;
