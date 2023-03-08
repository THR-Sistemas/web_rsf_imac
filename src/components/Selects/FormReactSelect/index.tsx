import React from 'react';
import Text from 'components/styled/Texts/Text';
import { IStyledObject } from 'types/Styles';
import { Control, Controller } from 'react-hook-form';
import { ISelectOption } from 'types/Select';
import Select, { GroupBase, StylesConfig } from 'react-select';

export interface FormSelectOption {
  id: string;
  label: string;
  [key: string]: any;
}

interface Props {
  label: string;
  options?: ISelectOption[];
  defaultValue?: any;
  validationName: string;
  control: Control<any, any>;
  errors?: any;
  disabled?: boolean;
  clearable?: boolean;
  labelStyles?: IStyledObject;
  inputStyles?: IStyledObject;
  selectStyles?: StylesConfig<any, false, GroupBase<any>>;
  errorStyles?: IStyledObject;
  optionStyles?: IStyledObject;
  [key: string]: any;
}

const FormReactSelect = ({
  options,
  validationName,
  control,
  label,
  disabled,
  clearable,
  errors,
  labelStyles,
  errorStyles,
  selectStyles,
  ...props
}: Props) => {
  return (
    <>
      <Text ml="0.5rem" fontWeight="600" {...labelStyles}>
        {label}
      </Text>
      <Controller
        name={validationName}
        control={control}
        render={({ field: { onChange, value } }) => (
          <Select
            isDisabled={disabled}
            isClearable={clearable}
            options={options}
            onChange={onChange}
            value={(value as any) || ''}
            placeholder="Selecione"
            noOptionsMessage={() => 'Nenhum dado encontrado'}
            styles={{
              container: (baseStyles) => ({
                ...baseStyles,
                height: '3rem',
              }),

              control: (baseStyles) => ({
                ...baseStyles,
                height: '3rem',
              }),
              ...selectStyles,
            }}
            {...props}
          />
        )}
      />
      {errors?.message && (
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

export { FormReactSelect };
