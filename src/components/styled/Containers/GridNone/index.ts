import styled from 'styled-components';
import { grid, GridProps } from 'styled-system';
import BaseContainer from '../base.styled';

const GridNone = styled(BaseContainer)<GridProps>`
${grid}
display: grid;
@media (max-width: 767px) {
  display: none;
}
`;

export default GridNone;
