import styled from 'styled-components';
import { flexbox, FlexboxProps } from 'styled-system';
import BaseContainer from '../base.styled';

const FlexGap = styled(BaseContainer)<FlexboxProps>`
${flexbox}
display: flex;
gap: 2rem;
`;

export default FlexGap;
