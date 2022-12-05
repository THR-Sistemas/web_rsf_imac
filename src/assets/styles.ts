import styled from 'styled-components';

export const H1 = styled.h1`
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 300;
    font-size: 48px;
    line-height: 59px;
    margin:0px;
    color: ${(props) => `${props.color}`}
`;

export const H1Bold = styled(H1)`
    font-weight: 700;
`;

export const H2 = styled.h2`
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 300;
    font-size: 40px;
    line-height: 49px;
    margin:0px;
    color: ${(props) => `${props.color}`}
`;

export const H2Bold = styled(H2)`
    font-weight: 700;
`;

export const H3 = styled.h3`
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 300;
    font-size: 33px;
    line-height: 40px;
    margin:0px;
    color: ${(props) => `${props.color}`}
`;

export const H3Bold = styled(H3)`
    font-weight: 700;
`;

export const H4 = styled.h4`
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 300;
    font-size: 28px;
    line-height: 34px;
    margin:0px;
    color: ${(props) => `${props.color}`};
`;

export const H4Bold = styled(H4)`
    font-weight: bolder;
`;

export const H5 = styled.h5`
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 300;
    font-size: 23px;
    line-height: 28px;
    margin:0px;
    color: ${(props) => `${props.color}`}
`;

export const H5Bold = styled(H5)`
    font-weight: 700;
`;

export const H6 = styled.h6`
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 300;
    font-size: 19px;
    line-height: 23px;
    margin:10px;
    color: ${(props) => `${props.color}`}
`;

export const H6Bold = styled(H6)`
    font-weight: 700;
`;

export const P = styled.p`
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 20px;
    margin:0px;
    color: ${(props) => `${props.color}`}
`;

export const PBold = styled(P)`
    font-weight: 700;
`;

interface SmallProps {
  fontSize?: string;
}

export const Small = styled.small<SmallProps>`
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 17px;
    color: ${(props) => `${props.color}`};
    font-size: ${(props) => `${props.fontSize}`}
`;

export const SmallBold = styled(Small)`
    font-weight: 900;
`;

interface InputProps {
  Width?: string;
}

export const Input = styled.input<InputProps>`
    border-radius: 8px;
    width: 490px;
    height: 40px;
    background: #FFFFFF;
    width: ${(props) => `${props.Width}`};
    box-sizing: border-box;
    border: 1px solid #DCDCDC;
`;

export const InputLogin = styled(Input)`
    width: 80%;
    background: #D9D9D9;
    border: none;
`;

interface ButtonProps {
  Width?: string;
  Height?: string;
}

export const GreyButtom = styled.input<ButtonProps>`
    color: white;
    background: #798597;
    border-radius: 100px;
    width: 150px;
    height: 35px;
    border: none;
    width: ${(props) => `${props.Width}`};
    height: ${(props) => `${props.Height}`};
`;

export const BlueButtom = styled(GreyButtom)`
    background: #2791F3;
`;

export const GreenButtom = styled(GreyButtom)`
    background: #8CBE29;
`;

export const YellowButtom = styled(GreyButtom)`
    background: #FDBF0F;
`;

export const SecundaryBlueButtom = styled(GreyButtom)`
    background: #94C5E8;
`;

export const SecundaryGreenButtom = styled(GreyButtom)`
    background: #9CDBAD;
`;
