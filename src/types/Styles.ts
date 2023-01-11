import { ResponsiveValue, Theme, TLengthStyledSystem } from 'styled-system';

export interface IStyledObject {
  [key: string]: ResponsiveValue<
    string | number | symbol,
    Required<Theme<TLengthStyledSystem>>
  >;
}
