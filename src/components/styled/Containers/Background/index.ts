import styled from 'styled-components';
import BaseContainer from '../base.styled';

const Div = styled(BaseContainer)`
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  flex-direction: column;
  z-index: 100;
`;

export default Div;
