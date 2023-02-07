import styled from 'styled-components';
import BaseButton from '../base.styled';

const ButtonLogin = styled(BaseButton)`
    width: 80%;
    height: 2.5rem;
    padding-top: 5px;
    background: #8CBE29;
    border-radius: 8px;
    cursor: pointer;
    color: white;
    border: none;
    align-items: center;
    justify-content: center;
    align-self: center;
    letter-spacing: 0.25rem;
    font-weight: 100;

    @media (max-width: 300px) {
        width: 60%;
        height: 2rem;
    }
`;

export default ButtonLogin;
