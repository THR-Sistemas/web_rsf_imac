import React, { Dispatch, useEffect, useState } from 'react';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import Div from 'components/styled/Containers/Div';
import { IStyledObject } from 'types/Styles';
// import { InstitutionProps } from 'types/Institution';

export interface FormSelectOption {
  id: string;
  label: string;
  [key: string]: any;
}

interface Props {
  label: string;
  options?: FormSelectOption[];
  defaultValue?: any;
  setValue?: Dispatch<React.SetStateAction<FormSelectOption | null>>;
  validationName?: string;
  formContext?: any;
  errors?: any;
  disabled?: boolean;
  labelStyles?: IStyledObject;
  inputStyles?: IStyledObject;
  errorStyles?: IStyledObject;
  optionStyles?: IStyledObject;
}

const FormSelect = ({
  options,
  defaultValue,
  label,
  setValue,
  validationName,
  formContext,
  errors,
  disabled,
  labelStyles,
  inputStyles,
  errorStyles,
  optionStyles,
}: Props) => {
  const [isOptionsVisible, setIsOptionsVisible] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<FormSelectOption | null>(
    null,
  );

  const markOptionAsSelected = (option: FormSelectOption) => {
    setSelectedOption(option);

    if (setValue) {
      setValue(option);
    }

    setIsOptionsVisible(false);
    formContext.setValue(validationName, option);
  };

  useEffect(() => {
    if (formContext) {
      formContext.register(validationName);

      const value = formContext.getValues(validationName);

      if (value) setSelectedOption(value);

      if (defaultValue) setSelectedOption(defaultValue);
    }
  }, []);

  return (
    <>
      <Text ml="0.5rem" fontWeight="600" {...labelStyles}>
        {label}
      </Text>
      <Input
        type="text"
        width="100%"
        height="3rem"
        border="1px solid #DCDCDC"
        borderWidth={isOptionsVisible ? '2px 2px 2px 2px' : '1px'}
        borderRadius="0.6rem"
        borderBottomLeftRadius={isOptionsVisible ? '0rem' : '0.6rem'}
        borderBottomRightRadius={isOptionsVisible ? '0rem' : '0.6rem'}
        pl="1rem"
        fontSize="1rem"
        disabled={disabled}
        readOnly={true}
        defaultValue={selectedOption?.label ?? ''}
        onClick={() => setIsOptionsVisible(true)}
        {...inputStyles}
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
      {isOptionsVisible && (
        <Div width="100%" position="relative" bottom="0.1rem">
          <Div
            width="100%"
            maxHeight="10rem"
            px="1rem"
            overflow="auto"
            position="absolute"
            zIndex="100"
            borderBottomLeftRadius="0.6rem"
            borderBottomRightRadius="0.6rem"
            bg="white"
            className="shadow_md scroll_table"
            {...optionStyles}
          >
            {options!.map((option) => (
              <Div
                key={option.id}
                height="2.75rem"
                pt="0.75rem"
                pl="0.75rem"
                cursor="pointer"
                borderBottom="1px solid #DCDCDC"
                onClick={(e) => {
                  e.preventDefault();
                  markOptionAsSelected(option);
                }}
              >
                {option.label}
              </Div>
            ))}
          </Div>
        </Div>
      )}
    </>
  );
};

export default FormSelect;
