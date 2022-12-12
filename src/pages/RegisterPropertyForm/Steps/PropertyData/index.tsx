import React, { useEffect, useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import FormInput from 'components/Inputs/FormInput';
import FormSelect, { FormSelectOption } from 'components/Selects/FormSelect';
import MaskedInput from 'components/Inputs/MaskedInput';
import { CELLPHONE_MASK, CEP_MASK } from 'utils/constants';
import axios from 'axios';

interface Props {
  methods: any;
}

const PropertyData = ({ methods }: Props) => {
  const { register, watch, setValue } = useFormContext();
  const zipCodeLastSearch = useRef<string>('');

  const instituitions = useRef<Array<FormSelectOption>>([]);

  const zipCode = watch('propertyData.zipCode');

  const token = localStorage.getItem('accessToken');

  const searchAddressByZipCode = (zipCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${zipCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;
          setValue('propertyData.address', logradouro);
          setValue('propertyData.complement', complemento);
          setValue('propertyData.district', bairro);
          setValue('propertyData.city', localidade);
          setValue('propertyData.state', uf);
        });
    } catch (error) {}
  };

  useEffect(() => {
    if (zipCode && zipCode.length === 9) {
      if (zipCode !== zipCodeLastSearch.current) {
        zipCodeLastSearch.current = zipCode;
        searchAddressByZipCode(zipCodeLastSearch.current.replace('-', ''));
      }
    }
  }, [zipCode]);

  useEffect(() => {
    const getInstituitionType = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.REACT_APP_BACKEND_URL}support-table/?type=10`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        data.forEach((instituition: any) => {
          instituitions.current.push({
            id: instituition.id,
            label: instituition.name,
          });
        });
      } catch (error) {}
    };

    getInstituitionType();
  }, []);

  return (
    <Grid
      height="100%"
      width="100%"
      gridTemplateRows="repeat(5, 1fr)"
      gridTemplateColumns="repeat(4, 1fr)"
      mt="1rem"
    >
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 4"
      >
        <MaskedInput
          label="CAR"
          register={register}
          validationName="propertyData.car"
          mask={Number}
          errors={methods.formState.errors?.propertyData?.car}
          disabled={true}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 3"
      >
        <FormInput
          label="Porte"
          register={register}
          validationName="propertyData.postage"
          errors={methods.formState.errors?.propertyData?.postage}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
      >
        <FormSelect
          label="Tipo"
          options={[
            { id: 1, label: 'Rural' },
            { id: 1, label: 'Urbana' },
          ]}
          validationName="propertyData.type"
          formContext={methods}
          errors={methods.formState.errors?.propertyData?.type}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 2"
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
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 1"
      >
        <MaskedInput
          label="Celular"
          register={register}
          validationName="propertyData.cellphone"
          errors={methods.formState.errors?.propertyData?.cellphone}
          mask={CELLPHONE_MASK}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
      >
        <FormSelect
          label="Intituição"
          options={instituitions.current}
          validationName="propertyData.instituition"
          formContext={methods}
          errors={methods.formState.errors?.propertyData?.instituition}
        />
      </Div>

      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 1"
      >
        <MaskedInput
          label="CEP"
          register={register}
          validationName="propertyData.zipCode"
          errors={methods.formState.errors?.propertyData?.zipCode}
          mask={CEP_MASK}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="2 / span 2"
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
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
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
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="1 / span 1"
      >
        <FormInput
          label="Bairro"
          register={register}
          validationName="propertyData.district"
          errors={methods.formState.errors?.propertyData?.district}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="2 / span 1"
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
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 1"
      >
        <FormInput
          label="Estado"
          register={register}
          validationName="propertyData.state"
          errors={methods.formState.errors?.propertyData?.state}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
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
