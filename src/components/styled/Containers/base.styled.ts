import styled from 'styled-components';
import {
  space,
  color,
  layout,
  gridRow,
  gridColumn,
  alignSelf,
  justifySelf,
  alignItems,
  border,
  position,
  background,
  ColorProps,
  LayoutProps,
  SpaceProps,
  BorderProps,
  PositionProps,
  BackgroundProps,
  GridRowProps,
  GridColumnProps,
  AlignSelfProps,
  JustifySelfProps,
  AlignItemsProps,
  ZIndexProps,
  zIndex,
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
    GridRowProps &
    GridColumnProps &
    AlignSelfProps &
    JustifySelfProps &
    AlignItemsProps &
    ZIndexProps &
    Props
>`
${space}
${color}
${layout}
${gridRow}
${gridColumn}
${alignSelf}
${alignItems}
${justifySelf}
${border}
${position}
${background}
${zIndex}
cursor: ${({ cursor }: Props) => cursor ?? 'default'};
float: ${({ float }: Props) => float ?? 'none'};
`;

export default BaseContainer;
