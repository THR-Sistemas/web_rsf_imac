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
  FontSizeProps,
  FontWeightProps,
  fontSize,
  fontWeight,
  letterSpacing,
  typography,
  TypographyProps,
} from 'styled-system';

interface Props {
  cursor?: string;
  float?: string;
  hover?: string;
  transform?: string;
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
    FontSizeProps &
    FontWeightProps &
    TypographyProps &
    Props
>`
${space}
${typography}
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
${fontWeight}
${fontSize}
${letterSpacing}
cursor: ${({ cursor }: Props) => cursor ?? 'default'};
float: ${({ float }: Props) => float ?? 'none'};
transform: ${({ transform }: Props) => transform};
`;

export default BaseContainer;
