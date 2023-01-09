import styled from 'styled-components';

const BackgroundImage = styled.div`
position: absolute;
background-image: url('/images/bg_image.svg');
background-repeat: no-repeat;
background-size: cover;
width: 100vw;
/* height: calc(100vh - 70px); */
min-height: 100vh
`;

export default BackgroundImage;
