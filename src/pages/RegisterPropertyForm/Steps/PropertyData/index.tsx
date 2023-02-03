/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import FormInput from 'components/Inputs/FormInput';
import Toast from 'components/Toast';
import FormSelect, { FormSelectOption } from 'components/Selects/FormSelect';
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

interface Props {
  methods: any;
}

const PropertyData = ({ methods }: Props) => {
  const { register, watch, setValue } = useFormContext();
  const postalCodeLastSearch = useRef<string>('');
  const [showInvalidCar, setShowInvalidCar] = useState<boolean>(false);

  const [institutions, setInstitutions] = useState<
    Array<InstitutionProps | FormSelectOption>
  >([]);

  const location = useLocation();
  const isUrban = location.state?.propertyType?.URBAN || false;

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

  // const { isLoading, isRefetching } =
  // useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
  //   ['supportTable'],
  //   () => getSupportTable(supportTableQuery),
  //   {
  //     onSuccess: (data) => {
  //       data.forEach((instituition: any) => {
  //         instituitions.current.push({
  //           id: instituition.id,
  //           label: instituition.name,
  //         });
  //       });
  //     },
  //     onError: (error) => toast.error(error.message),
  //     refetchOnMount: 'always',
  //   },
  // );

  useQuery<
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
            return { ...institution, label: institution.label };
          }),
        );
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  return (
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
          <Img src="/images/attention_icon.svg" width="100%" height="100%" />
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
      >
        <MaskedInput
          label="CAR"
          register={register}
          validationName="propertyData.car_number"
          mask={/[0-9]/}
          errors={methods.formState.errors?.propertyData?.car_number}
          disabled={isUrban}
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
          md: '1 / span 3',
        }}
      >
        <FormSelect
          label="Porte"
          options={[
            { id: 'P', label: 'Pequeno' },
            { id: 'M', label: 'Médio' },
            { id: 'G', label: 'Grande' },
          ]}
          validationName="propertyData.size"
          formContext={methods}
          errors={methods.formState.errors?.propertyData?.size}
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
        <FormSelect
          label="Tipo"
          options={[
            { id: 'R', label: 'Rural' },
            { id: 'U', label: 'Urbana' },
          ]}
          validationName="propertyData.type"
          formContext={methods}
          errors={methods.formState.errors?.propertyData?.type}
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
          md: '1 / span 2',
        }}
      >
        <FormInput
          label="Nome da Propriedade"
          register={register}
          validationName="propertyData.name"
          errors={methods.formState.errors?.propertyData?.name}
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
          label="Instituição"
          register={register}
          validationName="propertyData.institution"
          errors={methods.formState.errors?.propertyData?.institution}
        />
        {/* <FormSelect
          label="Instituição"
          options={institutions as FormSelectOption[]}
          validationName="propertyData.institution"
          formContext={methods}
          errors={methods.formState.errors?.propertyData?.institution}
        /> */}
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
        />
      </Div>
    </Grid>
  );
};

export default PropertyData;
