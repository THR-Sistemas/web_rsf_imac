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
  display,
  gridRowGap,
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
  JustifyContentProps,
  ZIndexProps,
  zIndex,
  justifyContent,
  DisplayProps,
  GridRowGapProps,
} from 'styled-system';

interface Props {
  cursor?: string;
  float?: string;
  hover?: string;
  transition?: string;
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
    JustifyContentProps &
    ZIndexProps &
    DisplayProps &
    GridRowGapProps &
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
${justifyContent}
${border}
${position}
${background}
${zIndex}
${display}
${gridRowGap}
cursor: ${({ cursor }: Props) => cursor ?? 'default'};
float: ${({ float }: Props) => float ?? 'none'};
&:hover { ${({ hover }: Props) => hover} };
transition: ${({ transition }: Props) => transition} };
`;

export default BaseContainer;
