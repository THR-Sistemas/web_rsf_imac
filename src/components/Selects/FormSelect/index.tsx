import React, { Dispatch, useState } from 'react';
import Input from '../../styled/Inputs/Input';
import Text from '../../styled/Texts/Text';
import Div from '../../styled/Containers/Div';

export interface FormSelectOption {
  id: number;
  label: string;
  [key: string]: unknown;
}

interface Props {
  label: string;
  options: Array<FormSelectOption>;
  setValue?: Dispatch<React.SetStateAction<FormSelectOption | null>>;
  formContext?: any;
}

const FormSelect = ({ options, label, setValue }: Props) => {
  const [isOptionsVisible, setIsOptionsVisible] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<FormSelectOption | null>(
    null,
  );
  const [filterText, setFilterText] = useState<string>('');

  const filteredOptions = options.filter((opt) =>
    opt.label.includes(filterText),
  );

  return (
    <>
      <Text ml="0.5rem" fontWeight="900">
        {label}
      </Text>
      <Input
        type="text"
        width="100%"
        height="2.5rem"
        border="1px solid #DCDCDC"
        borderWidth={isOptionsVisible ? '2px 2px 2px 2px' : '2px'}
        borderRadius="0.6rem"
        borderBottomLeftRadius={isOptionsVisible ? '0rem' : '0.6rem'}
        borderBottomRightRadius={isOptionsVisible ? '0rem' : '0.6rem'}
        pl="1rem"
        fontSize="1rem"
        defaultValue={selectedOption?.label ?? ''}
        onFocus={() => {
          if (selectedOption) {
            setIsOptionsVisible(false);
          } else {
            setIsOptionsVisible(true);
          }
        }}
        onChange={(e) => setFilterText(e.target.value)}
      />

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
          >
            {filteredOptions.map((option) => (
              <Div
                key={option.id}
                height="2.75rem"
                pt="0.75rem"
                pl="0.75rem"
                cursor="pointer"
                borderBottom="1px solid #DCDCDC"
                onClick={() => {
                  setSelectedOption(option);

                  if (setValue) {
                    setValue(option);
                  }

                  setIsOptionsVisible(false);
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
