import styled from 'styled-components';
import BaseButton from '../base.styled';
import { breakpoints } from 'utils/breakpoints';

const GoBackButtonStyle = styled(BaseButton)`
    height: 2.125rem;
    min-width:5.75rem;
    background-color:#D4D8DE;
    border:none;
    border-radius:100px;
    align-self: center;
    cursor: pointer;
    ${breakpoints('margin-left', [{ xxsm: 0 }, { md: 2 }], 'rem')};
`;

export default GoBackButtonStyle;
