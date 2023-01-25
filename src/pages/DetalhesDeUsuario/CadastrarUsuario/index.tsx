/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useRef, useState } from 'react';
import Div from '../../../components/styled/Containers/Div';
import Text from '../../../components/styled/Texts/Text';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
import Button from '../../../components/Buttons/DefaultButton';
import Label from '../../../components/styled/Containers/Labels/index';
import { Link } from 'react-router-dom';
// import InputSelect from '../../../components/styled/Inputs/InputSelect/InputSelect';
// import picIcon from '../../../images/Icons/pickIcon.svg';

import { AxiosError } from 'axios';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
// import SearchBar from 'components/SearchBar';
// import Img from 'components/styled/Images/Img';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import { unmaskValue } from 'utils/mask';
import { useNavigate } from 'react-router-dom';
import FlexGap from '../../../components/styled/Containers/FlexGap';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import { newUser } from 'services/http/user';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import User from 'types/User';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import FormSelect, { FormSelectOption } from 'components/Selects/FormSelect';
import {
  ISupportTableQuery,
  getSupportTable,
} from 'services/http/supportTable';
import { ISupportTable } from 'types/SupportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import Switch from 'react-switch';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import { IPermissions } from 'types/Permissions';
import {
  getAllInstitutions,
  getAllInstitutions2,
} from 'services/http/institution';
import { InstitutionProps } from 'types/Institution';
import { IPaginate } from 'types/Pagination';

interface IUserForm {
  name: string;
  rg: string;
  cpfCnpj: string;
  birthDate: string;
  phone: string;
  email: string;
  password: string;
  user: string;
  registration: string;

  // position: FormSelectOption;
  position: {
    active: boolean;
    creation_date: string;
    date_validity: string;
    id: string;
    modified_date: string;
    name: string;
    type: string;
    validity: number;
  };

  // role: FormSelectOption;
  function: {
    active: boolean;
    creation_date: string;
    date_validity: string;
    id: string;
    modified_date: string;
    name: string;
    type: string;
    validity: number;
  };

  institution: string;
  organizationUnit: string;
  firstPeriod: string;
  finalPeriod: string;

  permissions: IPermissions;
  is_active: boolean;
}

