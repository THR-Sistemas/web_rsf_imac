import { FormSelectOption } from 'components/Selects/FormSelect';
import {
  UseFormGetValues,
  FieldValues,
  UseFormSetValue,
} from 'react-hook-form';
import { ISelectOption } from 'types/Select';

export const findValueInSelectOption = (
  value: string,
  options: ISelectOption[] | FormSelectOption[],
) => {
  let optionRes: any;
  options.forEach((option) => {
    if ('id' in option)
      if (option?.id === value) {
        optionRes = option;
        return optionRes;
      }

    if ('value' in option)
      if (option?.value === value) {
        optionRes = option;
        return optionRes;
      }

    if ('label' in option)
      if (option?.label === value) {
        optionRes = option;
        return optionRes;
      }
  });

  return optionRes;
};

export const setDefaultSelectValues = (
  validationName: string,
  options: ISelectOption[] | FormSelectOption[],
  getFormValues: UseFormGetValues<FieldValues>,
  setFormValue: UseFormSetValue<FieldValues>,
) => {
  if (
    typeof getFormValues(validationName) === 'string' &&
    !!getFormValues(validationName) &&
    options.length > 0
  ) {
    const selected = findValueInSelectOption(
      getFormValues(validationName),
      options,
    );
    setFormValue(validationName, selected);
  }
};
