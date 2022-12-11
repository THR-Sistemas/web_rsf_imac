import DefaultButton from 'components/styled/Buttons/DefaultButton';
import { FormProvider, useForm } from 'react-hook-form';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import Text from 'components/styled/Texts/Text';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Flex from 'components/styled/Containers/Flex';
import FormInput from 'components/Inputs/FormInput';
import { CELLPHONE_MASK, CPF_MASK } from 'utils/constants';
import { unmaskValue } from 'utils/mask';
import { IUserPut } from 'services/http/user';
import User from 'types/User';
import { useEffect } from 'react';

export interface UserData {
  name: string;
  cpf: string;
  identity_document: string;
  birth_date: string;
  mobile_number: string;
  email: string;
  password: string;
}

interface Props {
  userData: User;
  onSubmit: (cpf: string, userPutData: IUserPut) => Promise<void>;
}

const UserForm = ({ userData, onSubmit }: Props) => {
  console.log('username: ', userData?.username);
  const rules = yup.object().shape({
    name: yup.string().required('Campo obrigatorio.'),
    cpf: yup.string().required('Campo obrigatorio.'),
    identity_document: yup.string().required('Campo obrigatorio.'),
    birth_date: yup.string().required('Campo obrigatorio.'),
    mobile_number: yup.string().required('Campo obrigatorio.'),
    email: yup
      .string()
      .email('Digite um Email válido')
      .required('Campo obrigatorio.'),
    password: yup.string().required('Campo obrigatorio.'),
  });

  const methods = useForm<UserData>({
    resolver: yupResolver(rules),
    defaultValues: {
      name: userData?.name,
      cpf: userData?.username,
      identity_document: userData?.identity_document,
      birth_date: userData?.birth_date,
      email: userData?.email,
      mobile_number: userData?.mobile_number,
    },
  });

  useEffect(() => {
    methods.reset();
  }, [methods]);

  const { handleSubmit } = methods;

  const submitFormData = (data: UserData) => {
    try {
      const formattedDataForPut: IUserPut = {
        name: data.name,
        email: data.email,
        identity_document: data.identity_document,
        birth_date: data.birth_date,
        mobile_number: unmaskValue(data.mobile_number),
      };

      onSubmit(userData.username, formattedDataForPut);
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
              mask={CPF_MASK}
              disabled={true}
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
              validationName="identity_document"
              errors={methods.formState.errors?.identity_document}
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
              validationName="birth_date"
              errors={methods.formState.errors?.birth_date}
              type="date"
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
              validationName="mobile_number"
              errors={methods.formState.errors?.mobile_number}
              mask={CELLPHONE_MASK}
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
