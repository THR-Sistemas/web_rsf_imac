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
  type?: string;
  [key: string]: any;
}

const MaskedInputSignIn = ({
  label,
  validationName,
  register,
  disabled,
  mask,
  errors,
  type,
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
      <Text ml="0.5rem" fontWeight="900">
        {label}
      </Text>
      <Input
        type={type || 'text'}
        width="100%"
        height="2.5rem"
        border="2px solid #DCDCDC"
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

export default MaskedInputSignIn;
