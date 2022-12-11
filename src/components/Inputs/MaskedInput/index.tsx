import React from 'react';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import IMask from 'imask';

interface Props {
  label: string;
  register: any;
  validationName: string;
  mask: any;
  errors?: any;
  disabled?: boolean;
}

const MaskedInput = ({
  label,
  validationName,
  register,
  disabled,
  mask,
  errors,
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
        {...ref}
      />
      {errors?.type && <Text color="red-negative">{errors.message}</Text>}
    </>
  );
};

export default MaskedInput;
