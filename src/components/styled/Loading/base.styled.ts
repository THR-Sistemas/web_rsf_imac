import {
  layout,
  color,
  LayoutProps,
  SpaceProps,
  ColorProps,
  PositionProps,
  BackgroundProps,
  background,
} from 'styled-system';
import styled from 'styled-components';

interface Props {
  cursor?: string;
  float?: string;
  hover?: string;
}

const BaseLoading = styled.div<
  ColorProps &
    SpaceProps &
    ColorProps &
    LayoutProps &
    SpaceProps &
    PositionProps &
    BackgroundProps &
    Props
>`
${layout}
${background}
${color}
outline: none;
`;

export default BaseLoading;
