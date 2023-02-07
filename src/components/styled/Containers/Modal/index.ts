import styled from 'styled-components';
import BaseContainer from '../base.styled';

const Div = styled(BaseContainer)`
  width: 24rem;
  height: 18rem;
  box-shadow: 0 5px 16px rgba(0,0,0,0.2);
  background: #fff;
  color: #000;
  position: relative;
  z-index:10;
  border-radius: 1rem;
  align-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align:center;
`;

export default Div;
