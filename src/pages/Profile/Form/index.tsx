/* eslint-disable @typescript-eslint/no-unused-vars */
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import { FormProvider, useForm } from 'react-hook-form';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
// import Text from 'components/styled/Texts/Text';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Flex from 'components/styled/Containers/Flex';
import { CELLPHONE_MASK } from 'utils/constants';
import { unmaskValue } from 'utils/mask';
import {
  IRedefinePasswordBody,
  IUserPut,
  redefineUserPassword,
} from 'services/http/user';
import User from 'types/User';
import { useEffect, useState } from 'react';
import { validateCNPJ, validateCPF } from 'validations-br';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import Text from 'components/styled/Texts/Text';
import Button from 'components/styled/Buttons/Button';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';

export interface UserData {
  name: string;
  cpfCnpj: string;
  identity_document: string;
  birth_date: string;
  mobile_number: string;
  email: string;
  // password: string;
}

interface IPasswordForm {
  password: string;
  newPassword: string;
}

interface Props {
  userData: User;
  onSubmit: (cpf: string, userPutData: IUserPut) => Promise<void>;
}

const UserForm = ({ userData, onSubmit }: Props) => {
  const [showModal, setShowModal] = useState<boolean>(false);

  const rules = yup.object().shape({
    name: yup.string().required('Campo obrigatório.'),
    cpfCnpj: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'is-cpfCnpj',
        'Digite um CPF ou CNPJ válido',
        (value) => validateCPF(value || '') || validateCNPJ(value || ''),
      ),
    identity_document: yup.string().required('Campo obrigatório.'),
    birth_date: yup.string().required('Campo obrigatório.'),
    mobile_number: yup.string().required('Campo obrigatório.'),
    email: yup
      .string()
      .email('Digite um Email válido')
      .required('Campo obrigatório.'),
    // password: yup.string().required('Campo obrigatório.'),
  });

  const passwordRules = yup.object().shape({
    password: yup
      .string()
      .required('A senha é obrigatória')
      .min(8, 'A senha deve ter no mínimo 8 caracteres')
      .matches(/[a-z]/, 'A senha deve conter pelo menos uma letra minúscula')
      .matches(/[A-Z]/, 'A senha deve conter pelo menos uma letra maiúscula')
      .matches(/\d/, 'A senha deve conter pelo menos um número')
      .matches(
        /[^a-zA-Z\d]/,
        'A senha deve conter pelo menos um caractere especial',
      ),
    newPassword: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'are-passwords-equal',
        'As senhas devem ser iguais!',
        (value, { parent }) => {
          return value === parent?.password;
        },
      ),
  });

  const methods = useForm<UserData>({
    resolver: yupResolver(rules),
    defaultValues: {
      name: userData?.name,
      cpfCnpj: userData?.username,
      identity_document: userData?.identity_document,
      birth_date: userData?.birth_date,
      email: userData?.email,
      mobile_number: userData?.mobile_number,
    },
  });

  const passwordMethods = useForm<IPasswordForm>({
    resolver: yupResolver(passwordRules),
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

  const changePassword = () => {
    // const formattedDataForApi: IResetPasswordConfirmBody = {
    //   new_password1: data.password,
    //   new_password2: data.newPassword,
    //   uid: uuid!,
    //   token: token!,
    // };
    // mutate(formattedDataForApi);
  };

  const openModal = () => {
    setTimeout(() => {
      setShowModal((prev) => !prev);
    }, 100);
  };

  // useEffect(() => {
  //   if (!userData) return;

  //   // name: userData?.name,
  //   //   cpfCnpj: userData?.username,
  //   //   identity_document: userData?.identity_document,
  //   //   birth_date: userData?.birth_date,
  //   //   email: userData?.email,
  //   //   mobile_number: userData?.mobile_number,

  //   methods.setValue('name', userData?.name);
  //   methods.setValue('cpfCnpj', userData?.username);
  //   methods.setValue('identity_document', userData?.identity_document);
  //   methods.setValue('birth_date', userData?.birth_date);
  //   methods.setValue('email', userData?.email);
  //   methods.setValue('mobile_number', userData?.mobile_number);
  // }, [methods, userData]);

  return (
    <>
      {showModal ? (
        <form onSubmit={passwordMethods.handleSubmit(changePassword)}>
          <Div
            as="label"
            gridColumn={{
              xxsm: '1 / span 3',
              xsm: '1 / span 3',
              md: '1 / span 3',
            }}
            margin="5px"
          >
            <Text fontSize="15px" as="h1" fontWeight="500" color="#353D49">
              Senha
            </Text>
            <FormInput
              type="password"
              label=""
              width={{
                xxsm: '87%',
                xsm: '88%',
                md: '90%',
              }}
              register={passwordMethods.register}
              validationName="password"
              errors={passwordMethods.formState.errors?.password}
            />
          </Div>
          <Div
            as="label"
            gridColumn={{
              xxsm: '1 / span 3',
              xsm: '1 / span 3',
              md: '1 / span 3',
            }}
            margin="5px"
          >
            <Text fontSize="15px" as="h1" fontWeight="500" color="#353D49">
              Confirme sua senha
            </Text>
            <FormInput
              type="password"
              label=""
              width={{
                xxsm: '87%',
                xsm: '88%',
                md: '90%',
              }}
              register={passwordMethods.register}
              validationName="newPassword"
              errors={passwordMethods.formState.errors?.newPassword}
            />
          </Div>
          <Button
            type="submit"
            backgroundColor="green-primary-700"
            width="14rem"
            fontSize="0.9rem"
            mt="1rem"
          >
            CONCLUIR
          </Button>
        </form>
      ) : (
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(submitFormData)}>
            <Grid
              gridTemplateColumns="repeat(3, 1fr)"
              gridTemplateRows={{
                xxsm: 'repeat(7, 5rem)',
                xsm: 'repeat(7, 5rem)',
                md: 'repeat(3, 5rem)',
              }}
              gridColumnGap="0.5rem"
              mt="1.5rem"
            >
              <Div
                as="label"
                gridColumn={{
                  xxsm: '1 / span 3',
                  xsm: '1 / span 3',
                  md: '1 / span 3',
                }}
              >
                <FormInput
                  label="Nome"
                  register={methods.register}
                  validationName="name"
                  errors={methods.formState.errors?.name}
                  errorStyles={{ fontWeight: '400' }}
                />
              </Div>
              <Div
                as="label"
                gridColumn={{
                  xxsm: '1 / span 3',
                  xsm: '1 / span 3',
                  md: '1 / span 1',
                }}
              >
                <MaskedInput
                  label="CPF/CNPJ"
                  register={methods.register}
                  validationName="cpfCnpj"
                  errors={methods.formState.errors?.cpfCnpj}
                  mask={[
                    { mask: '000.000.000-00' },
                    { mask: '00.000.000/0000-00' },
                  ]}
                  disabled={true}
                  errorStyles={{ fontWeight: '400' }}
                />
              </Div>
              <Div
                as="label"
                gridColumn={{
                  xxsm: '1 / span 3',
                  xsm: '1 / span 3',
                  md: '2 / span 1',
                }}
              >
                <FormInput
                  label="RG"
                  register={methods.register}
                  validationName="identity_document"
                  errors={methods.formState.errors?.identity_document}
                  // mask={'00.000.000-0'}
                  errorStyles={{ fontWeight: '400' }}
                />
              </Div>
              <Div
                as="label"
                gridColumn={{
                  xxsm: '1 / span 3',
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
                  errorStyles={{ fontWeight: '400' }}
                />
              </Div>
              <Div
                as="label"
                gridColumn={{
                  xxsm: '1 / span 3',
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
                  errorStyles={{ fontWeight: '400' }}
                />
              </Div>
              <Div
                as="label"
                gridColumn={{
                  xxsm: '1 / span 3',
                  xsm: '1 / span 3',
                  md: '2 / span 2',
                }}
              >
                <FormInput
                  label="E-mail"
                  register={methods.register}
                  validationName="email"
                  errors={methods.formState.errors?.email}
                  errorStyles={{ fontWeight: '400' }}
                />
              </Div>
              {/* <Div
            as="label"
            mt="1rem"
            gridColumn={{
              xxsm: '1 / span 3',
              xsm: '1 / span 3',
              md: '1 / span 2',
            }}
          >
            <FormInput
              label="Senha"
              register={methods.register}
              validationName="password"
              errors={methods.formState.errors?.password}
              errorStyles={{ fontWeight: '400' }}
            />
          </Div> */}
              <Div
                alignSelf="center"
                justifySelf="start"
                gridColumn={{
                  xxsm: '1 / span 1',
                  xsm: '1 / span 1',
                  md: '1 / span 1',
                }}
                mt={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '1.5rem',
                }}
                ml={{
                  xxsm: '0rem',
                  xsm: '0rem',
                  md: '1rem',
                }}
                cursor="pointer"
                onClick={openModal}
              >
                <Text fontWeight="700" color="green-primary-400">
                  Alterar Senha
                </Text>
              </Div>
            </Grid>
            <Flex
              justifyContent={{
                xxsm: 'center',
                xsm: 'center',
                md: 'start',
              }}
            >
              <DefaultButton
                width={{
                  xxsm: '17rem',
                  xsm: '17rem',
                  md: '19rem',
                }}
                height="2.8rem"
                mt="4rem"
                bg="green-primary-700"
                color="white"
                fontSize={{
                  xxsm: '0.75rem',
                  xsm: '0.75rem',
                  sm: '0.75rem',
                  md: '0.9rem',
                }}
                letterSpacing="0.25rem"
                fontWeight="300"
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
      )}
    </>
  );
};

export default UserForm;
