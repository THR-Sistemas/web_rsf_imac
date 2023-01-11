import styled from 'styled-components';
import { grid, GridProps } from 'styled-system';
import BaseContainer from '../base.styled';

const GridOwner = styled(BaseContainer)<GridProps>`
${grid}
display: grid;
row-gap: 0.5rem;
`;

export default GridOwner;
