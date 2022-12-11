import React from 'react';
import { useFormContext } from 'react-hook-form';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import FormInput from 'components/Inputs/FormInput';
import FormSelect from 'components/Selects/FormSelect';
import MaskedInput from 'components/Inputs/MaskedInput';
import { CELLPHONE_MASK, CEP_MASK } from 'utils/constants';

interface Props {
  methods: any;
}

const PropertyData = ({ methods }: Props) => {
  const { register } = useFormContext();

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
            { id: 1, label: 'Matheus' },
            { id: 2, label: 'Test2' },
            { id: 3, label: 'Test3' },
            { id: 4, label: 'Test4' },
            { id: 5, label: 'Test5' },
            { id: 6, label: 'Test6' },
            { id: 7, label: 'Test7' },
            { id: 8, label: 'Test8' },
            { id: 9, label: 'Test9' },
            { id: 10, label: 'Test10' },
            { id: 11, label: 'Test11' },
            { id: 12, label: 'Test12' },
            { id: 13, label: 'Test13' },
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
        <FormInput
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
        <FormInput
          label="Instituição"
          register={register}
          validationName="propertyData.instituition"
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
        <FormInput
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
