import { useEffect, useMemo, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import FormInput from 'components/Inputs/FormInput';
import Toast from 'components/Toast';
import { FormSelectOption } from 'components/Selects/FormSelect';
import MaskedInput from 'components/Inputs/MaskedInput';
import axios, { AxiosError } from 'axios';
import { useLocation } from 'react-router-dom';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import { useQuery } from '@tanstack/react-query';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';
import { toast } from 'react-toastify';
import { getAllInstitutions } from 'services/http/institution';
import { InstitutionProps } from 'types/Institution';
import { IPaginate } from 'types/Pagination';
import { setDefaultSelectValues } from 'utils/select';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { ISelectOption } from 'types/Select';
import { LoadingModal } from 'components/LoadingModal';

interface Props {
  methods: any;
  isDisabled: boolean;
}

const PropertyData = ({ methods, isDisabled }: Props) => {
  const { register, watch, setValue, getValues } = useFormContext();
  const postalCodeLastSearch = useRef<string>('');
  const [showInvalidCar, setShowInvalidCar] = useState<boolean>(false);
  const [isUrban, setIsUrban] = useState(false);

  const [institutions, setInstitutions] = useState<
    Array<InstitutionProps | ISelectOption>
  >([]);

  const typeOptions = useMemo(
    () => [
      { value: 'R', label: 'Rural' },
      { value: 'U', label: 'Urbana' },
    ],
    [],
  );

  const sizeOptions = [
    { value: 'P', label: 'Pequeno' },
    { value: 'M', label: 'Médio' },
    { value: 'G', label: 'Grande' },
  ];

  const location = useLocation();

  const postalCode = watch('propertyData.postal_code');
  const car = watch('propertyData.car_number');

  const searchAddressBypostalCode = (postalCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${postalCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;
          setValue('propertyData.address', logradouro);
          setValue('propertyData.complement', complemento);
          setValue('propertyData.neighborhood', bairro);
          setValue('propertyData.city', localidade);
          setValue('propertyData.state', uf);
        });
    } catch (error) {}
  };

  useEffect(() => {
    if (postalCode && postalCode.length === 9) {
      if (postalCode !== postalCodeLastSearch.current) {
        postalCodeLastSearch.current = postalCode;
        searchAddressBypostalCode(
          postalCodeLastSearch.current.replace('-', ''),
        );
      }
    }
  }, [postalCode]);

  useEffect(() => {
    if (car === '123456789') {
      setShowInvalidCar(true);
    }

    if (showInvalidCar) {
      setShowInvalidCar(false);
    }
  }, [car]);

  useEffect(() => {
    if (location.state?.propertyType) {
      const isUrbanTemp = location.state?.propertyType?.URBAN || false;

      setValue(
        'propertyData.type',
        isUrbanTemp ? typeOptions[1] : typeOptions[0],
      );
      return setIsUrban(isUrbanTemp);
    }
    if (typeof getValues('propertyData.type') === 'string') {
      return setIsUrban(
        getValues('propertyData.type') === typeOptions[1].value,
      );
    }
    return setIsUrban(
      getValues('propertyData.type')?.value === typeOptions[1].value,
    );
  }, [
    getValues,
    location.state,
    location.state?.propertyType?.URBAN,
    setValue,
    typeOptions,
  ]);

  const { isLoading } = useQuery<
    IPaginate<InstitutionProps>,
    AxiosError<ResponseErrors>,
    IPaginate<InstitutionProps>
  >(
    ['getAllInstitutions'],
    () => getAllInstitutions({ limit: 999, offset: 0, is_active: true }),
    {
      onSuccess: (data) => {
        setInstitutions(
          data?.results?.map((institution: InstitutionProps) => {
            return {
              ...institution,
              label: institution.label,
              value: institution.id,
            };
          }),
        );
      },
      onError: (error) => toast.error(parseErrors(error)),
      onSettled: () => {},
      refetchOnMount: 'always',
    },
  );

  useEffect(() => {
    // if (!getValues('propertyData.type')) {
    //   setValue('propertyData.type', isUrban ? typeOptions[1] : typeOptions[0]);
    // }

    setDefaultSelectValues(
      'propertyData.institution',
      institutions as FormSelectOption[],
      getValues,
      setValue,
    );

    setDefaultSelectValues(
      'propertyData.type',
      typeOptions,
      getValues,
      setValue,
    );

    setDefaultSelectValues(
      'propertyData.size',
      sizeOptions,
      getValues,
      setValue,
    );
  }, [getValues, institutions, setValue]);

  return (
    <>
      {isLoading && <LoadingModal />}
      <Grid
        width="100%"
        gridTemplateRows={{
          xxsm: 'repeat(12, 1fr)',
          xsm: 'repeat(12, 1fr)',
          md: 'repeat(5, 1fr)',
        }}
        gridTemplateColumns="repeat(4, 1fr)"
        gridRowGap="0.5rem"
        mt="2rem"
      >
        <Toast show={showInvalidCar} duration="9s">
          <Div
            height="100%"
            width="80px"
            px="0.5rem"
            bg="white"
            borderTopLeftRadius="0.5rem"
            borderBottomLeftRadius="0.5rem"
          >
            <Img src="/icons/attention_icon.svg" width="100%" height="100%" />
          </Div>
          <Text px="0.5rem">O CAR informado não pôde ser validado</Text>
        </Toast>

        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '1 / span 4',
          }}
          marginBottom="1rem"
          display={isUrban && !isDisabled ? 'none' : 'initial'}
        >
          {isUrban ? (
            <MaskedInput
              label="CAE"
              register={register}
              validationName="propertyData.cae_number"
              mask={/[0-9]/}
              errors={methods.formState.errors?.propertyData?.cae_number}
              disabled={isDisabled}
            />
          ) : (
            <MaskedInput
              label="CAR"
              register={register}
              validationName="propertyData.car_number"
              mask={/[0-9]/}
              errors={methods.formState.errors?.propertyData?.car_number}
              disabled={isUrban || isDisabled}
            />
          )}
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '1 / span 3',
          }}
        >
          <FormReactSelect
            control={methods.control}
            label="Porte"
            validationName="propertyData.size"
            errors={methods.formState.errors?.propertyData?.size}
            options={sizeOptions}
            disabled={isDisabled}
            selectStyles={{
              control: (baseStyles) => ({
                ...baseStyles,
                borderColor: '#DCDCDC !important',
                outline: 'none',
                borderRadius: '0.6rem',
                height: '3rem',
              }),
              container: (baseStyles) => ({
                ...baseStyles,
                outline: 'none',
              }),
            }}
          ></FormReactSelect>
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '4 / span 1',
          }}
        >
          <FormReactSelect
            control={methods.control}
            label="Tipo"
            validationName="propertyData.type"
            errors={methods.formState.errors?.propertyData?.type}
            options={typeOptions}
            defaultValue={isUrban ? typeOptions[1] : typeOptions[0]}
            disabled={true}
            selectStyles={{
              control: (baseStyles) => ({
                ...baseStyles,
                borderColor: '#DCDCDC !important',
                outline: 'none',
                borderRadius: '0.6rem',
                height: '3rem',
              }),
              container: (baseStyles) => ({
                ...baseStyles,
                outline: 'none',
              }),
            }}
          ></FormReactSelect>
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '1 / span 2',
          }}
        >
          <FormInput
            label="Nome da Propriedade"
            register={register}
            validationName="propertyData.name"
            errors={methods.formState.errors?.propertyData?.name}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '3 / span 1',
          }}
        >
          <MaskedInput
            label="Celular"
            register={register}
            validationName="propertyData.mobile_number"
            errors={methods.formState.errors?.propertyData?.mobile_number}
            mask={'(00) 00000-0000'}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '4 / span 1',
          }}
        >
          <FormReactSelect
            control={methods.control}
            label="Instituição"
            validationName="propertyData.institution"
            errors={methods.formState.errors?.propertyData?.institution}
            options={institutions as ISelectOption[]}
            disabled={isDisabled}
            selectStyles={{
              control: (baseStyles) => ({
                ...baseStyles,
                borderColor: '#DCDCDC !important',
                outline: 'none',
                borderRadius: '0.6rem',
                height: '3rem',
              }),
              container: (baseStyles) => ({
                ...baseStyles,
                outline: 'none',
              }),
            }}
          ></FormReactSelect>
        </Div>

        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '1 / span 1',
          }}
        >
          <MaskedInput
            label="CEP"
            register={register}
            validationName="propertyData.postal_code"
            errors={methods.formState.errors?.propertyData?.postal_code}
            mask="00000-000"
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '2 / span 2',
          }}
        >
          <FormInput
            label="Endereço"
            register={register}
            validationName="propertyData.address"
            errors={methods.formState.errors?.propertyData?.address}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '4 / span 1',
          }}
        >
          <FormInput
            label="Número"
            register={register}
            validationName="propertyData.number"
            errors={methods.formState.errors?.propertyData?.number}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '1 / span 1',
          }}
        >
          <FormInput
            label="Bairro"
            register={register}
            validationName="propertyData.neighborhood"
            errors={methods.formState.errors?.propertyData?.neighborhood}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '2 / span 1',
          }}
        >
          <FormInput
            label="Complemento"
            register={register}
            validationName="propertyData.complement"
            errors={methods.formState.errors?.propertyData?.complement}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '3 / span 1',
          }}
        >
          <FormInput
            label="Estado"
            register={register}
            validationName="propertyData.state"
            errors={methods.formState.errors?.propertyData?.state}
            disabled={true}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            md: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            md: '4 / span 1',
          }}
        >
          <FormInput
            label="Cidade"
            register={register}
            validationName="propertyData.city"
            errors={methods.formState.errors?.propertyData?.city}
            disabled={isDisabled}
          />
        </Div>
      </Grid>
    </>
  );
};

export default PropertyData;
