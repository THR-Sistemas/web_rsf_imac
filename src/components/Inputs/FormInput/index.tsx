import React from 'react';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';

interface Props {
  label: string;
  register: any;
  validationName: string;
  errors?: any;
  disabled?: boolean;
}

const FormInput = ({
  label,
  validationName,
  register,
  disabled,
  errors,
}: Props) => {
  return (
    <>
      <Text ml="0.5rem" fontWeight="900">
        {label}
      </Text>
      <Input
        type="text"
        width="100%"
        height="2.5rem"
        border="2px solid #DCDCDC"
        borderRadius="0.6rem"
        pl="1rem"
        fontSize="1rem"
        disabled={disabled}
        {...register(validationName)}
      />
      {errors?.type && <Text color="red-negative">{errors.message}</Text>}
    </>
  );
};

export default FormInput;
