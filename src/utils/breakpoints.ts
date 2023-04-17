import { CSSObject, css } from 'styled-components';
import theme from 'themes/default.theme';

type IBreakpointsAndValues = {
  [key in keyof typeof theme['breakpoints']]?: number;
};

export const breakpoints = (
  cssProp: keyof CSSObject, // the CSS property to apply to the breakpoints
  values: IBreakpointsAndValues[], // array of objects, e.g. [{ 800: 60 }, ...] <-- 800 (key) = screen breakpoint, 60 (value) = CSS prop breakpoint
  cssPropUnits = 'px', // the units of the CSS property (can set equal to "" and apply units to values directly)
  mediaQueryType = 'min-width', // media query breakpoint type, i.e.: max-width, min-width, max-height, min-height
) => {
  const breakpointProps = values
    .reduce((mediaQueries, value) => {
      const [screenBreakpoint, cssPropBreakpoint] = [
        Object.keys(value)[0],
        Object.values(value)[0],
      ];
      const breakPoint =
        theme.breakpoints[
          screenBreakpoint as keyof typeof theme['breakpoints']
        ];

      return (mediaQueries += `
    @media screen and (${mediaQueryType}: ${breakPoint}) {
      ${cssProp}: ${cssPropBreakpoint}${cssPropUnits};
    }
    `);
    }, '')
    .replace(/\n/g, '');
  return css([breakpointProps] as any);
};
