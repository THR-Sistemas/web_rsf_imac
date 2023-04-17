import GoBackButtonStyle from 'components/styled/Buttons/GoBackButton';
import Img from 'components/styled/Images/Img';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IStyledObject } from 'types/Styles';

interface Props {
  styles?: IStyledObject;
  [key: string]: any;
}

const GoBackButton = ({ styles, children, ...props }: Props) => {
  const navigate = useNavigate();

  return (
    <>
      <GoBackButtonStyle onClick={() => navigate(-1)} {...styles} {...props}>
        <Img src="/icons/arrow_left.svg" size="0.75rem" mr="0.25rem"></Img>
        {children}
      </GoBackButtonStyle>
    </>
  );
};

export { GoBackButton };
