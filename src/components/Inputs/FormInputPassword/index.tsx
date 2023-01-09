import React from 'react';
import InputMask from 'react-input-mask';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';

interface Props {
  label: string;
  register: any;
  validationName: string;
  errors?: any;
  disabled?: boolean;
  type?: string;
  mask?: string;
  [key: string]: any;
}

const FormInputPassword = ({
  label,
  validationName,
  register,
  disabled,
  errors,
  type,
  mask,
  ...props
}: Props) => {
  return (
    <>
      <Text ml="0.5rem" fontWeight="900">
        {label}
      </Text>
      <Input
        as={mask ? InputMask : 'input'}
        type={type || 'text'}
        width="100%"
        height="2.5rem"
        border="2px solid #DCDCDC"
        borderRadius="0.6rem"
        p="0 1rem"
        fontSize="1rem"
        disabled={disabled}
        mask={mask}
        {...register(validationName)}
        {...props}
      />
      {errors?.type && (
        <Text
          fontSize="1rem"
          fontWeight="600"
          textAlign="center"
          color="red-negative"
        >
          {errors.message}
        </Text>
      )}
    </>
  );
};

export default FormInputPassword;
