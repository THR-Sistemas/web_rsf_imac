/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from 'react';
import Text from 'components/styled/Texts/Text';
import Select from 'components/styled/Selects/Select/Select';
import { UseFormRegisterReturn, UseFormSetValue } from 'react-hook-form';

export interface FormSelectOption {
  id: string;
  label: string;
  [key: string]: unknown;
}

interface Props {
  label: string;
  options: Array<FormSelectOption>;
  setValue?: UseFormSetValue<any>;
  validationName: string;
  formContext?: any;
  errors?: any;
  disabled?: boolean;
  register: UseFormRegisterReturn;
  onChange?: (e: any) => void;
}

const SelectField = ({
  options,
  label,
  setValue,
  errors,
  disabled,
  register,
  onChange,
  ...props
}: Props) => {
  return (
    <>
      <Text ml="0.5rem" fontWeight="900">
        {label}
      </Text>
      <Select
        width="100%"
        height="2.5rem"
        border="1px solid #DCDCDC"
        borderWidth={'2px'}
        borderRadius="0.6rem"
        borderBottomLeftRadius={'0.6rem'}
        borderBottomRightRadius={'0.6rem'}
        p="0 1rem"
        fontSize="1rem"
        disabled={disabled}
        onChangeCapture={onChange}
        {...register}
        {...props}
      >
        {options?.map((option) => {
          return (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          );
        })}
      </Select>
      {errors?.message && <Text color="red-negative">{errors.message}</Text>}
    </>
  );
};

export default SelectField;
