import { FormProvider, useForm } from 'react-hook-form';
import Flex from 'components/styled/Containers/Flex';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import Text from 'components/styled/Texts/Text';
import Label from 'components/styled/Containers/Labels';
import Img from 'components/styled/Images/Img';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { CELLPHONE_MASK } from 'utils/constants';
import { unmaskValue } from 'utils/mask';
import {
  changePassword,
  IChangePasswordBody,
  IUserPut,
} from 'services/http/user';
import User from 'types/User';
import { useEffect, useState } from 'react';
import { validateCNPJ, validateCPF } from 'validations-br';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

export interface UserData {
  name: string;
  cpfCnpj: string;
  identity_document: string;
  birth_date: string;
  mobile_number: string;
  email: string;
}

interface IPasswordForm {
  old_password: string;
  new_password1: string;
  new_password2: string;
}

interface Props {
  userData: User;
  onSubmit: (cpf: string, userPutData: IUserPut) => Promise<void>;
}

const UserForm = ({ userData, onSubmit }: Props) => {
  const navigate = useNavigate();

  const MySwal = withReactContent(Swal);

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
  });

  const passwordRules = yup.object().shape({
    old_password: yup.string().required('Campo obrigatório.'),
    new_password1: yup
      .string()
      .required('Campo obrigatório.')
      .min(8, 'A senha deve ter no mínimo 8 caracteres')
      .matches(/[a-z]/, 'A senha deve conter pelo menos uma letra minúscula')
      .matches(/[A-Z]/, 'A senha deve conter pelo menos uma letra maiúscula')
      .matches(/\d/, 'A senha deve conter pelo menos um número')
      .matches(
        /[^a-zA-Z\d]/,
        'A senha deve conter pelo menos um caractere especial',
      ),
    new_password2: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'are-passwords-equal',
        'As senhas devem ser iguais!',
        (value, { parent }) => {
          return value === parent?.new_password1;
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

  const { handleSubmit } = methods;

  useEffect(() => {
    methods.reset();
  }, [methods]);

  const { mutate } = useMutation<
    IChangePasswordBody,
    AxiosError<ResponseErrors>,
    IChangePasswordBody
  >((mutation) => changePassword(mutation), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Senha redefinida com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          setShowModal(false);
          navigate('/profile');
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const submitFormData = (data: UserData) => {
    try {
      const formattedDataForPut: IUserPut = {
        name: data.name,
        email: data.email,
        identity_document: data.identity_document,
        birth_date: data.birth_date,
        mobile_number: unmaskValue(data.mobile_number),
        username: data.cpfCnpj,
      };

      onSubmit(userData.username, formattedDataForPut);
    } catch (error) {
      //
    }
  };

  const changePasswordSubmit = (data: IChangePasswordBody) => {
    const formattedDataForApi = {
      old_password: data.old_password,
      new_password1: data.new_password1,
      new_password2: data.new_password2,
    };

    mutate(formattedDataForApi);
  };

  const openModal = () => {
    setTimeout(() => {
      setShowModal((prev) => !prev);
    }, 100);
  };

  return (
    <>
      {showModal ? (
        <form onSubmit={passwordMethods.handleSubmit(changePasswordSubmit)}>
          <Div
            position="fixed"
            top="0"
            left="0"
            width="100vw"
            height="100vh"
            backgroundColor="#000"
            opacity="0.5"
            zIndex="999"
          ></Div>

          <Flex
            justifyContent="center"
            alignItems="center"
            width={{
              xxsm: '16rem',
              xsm: '19rem',
              md: '22rem',
              lg: '25rem',
            }}
            position="absolute"
            top="50%"
            left="50%"
            transform="translate(-50%, -50%)"
            background="#FFFFFF"
            borderRadius="0.5rem"
            className="shadow"
            backgroundColor="#fff"
            zIndex="999"
            mt={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '2rem',
              lg: '2rem',
              xl: '2rem',
              '2xl': '5rem',
            }}
          >
            <Div
              py="0.75rem"
              position="absolute"
              right="3%"
              top="0%"
              onClick={openModal}
              cursor="pointer"
            >
              <img src={'/icons/x.png'} height="10px" alt="close" />
            </Div>
            <Flex
              width="100%"
              height="100%"
              py="1rem"
              px="1rem"
              flexDirection="column"
              justifyContent="center"
              style={{ rowGap: '1rem' }}
            >
              <Flex
                justifyContent="center"
                alignItems="center"
                flexDirection="column"
                style={{ rowGap: '2rem' }}
                mt="2rem"
              >
                <Img src="/icons/key_icon.svg" />

                <Text fontWeight="700" color="#353D49">
                  Digite sua nova senha
                </Text>
              </Flex>

              <Flex justifyContent="center" flexDirection="column">
                <Label>
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    Senha antiga
                  </Text>
                  <FormInput
                    type="password"
                    label=""
                    width="100%"
                    register={passwordMethods.register}
                    validationName="old_password"
                    errors={passwordMethods.formState.errors?.old_password}
                  />
                </Label>
                <Label>
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    Nova Senha
                  </Text>
                  <FormInput
                    type="password"
                    label=""
                    width="100%"
                    register={passwordMethods.register}
                    validationName="new_password1"
                    errors={passwordMethods.formState.errors?.new_password1}
                  />
                </Label>
                <Label>
                  <Text
                    fontSize="15px"
                    as="h1"
                    fontWeight="500"
                    color="#353D49"
                  >
                    Confirme sua nova senha
                  </Text>
                  <FormInput
                    type="password"
                    label=""
                    width="100%"
                    register={passwordMethods.register}
                    validationName="new_password2"
                    errors={passwordMethods.formState.errors?.new_password2}
                  />
                </Label>
              </Flex>

              <Flex justifyContent="center" alignItems="center" py="2rem">
                <DefaultButton
                  type="submit"
                  width="15rem"
                  height="2.5rem"
                  bg="green-primary-600"
                  borderRadius="2rem"
                  border="0px"
                  color="white"
                  fontSize={{
                    xsm: '0.75rem',
                    sm: '0.75rem',
                    md: '0.9rem',
                  }}
                  mt="1rem"
                  cursor="pointer"
                  letterSpacing="0.25rem"
                  padding="0.5rem"
                  fontWeight="100"
                >
                  Confirmar Senha
                </DefaultButton>
              </Flex>
            </Flex>
          </Flex>
        </form>
      ) : null}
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
    </>
  );
};

export default UserForm;
