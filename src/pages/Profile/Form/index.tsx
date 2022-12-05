import React from 'react';
import DefaultButton from '../../../components/styled/Buttons/DefaultButton';
import FormInput from '../../../components/Inputs/FormInput';
import { FormProvider, useForm } from 'react-hook-form';
import Div from '../../../components/styled/Containers/Div';
import Grid from '../../../components/styled/Containers/Grid';
import Text from '../../../components/styled/Texts/Text';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Flex from '../../../components/styled/Containers/Flex';

export interface UserData {
  name: string;
  cpf: string;
  rg: string;
  birthDate: string;
  cellphone: string;
  email: string;
  password: string;
}

interface Props {
  userData: UserData;
}

const UserForm = ({ userData }: Props) => {
  const rules = yup.object().shape({
    name: yup.string().required('Campo obrigatorio.'),
    cpf: yup.string().required('Campo obrigatorio.'),
    rg: yup.string().required('Campo obrigatorio.'),
    birthDate: yup.string().required('Campo obrigatorio.'),
    cellphone: yup.string().required('Campo obrigatorio.'),
    email: yup.string().required('Campo obrigatorio.'),
    password: yup.string().required('Campo obrigatorio.'),
  });

  const methods = useForm<UserData>({
    resolver: yupResolver(rules),
  });

  const { handleSubmit } = methods;

  const submitFormData = (data: UserData) => {
    try {
      console.log(data);
      console.log(userData);
      // Request to the backend
    } catch (error) {
      //
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(submitFormData)}>
        <Grid
          gridTemplateColumns="repeat(3, 1fr)"
          gridTemplateRows={{
            xsm: 'repeat(7, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
          gridColumnGap="0.5rem"
          mt="1.5rem"
        >
          <Div
            as="label"
            gridColumn={{
              xsm: '1 / span 3',
              md: '1 / span 3',
            }}
          >
            <FormInput
              label="Nome"
              register={methods.register}
              validationName="name"
              errors={methods.formState.errors?.name}
            />
          </Div>
          <Div
            as="label"
            gridColumn={{
              xsm: '1 / span 3',
              md: '1 / span 1',
            }}
          >
            <FormInput
              label="CPF"
              register={methods.register}
              validationName="cpf"
              errors={methods.formState.errors?.cpf}
            />
          </Div>
          <Div
            as="label"
            gridColumn={{
              xsm: '1 / span 3',
              md: '2 / span 1',
            }}
          >
            <FormInput
              label="RG"
              register={methods.register}
              validationName="rg"
              errors={methods.formState.errors?.rg}
            />
          </Div>
          <Div
            as="label"
            gridColumn={{
              xsm: '1 / span 3',
              md: '3 / span 1',
            }}
          >
            <FormInput
              label="Data de Nascimento"
              register={methods.register}
              validationName="birthDate"
              errors={methods.formState.errors?.birthDate}
            />
          </Div>
          <Div
            as="label"
            gridColumn={{
              xsm: '1 / span 3',
              md: '1 / span 1',
            }}
          >
            <FormInput
              label="Celular"
              register={methods.register}
              validationName="cellphone"
              errors={methods.formState.errors?.cellphone}
            />
          </Div>
          <Div
            as="label"
            gridColumn={{
              xsm: '1 / span 3',
              md: '2 / span 2',
            }}
          >
            <FormInput
              label="Email"
              register={methods.register}
              validationName="email"
              errors={methods.formState.errors?.email}
            />
          </Div>
          <Div
            as="label"
            mt="1rem"
            gridColumn={{
              xsm: '1 / span 3',
              md: '1 / span 2',
            }}
          >
            <FormInput
              label="Senha"
              register={methods.register}
              validationName="password"
              errors={methods.formState.errors?.password}
            />
          </Div>
          <Div
            alignSelf="center"
            justifySelf="center"
            gridColumn={{
              xsm: '1 / span 3',
              md: '3 / span 1',
            }}
            mt={{
              xsm: '1rem',
              md: '1.5rem',
            }}
            cursor="pointer"
          >
            <Text fontWeight="bolder" color="green-primary-700">
              Alterar Senha
            </Text>
          </Div>
        </Grid>
        <Flex
          justifyContent={{
            xsm: 'center',
            md: 'start',
          }}
        >
          <DefaultButton
            width={{
              xsm: '16rem',
              md: '18.5rem',
            }}
            height="2.8rem"
            mt="2rem"
            bg="green-primary-700"
            color="white"
            fontSize={{
              xsm: '1rem',
              md: '1.2rem',
            }}
            border="0px"
            borderRadius="100px"
            cursor="pointer"
            type="submit"
          >
            SALVAR ALTERAÇÕES
          </DefaultButton>
        </Flex>
      </form>
    </FormProvider>
  );
};

export default UserForm;
