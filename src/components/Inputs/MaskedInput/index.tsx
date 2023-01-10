import React from 'react';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import IMask from 'imask';
import { IStyledObject } from 'types/Styles';
interface Props {
  label: string;
  register: any;
  validationName: string;
  mask: any;
  errors?: any;
  disabled?: boolean;
  type?: string;
  labelStyles?: IStyledObject;
  errorStyles?: IStyledObject;
  [key: string]: any;
}

const MaskedInput = ({
  label,
  validationName,
  register,
  disabled,
  mask,
  errors,
  type,
  labelStyles,
  errorStyles,
  ...props
}: Props) => {
  const ref = register(validationName, {
    onChange: (e: any) => {
      IMask(e.target, {
        mask,
      });
    },
  });

  return (
    <>
      <Text ml="0.5rem" fontWeight="600" {...labelStyles}>
        {label}
      </Text>
      <Input
        type={type || 'text'}
        width="100%"
        height="3rem"
        border="1px solid #DCDCDC"
        borderRadius="0.6rem"
        pl="1rem"
        fontSize="1rem"
        disabled={disabled}
        {...ref}
        {...props}
      />
      {errors?.type && (
        <Text
          fontSize="1rem"
          fontWeight="500"
          textAlign="left"
          color="red-negative"
          {...errorStyles}
        >
          {errors.message}
        </Text>
      )}
    </>
  );
};

export default MaskedInput;
