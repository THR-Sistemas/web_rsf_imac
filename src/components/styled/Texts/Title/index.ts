import styled from 'styled-components';
import BaseText from './base.styled';
import { breakpoints } from 'utils/breakpoints';

const Title = styled(BaseText)`
  color: ${(props) => props.theme.colors['green-primary-700']};
  ${breakpoints('font-size', [{ xxsm: 1.3 }, { sm: 1.5 }], 'rem')};
  text-align: center;
`;

export { Title };
