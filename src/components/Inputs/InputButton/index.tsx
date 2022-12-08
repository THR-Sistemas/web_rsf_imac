import React from 'react';
import Input from '../../styled/Inputs/Input';
import Text from '../../styled/Texts/Text';

interface Props {
  nome?: string;
  errors?: any;
  disabled?: boolean;
}

const FormInput = ({ nome, disabled, errors }: Props) => {
  return (
    <>
      <Input
        type="button"
        width="100%"
        height="2.5rem"
        border="2px solid #DCDCDC"
        borderRadius="0.6rem"
        pl="1rem"
        fontSize="1rem"
        disabled={disabled}
      >
        {nome}
      </Input>
      {errors?.type && <Text color="red-negative">{errors.message}</Text>}
    </>
  );
};

export default FormInput;
