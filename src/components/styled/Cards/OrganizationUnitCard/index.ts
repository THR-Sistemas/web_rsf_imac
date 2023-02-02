import styled from 'styled-components';
import BaseContainer from '../base.styled';

const OrganizationUnitCard = styled(BaseContainer)`
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
min-height: 5.5rem;
height: 100%;;
width: 11rem;
padding: 0.5rem;
background-color: #AFB7C2;
border-radius: 8px;
color: white;
font-size: 0.75rem;
cursor: pointer;
&:hover {background-color: #009E2C;};
`;

export default OrganizationUnitCard;