const CadastrarUsuario = () => {
  const navigate = useNavigate();

  const positions = useRef<Array<FormSelectOption>>([]);
  // const institutions = useRef<Array<FormSelectOption | InstitutionProps>>([]);
  const institutions = useRef<Array<InstitutionProps>>([]);
  const functions = useRef<Array<FormSelectOption>>([]);

  const [optionsTeste, setOptionsTeste] = useState({});

  const MySwal = withReactContent(Swal);

  // const [checked, setChecked] = useState(true);

  // const handleChange = (
  //   nextChecked: boolean | ((prevState: boolean) => boolean),
  // ) => {
  //   setChecked(nextChecked);
  // };

  const supportTableQueryPosition: ISupportTableQuery = {
    type: SupportTableEnum.Cargo,
    active: true,
  };

  // const supportTableQueryInstitution: ISupportTableQuery = {
  //   type: SupportTableEnum.Instituicao,
  //   active: true,
  // };

  const supportTableQueryFunction: ISupportTableQuery = {
    type: SupportTableEnum.Funcao,
    active: true,
  };

  const { mutate: createUserMutation } = useMutation<
    Partial<User>,
    AxiosError<ResponseErrors>,
    Partial<User>
  >((user) => newUser(user), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Cadastro realizado com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate('/UsuariosCadastrados');
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const { data: institutionData, refetch } = useQuery<
    IPaginate<InstitutionProps>,
    AxiosError<ResponseErrors>,
    IPaginate<InstitutionProps>
  >(
    ['getAllInstitutions'],
    () => getAllInstitutions({ limit: 999, offset: 0 }),
    {
      // onSuccess: () => {
      //   setOptionsTeste(
      //     institutionData?.results.map((institution) => {
      //       return {
      //         ...institution,
      //         label: institution?.corporate_name,
      //       };
      //     }),
      //   );
      // },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  // const { data: institutionData, refetch } = useQuery<
  //   InstitutionProps[],
  //   AxiosError<ResponseErrors>,
  //   InstitutionProps[]
  // >(['getAllInstitutions'], () => getAllInstitutions2(), {
  //   onSuccess: (data) => {
  //     data.forEach((institution: InstitutionProps) =>
  //       institutions.current.push({
  //         id: institution.id,
  //         corporate_name: institution.corporate_name,
  //         creation_date: institution.creation_date,
  //         modified_date: institution.modified_date,
  //         cnpj: institution.cnpj,
  //         responsible: institution.responsible,
  //         mobile_number: institution.mobile_number,
  //         postal_code: institution.postal_code,
  //         address: institution.address,
  //         number: institution.number,
  //         neighborhood: institution.neighborhood,
  //         complement: institution.complement,
  //         state: institution.state,
  //         city: institution.city,
  //         is_active: institution.is_active,
  //       }),
  //     );
  //   },
  //   onError: (error) => toast.error(parseErrors(error)),
  //   refetchOnMount: 'always',
  // });

  console.log(institutions);

  // institutionData?.results?.map((institutionTeste) => {
  //   const institutionLabel = institutionTeste.corporate_name;
  //   return institutionLabel;
  // });

  const rules = yup.object().shape({
    name: yup.string().required('Campo obrigatório.'),
    rg: yup.string().required('Campo obrigatório.'),
    cpfCnpj: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'is-cpfCnpj',
        'Digite um CPF ou CNPJ válido',
        (value) => validateCPF(value || '') || validateCNPJ(value || ''),
      ),
    birthDate: yup.string().required('Campo obrigatório.'),
    phone: yup.string().required('Campo obrigatório.'),
    email: yup
      .string()
      .email('Digite um Email válido')
      .required('Campo obrigatório.'),
    password: yup.string().required('Campo obrigatório.'),
    user: yup.string().required('Campo obrigatório.'),
    registration: yup.string().required('Campo obrigatório.'),
    position: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    institution: yup.string().required('Campo obrigatório.'),
    // institution: yup.object().test({
    //   message: 'Ao menos uma opção precisa ser escolhida',
    //   test: (value) => !!value,
    // }),
    organizationUnit: yup.string().required('Campo obrigatório.'),
    function: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    firstPeriod: yup.string().required('Campo obrigatório.'),
    finalPeriod: yup.string().required('Campo obrigatório.'),

    permissions: yup.object().required('Campo obrigatório.'),
    is_active: yup.object().required('Campo obrigatório.'),
  });

  const methods = useForm<IUserForm>({
    resolver: yupResolver(rules),
  });

  const handleLogin = async (data: IUserForm) => {
    const cnpjCpfUnmasked = unmaskValue(data.cpfCnpj);
    const rgUnmasked = unmaskValue(data.rg);
    const numberUnmasked = unmaskValue(data.phone);

    const dataCreation = {
      username: cnpjCpfUnmasked,
      password: data.password,
      name: data.name,
      email: data.email,
      identity_document: rgUnmasked,
      birth_date: data.birthDate,
      mobile_number: numberUnmasked,
      registration: data.registration,
      position: data.position,
      institution: data.institution,
      organizationUnit: data.organizationUnit,
      function: data.function,
      firstPeriod: data.firstPeriod,
      finalPeriod: data.finalPeriod,
      is_superuser: data.user === 'superuser',
      is_active: data.is_active,
    };

    createUserMutation(dataCreation);
  };

  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['supportTablePosition'],
    () => getSupportTable(supportTableQueryPosition),
    {
      onSuccess: (data) => {
        data.forEach((position: any) => {
          positions.current.push({
            id: position.id,
            label: position.name,
          });
        });
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  // useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
  //   ['supportTableInstitution'],
  //   () => getSupportTable(supportTableQueryInstitution),
  //   {
  //     onSuccess: (data) => {
  //       data.forEach((institution: any) => {
  //         institutions.current.push({
  //           id: institution.id,
  //           label: institution.name,
  //         });
  //       });
  //     },
  //     onError: (error) => toast.error(error.message),
  //     refetchOnMount: 'always',
  //   },
  // );

  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['supportTableFunction'],
    () => getSupportTable(supportTableQueryFunction),
    {
      onSuccess: (data) => {
        data.forEach((role: any) => {
          functions.current.push({
            id: role.id,
            label: role.name,
          });
        });
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  const permissions = methods.watch('permissions');

  const checked = methods.watch('is_active');

  return (
    <Flex
      width="100%"
      overflowX="hidden"
      alignItems="center"
      flexDirection="column"
      justifyContent="center"
      px={{
        xxsm: '0rem',
        xsm: '0rem',
        md: '5rem',
      }}
    >
      <Flex
        width="100%"
        my="2rem"
        mb="3rem"
        justifyContent="center"
        alignContent="center"
        alignSelf="center"
        flexDirection={{
          xxsm: 'column',
          xsm: 'column',
          md: 'row',
        }}
        alignItems="center"
      >
        <Text
          as="h1"
          color="green-primary-700"
          fontSize={{
            xxsm: '1rem',
            xsm: '1.2rem',
            sm: '1.7rem',
            lg: '2rem',
          }}
          textAlign="center"
        >
          Cadastro de Usuário
        </Text>
        {/* <Div
            display={{ lg: 'flex', xsm: 'none', sm: 'none' }}
            mt={{ xsm: '1rem', md: '0rem' }}
          >
            <SearchBar
              handleSearch={handleSearchTerm}
              activeOnMobile={setShowSearchBarInMobile}
              isActiveOnMobile={showSearchBarInMobile}
            />
          </Div> */}
      </Flex>
      <form onSubmit={methods.handleSubmit(handleLogin)} className="form">
        <FlexGap
          width="100%"
          maxWidth="90rem"
          flexWrap={{
            xxsm: 'wrap',
            xsm: 'wrap',
            sm: 'wrap',
            md: 'wrap',
            lg: 'nowrap',
          }}
          justifyContent="space-between"
        >
          <Div width="100%" display="inline-block">
            <Grid
              gridTemplateColumns={{
                lg: '66.6% 33.3%',
              }}
            >
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Nome Completo
                </Text>
                <FormInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="name"
                  errors={methods.formState.errors?.name}
                />
              </Label>
              <Label>
                <Text
                  width={{ xsm: '5rem', sm: '11rem', md: '11rem' }}
                  fontSize="0.9rem"
                  fontWeight="600"
                  color="#353D49"
                >
                  Data de Nascimento
                </Text>
                <FormInput
                  type="date"
                  fontSize={{ xsm: '1rem', lg: '1rem' }}
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="birthDate"
                  errors={methods.formState.errors?.birthDate}
                />
              </Label>
            </Grid>
            <Grid gridTemplateColumns={{ lg: '33.3% 33.3% 33.3%' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  RG/SSP
                </Text>
                <MaskedInput
                  label=""
                  register={methods.register}
                  validationName="rg"
                  errors={methods.formState.errors?.rg}
                  mask={'00.000.000-0'}
                  type="text"
                  width="100%"
                />
              </Label>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  CNPJ/CPF
                </Text>
                <MaskedInput
                  type="text"
                  width="100%"
                  label={''}
                  register={methods.register}
                  validationName="cpfCnpj"
                  errors={methods.formState.errors?.cpfCnpj}
                  mask={[
                    { mask: '000.000.000-00' },
                    { mask: '00.000.000/0000-00' },
                  ]}
                />
              </Label>
              <Label>
                <Text
                  fontSize="0.9rem"
                  fontWeight="600"
                  color="#353D49"
                  mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                >
                  Celular
                </Text>
                <MaskedInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="phone"
                  errors={methods.formState.errors?.phone}
                  mask={'(00) 00000-0000'}
                />
              </Label>
            </Grid>
            <Grid gridTemplateColumns={{ lg: '66.6% 33.3%' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  E-mail
                </Text>
                <FormInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="email"
                  errors={methods.formState.errors?.email}
                />
              </Label>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Senha
                </Text>
                <FormInput
                  type="password"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="password"
                  errors={methods.formState.errors?.password}
                />
              </Label>
            </Grid>
            <Grid gridTemplateColumns="100%">
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Usuário
                </Text>
                <FormInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="user"
                  errors={methods.formState.errors?.user}
                />
              </Label>
            </Grid>

            <Grid gridTemplateColumns={{ lg: '33.3% 33.3% 33.3%' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Matrícula
                </Text>
                <FormInput
                  type="text"
                  label=""
                  register={methods.register}
                  validationName="registration"
                  errors={methods.formState.errors?.registration}
                  width="100%"
                />
              </Label>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Cargo
                </Text>
                <FormSelect
                  label=""
                  options={positions.current}
                  formContext={methods}
                  validationName="position"
                  errors={methods.formState.errors?.position}
                />
              </Label>
              <Label>
                <Text
                  fontSize="0.9rem"
                  fontWeight="600"
                  color="#353D49"
                  mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                >
                  Instituição
                </Text>
                {/* <FormInput
                  type="text"
                  label=""
                  register={methods.register}
                  validationName="institution"
                  errors={methods.formState.errors?.institution}
                  width="100%"
                /> */}
                <FormSelect
                  label=""
                  // options={institutions.current}
                  options={optionsTeste as FormSelectOption[]}
                  formContext={methods}
                  validationName="institution"
                  errors={methods.formState.errors?.institution}
                />
              </Label>
            </Grid>
            <Grid gridTemplateColumns={{ lg: '66.6% 33.3%' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Unidade Organizacional
                </Text>
                <FormInput
                  type="text"
                  width="100%"
                  label=""
                  register={methods.register}
                  validationName="organizationUnit"
                  errors={methods.formState.errors?.organizationUnit}
                />
              </Label>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Função
                </Text>
                <FormSelect
                  label=""
                  options={functions.current}
                  formContext={methods}
                  validationName="function"
                  errors={methods.formState.errors?.function}
                />
              </Label>
            </Grid>
            <Grid gridTemplateColumns={{ lg: '33.3% 33.3% 33.3%' }}>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Período Inicial
                </Text>
                <FormInput
                  type="date"
                  label=""
                  register={methods.register}
                  validationName="firstPeriod"
                  errors={methods.formState.errors?.firstPeriod}
                  width="100%"
                />
              </Label>
              <Label>
                <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                  Período Final
                </Text>
                <FormInput
                  type="date"
                  width="100%"
                  label={''}
                  register={methods.register}
                  validationName="finalPeriod"
                  errors={methods.formState.errors?.finalPeriod}
                />
              </Label>
              <Flex alignItems="center" mt="1rem" ml="1rem">
                {/* <Switch
                  onChange={handleChange}
                  checked={checked}
                  className="react-switch"
                /> */}
                <Controller
                  name="is_active"
                  control={methods.control}
                  defaultValue={false}
                  render={({ field: { onChange, value } }) => (
                    <Switch
                      onChange={onChange}
                      checked={value}
                      className="react-switch"
                    />
                  )}
                />
                <label>
                  <Text
                    fontSize="0.9rem"
                    fontWeight="600"
                    color="#353D49"
                    ml="1rem"
                  >
                    {checked ? 'Ativado' : 'Desativado'}
                  </Text>
                </label>
              </Flex>
            </Grid>
          </Div>

          <Flex
            width="100%"
            maxWidth="30rem"
            justifyContent="center"
            alignItems="center"
          >
            <Div className="bordaPerfil">
              <Text
                as="span"
                fontSize="0.9rem"
                fontWeight="600"
                color="#353D49"
                marginLeft="4%"
                marginTop="2%"
                className="textPerfil"
              >
                Perfil do usuário
              </Text>
              <Grid gridTemplateColumns="130%">
                <Div>
                  <Label>
                    <DefaultButton
                      className={
                        permissions?.superUser
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="superUser"
                      value="Administrador"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      height="85px"
                      border="0"
                      borderRadius="8px"
                      onClick={() =>
                        methods.setValue('permissions', {
                          ...permissions,
                          superUser: !permissions?.superUser,
                        })
                      }
                    >
                      Administrador
                    </DefaultButton>
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <DefaultButton
                      className={
                        permissions?.clerk
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="clerk"
                      value="Atendente"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      height="85px"
                      border="0"
                      borderRadius="8px"
                      box-sizing="border-box"
                      onClick={() =>
                        methods.setValue('permissions', {
                          ...permissions,
                          clerk: !permissions?.clerk,
                        })
                      }
                    >
                      Atendente
                    </DefaultButton>
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <DefaultButton
                      className={
                        permissions?.user
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="user"
                      value="Usuário"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      height="85px"
                      border="0"
                      borderRadius="8px"
                      onClick={() =>
                        methods.setValue('permissions', {
                          ...permissions,
                          user: !permissions?.user,
                        })
                      }
                    >
                      Usuário
                    </DefaultButton>
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <DefaultButton
                      className={
                        permissions?.technician
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="technician"
                      value="Técnico"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      height="85px"
                      border="0"
                      borderRadius="8px"
                      onClick={() =>
                        methods.setValue('permissions', {
                          ...permissions,
                          technician: !permissions?.technician,
                        })
                      }
                    >
                      Técnico
                    </DefaultButton>
                  </Label>
                </Div>
              </Grid>
            </Div>
          </Flex>
        </FlexGap>
        <Flex
          width="100%"
          alignItems="center"
          justifyContent="center"
          flexWrap={{
            xxsm: 'wrap',
            xsm: 'wrap',
            sm: 'wrap',
            md: 'wrap',
            lg: 'nowrap',
          }}
          marginTop="1%"
          mb="1rem"
        >
          <Link to="/UsuariosCadastrados">
            <DefaultButtonBlack
              mt="2rem"
              mb="1.5rem"
              type="button"
              width={{
                xxsm: '10rem',
                xsm: '10rem',
                sm: '10rem',
                md: '12rem',
                lg: '15rem',
              }}
              name="cadastrarUsuario"
              color="dark-primary-900"
            >
              DESCARTAR
            </DefaultButtonBlack>
          </Link>
          <Button
            type="submit"
            ml={{ lg: '15px', xsm: '0px' }}
            mt="2rem"
            mb="1.5rem"
            backgroundColor="blue-positive"
            width={{
              xxsm: '10rem',
              xsm: '10rem',
              sm: '10rem',
              md: '12rem',
              lg: '15rem',
            }}
            name="cadastrarUsuario"
            color="dark-primary-900"
          >
            SALVAR
          </Button>
        </Flex>
      </form>
    </Flex>
  );
};

export default CadastrarUsuario;
