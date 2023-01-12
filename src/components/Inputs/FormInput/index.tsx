import React from 'react';
import InputMask from 'react-input-mask';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import { IStyledObject } from 'types/Styles';

interface Props {
  label: string;
  register: any;
  validationName: string;
  errors?: any;
  disabled?: boolean;
  type?: string;
  mask?: string;
  labelStyles?: IStyledObject;
  errorStyles?: IStyledObject;
  [key: string]: any;
}

const FormInput = ({
  label,
  validationName,
  register,
  disabled,
  errors,
  type,
  mask,
  labelStyles,
  errorStyles,
  ...props
}: Props) => {
  return (
    <>
      <Text ml="0.5rem" fontWeight="600" {...labelStyles}>
        {label}
      </Text>
      <Input
        as={mask ? InputMask : 'input'}
        type={type || 'text'}
        width="100%"
        height="3rem"
        border="1px solid #DCDCDC"
        borderRadius="0.6rem"
        p="0 1rem"
        fontSize="1rem"
        disabled={disabled}
        mask={mask}
        max={type === 'date' ? '9999-12-01' : ''}
        {...register(validationName)}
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

export default FormInput;
