import React, { useState } from 'react';
import Div from '../../../components/styled/Containers/Div';
import Text from '../../../components/styled/Texts/Text';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
import Button from '../../../components/Buttons/DefaultButton';
import Label from '../../../components/styled/Containers/Labels/index';
import { Link } from 'react-router-dom';
import { AxiosError } from 'axios';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import { unmaskValue } from 'utils/mask';
import { useNavigate } from 'react-router-dom';
import FlexGap from '../../../components/styled/Containers/FlexGap';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import { registerUser } from 'services/http/user';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { IRegisterUser } from 'types/User';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import {
  ISupportTableQuery,
  getSupportTable,
} from 'services/http/supportTable';
import { ISupportTable } from 'types/SupportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import Switch from 'react-switch';
import { IPermissions } from 'types/Permissions';
import { getAllInstitutions } from 'services/http/institution';
import { InstitutionProps } from 'types/Institution';
import { IPaginate } from 'types/Pagination';
import Select from 'react-select';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import { getOrganizationUnits } from 'services/http/organizationUnit';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { ISelectOption } from 'types/Select';

interface IUserForm {
  name: string;
  rg: string;
  cpfCnpj: string;
  birthDate: string;
  phone: string;
  email: string;
  password: string;
  registration: string;

  position: ISupportTable;
  function: ISupportTable;
  institution: InstitutionProps;
  organizationUnit: any;

  first_period: string;
  last_period: string;

  permissions: IPermissions;
  is_active: boolean;
}

const CadastrarUsuario = () => {
  const navigate = useNavigate();

  const [positions, setPositions] = useState<Array<ISelectOption>>([]);
  const [institutions, setInstitutions] = useState<
    Array<InstitutionProps | ISelectOption>
  >([]);
  const [organizationUnits, setOrganizationUnits] = useState<
    Array<IOrganizationUnit | ISelectOption>
  >([]);
  const [functions, setFunctions] = useState<Array<ISelectOption>>([]);

  const MySwal = withReactContent(Swal);

  const supportTableQueryPosition: ISupportTableQuery = {
    type: SupportTableEnum.Cargo,
    active: true,
  };

  const supportTableQueryFunction: ISupportTableQuery = {
    type: SupportTableEnum.Funcao,
    active: true,
  };

  const rules = yup.object().shape({
    name: yup
      .string()
      .matches(/^[a-zA-ZÀ-ÖØ-öø-ÿ ]+$/, 'Por favor, insira um nome válido')
      .required('Campo obrigatório.'),
    rg: yup.string().required('Campo obrigatório.'),
    cpfCnpj: yup
      .string()
      .required('Campo obrigatório.')
      .test(
        'is-cpfCnpj',
        'Digite um CPF ou CNPJ válido',
        (value) => validateCPF(value || '') || validateCNPJ(value || ''),
      ),
    birthDate: yup
      .date()
      .nullable()
      .max(
        new Date(),
        'A data de nascimento deve ser anterior ou igual à data atual',
      )
      .required('Campo obrigatório.'),
    phone: yup.string().required('Campo obrigatório.'),
    email: yup
      .string()
      .email('Digite um Email válido')
      .required('Campo obrigatório.'),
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
    registration: yup.string().when('permissions.collaborator', {
      is: true,
      then: yup.string().required('Campo obrigatório.'),
    }),
    position: yup.object().when('permissions.collaborator', {
      is: true,
      then: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
    }),

    institution: yup.object().when('permissions.collaborator', {
      is: true,
      then: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
    }),
    organizationUnit: yup.array().when('permissions.collaborator', {
      is: true,
      then: yup.array().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
    }),
    function: yup.object().when('permissions.collaborator', {
      is: true,
      then: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
    }),
    first_period: yup
      .string()
      .nullable()
      .when('permissions.collaborator', {
        is: true,
        then: yup.string().required('Campo obrigatório.'),
      }),
    last_period: yup
      .string()
      .nullable()
      .when('permissions.collaborator', {
        is: true,
        then: yup.string().required('Campo obrigatório.'),
      }),

    permissions: yup.object().required('Campo obrigatório.'),
    is_active: yup.boolean().when('permissions.collaborator', {
      is: true,
      then: yup.boolean().required('Campo obrigatório.'),
    }),
  });

  const methods = useForm<IUserForm>({
    resolver: yupResolver(rules),
  });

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
            return {
              ...institution,
              label: institution.label,
              value: institution.id,
            };
          }),
        );
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const institutionId = methods.watch('institution');

  useQuery<
    IPaginate<IOrganizationUnit> | IOrganizationUnit[],
    AxiosError<ResponseErrors>,
    IPaginate<IOrganizationUnit> | IOrganizationUnit[]
  >(
    ['getOrganizationUnits', institutionId],
    () =>
      getOrganizationUnits({
        limit: 999,
        offset: 0,
        institution: institutionId ? institutionId.id : undefined,
      }),
    {
      onSuccess: (data) => {
        setOrganizationUnits(
          (data as IPaginate<IOrganizationUnit>)?.results?.map(
            (organizationUnit) => {
              return {
                value: organizationUnit.id,
                id: organizationUnit.id,
                label: organizationUnit.name,
              };
            },
          ),
        );
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { mutate: createUserMutation } = useMutation<
    Partial<IRegisterUser>,
    AxiosError<ResponseErrors>,
    Partial<IRegisterUser>
  >((user) => registerUser(user), {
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

  const onSubmit = async (data: IUserForm) => {
    const cnpjCpfUnmasked = unmaskValue(data.cpfCnpj);
    const rgUnmasked = unmaskValue(data.rg);
    const numberUnmasked = unmaskValue(data.phone);

    const organizationFormatted = data.organizationUnit
      ? data.organizationUnit.map((org: IOrganizationUnit) => {
          return {
            organization_unit: org.id,
          };
        })
      : undefined;

    const dataCreation = {
      username: cnpjCpfUnmasked,
      password: data.password,
      name: data.name,
      email: data.email,
      identity_document: rgUnmasked,
      birth_date: data.birthDate,
      mobile_number: numberUnmasked,
      registration: data.registration,
      position: data?.position?.id,
      institution: data?.institution?.id,
      user_organization_units: organizationFormatted,
      function: data?.function?.id,

      is_superuser: false,
      is_attendant: data.permissions.attendant,
      is_staff: true,
      is_collaborator: data.permissions.collaborator,
      is_active: data.is_active,

      first_period: data.first_period,
      last_period: data.last_period,
    };

    createUserMutation(dataCreation);
  };

  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['supportTablePosition'],
    () => getSupportTable(supportTableQueryPosition),
    {
      onSuccess: (data) => {
        setPositions(
          data?.map((role) => {
            return { ...role, value: role.id, label: role.name };
          }),
        );
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['supportTableFunction'],
    () => getSupportTable(supportTableQueryFunction),
    {
      onSuccess: (data) => {
        setFunctions(
          data?.map((role) => {
            return { ...role, value: role.id, label: role.name };
          }),
        );
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  const permissions = methods.watch('permissions');
  methods.watch('permissions.collaborator');
  methods.watch('permissions.attendant');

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
      <form onSubmit={methods.handleSubmit(onSubmit)} className="form">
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
                <FormInput
                  label=""
                  register={methods.register}
                  validationName="rg"
                  errors={methods.formState.errors?.rg}
                  // mask="**.***.***-*"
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

            {permissions?.collaborator ? (
              <>
                <Flex
                  justifyContent="center"
                  my="1rem"
                  ml="1rem"
                  style={{ columnGap: '5rem' }}
                  flexDirection={{
                    xxsm: 'column',
                    xsm: 'column',
                    md: 'row',
                  }}
                >
                  <Flex justifyContent="center" alignItems="center">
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

                  <Flex
                    justifyContent="center"
                    alignItems="center"
                    mt={{
                      xxsm: '1rem',
                      xsm: '1rem',
                      md: '0rem',
                    }}
                  >
                    <label>
                      <Text
                        fontSize="0.9rem"
                        fontWeight="600"
                        color="#353D49"
                        mr="1rem"
                      >
                        Colaborador?
                      </Text>
                    </label>

                    <Controller
                      name="permissions.collaborator"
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
                  </Flex>
                </Flex>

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
                    {/* <FormSelect
                      label=""
                      options={positions as FormSelectOption[]}
                      formContext={methods}
                      validationName="position"
                      errors={methods.formState.errors?.position}
                    /> */}

                    <FormReactSelect
                      control={methods.control}
                      label=""
                      validationName="position"
                      errors={methods.formState.errors?.position}
                      options={positions}
                      selectStyles={{
                        control: (baseStyles) => ({
                          ...baseStyles,
                          minHeight: '3rem',
                          border: '1px solid #DCDCDC',
                          borderRadius: '0.6rem',
                          pl: '1rem',
                          fontSize: '1rem',
                        }),
                        container: (baseStyles) => ({
                          ...baseStyles,
                          outline: 'none',
                        }),
                      }}
                    ></FormReactSelect>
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
                    <FormReactSelect
                      control={methods.control}
                      label=""
                      validationName="institution"
                      errors={methods.formState.errors?.institution}
                      options={institutions as ISelectOption[]}
                      selectStyles={{
                        control: (baseStyles) => ({
                          ...baseStyles,
                          minHeight: '3rem',
                          border: '1px solid #DCDCDC',
                          borderRadius: '0.6rem',
                          pl: '1rem',
                          fontSize: '1rem',
                        }),
                        container: (baseStyles) => ({
                          ...baseStyles,
                          outline: 'none',
                        }),
                      }}
                    ></FormReactSelect>
                  </Label>
                </Grid>
                <Grid gridTemplateColumns={{ lg: '66.6% 33.3%' }}>
                  <Label>
                    <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                      Unidade Organizacional
                    </Text>
                    <Controller
                      name="organizationUnit"
                      control={methods.control}
                      render={({ field: { onChange, value } }) => (
                        <Select
                          isDisabled={!institutionId}
                          options={organizationUnits as IOrganizationUnit[]}
                          onChange={onChange}
                          value={value as any}
                          isMulti
                          placeholder="Selecione"
                          className="basic-multi-select"
                          classNamePrefix="select"
                          styles={{
                            control: (baseStyles) => ({
                              ...baseStyles,
                              minHeight: '3rem',
                              border: '1px solid #DCDCDC',
                              borderRadius: '0.6rem',
                              pl: '1rem',
                              fontSize: '1rem',
                            }),
                          }}
                        />
                      )}
                    />

                    <ErrorMessage
                      errors={methods.formState.errors}
                      name="organizationUnit"
                      render={({ message }) => (
                        <Text
                          fontSize="1rem"
                          fontWeight="500"
                          textAlign="left"
                          color="red-negative"
                        >
                          {message}
                        </Text>
                      )}
                    />
                  </Label>
                  <Label>
                    <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                      Função
                    </Text>
                    <FormReactSelect
                      control={methods.control}
                      label=""
                      validationName="function"
                      errors={methods.formState.errors?.function}
                      options={functions}
                      selectStyles={{
                        control: (baseStyles) => ({
                          ...baseStyles,
                          minHeight: '3rem',
                          border: '1px solid #DCDCDC',
                          borderRadius: '0.6rem',
                          pl: '1rem',
                          fontSize: '1rem',
                        }),
                        container: (baseStyles) => ({
                          ...baseStyles,
                          outline: 'none',
                        }),
                      }}
                    ></FormReactSelect>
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
                      validationName="first_period"
                      errors={methods.formState.errors?.first_period}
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
                      validationName="last_period"
                      errors={methods.formState.errors?.last_period}
                    />
                  </Label>

                  <Flex
                    justifyContent={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'start',
                    }}
                    alignItems="center"
                    mt="1rem"
                    ml="1rem"
                  >
                    <label>
                      <Text
                        fontSize="0.9rem"
                        fontWeight="600"
                        color="#353D49"
                        mr={{
                          xxsm: '1.75rem',
                          xsm: '1.75rem',
                          md: '1rem',
                        }}
                      >
                        Atendente?
                      </Text>
                    </label>

                    <Controller
                      name="permissions.attendant"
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
                  </Flex>
                </Grid>
              </>
            ) : (
              <Flex
                justifyContent="center"
                my="1rem"
                ml="1rem"
                style={{ columnGap: '5rem' }}
                flexDirection={{
                  xxsm: 'column',
                  xsm: 'column',
                  md: 'row',
                }}
              >
                <Flex justifyContent="center" alignItems="center">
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

                <Flex
                  justifyContent="center"
                  alignItems="center"
                  mt={{
                    xxsm: '1rem',
                    xsm: '1rem',
                    md: '0rem',
                  }}
                >
                  <label>
                    <Text
                      fontSize="0.9rem"
                      fontWeight="600"
                      color="#353D49"
                      mr="1rem"
                    >
                      Colaborador?
                    </Text>
                  </label>

                  <Controller
                    name="permissions.collaborator"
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
                </Flex>
              </Flex>
            )}
          </Div>

          {/* <Flex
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
                          // ...permissions,
                          superUser: !permissions?.superUser,
                          attendant: false,
                          staff: false,
                          collaborator: false,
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
                        permissions?.attendant
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="attendant"
                      value="Atendente"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      height="85px"
                      border="0"
                      borderRadius="8px"
                      onClick={() =>
                        methods.setValue('permissions', {
                          // ...permissions,
                          superUser: false,
                          attendant: !permissions?.attendant,
                          staff: false,
                          collaborator: false,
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
                        permissions?.staff
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="staff"
                      value="Usuário"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      height="85px"
                      border="0"
                      borderRadius="8px"
                      box-sizing="border-box"
                      onClick={() =>
                        methods.setValue('permissions', {
                          // ...permissions,
                          superUser: false,
                          attendant: false,
                          staff: !permissions?.staff,
                          collaborator: false,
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
                        permissions?.collaborator
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="collaborator"
                      value="Colaborador"
                      fontSize={{ lg: '16px', xsm: '11px', xxsm: '11px' }}
                      width="76.5%"
                      height="85px"
                      border="0"
                      borderRadius="8px"
                      box-sizing="border-box"
                      onClick={() =>
                        methods.setValue('permissions', {
                          // ...permissions,
                          superUser: false,
                          attendant: false,
                          staff: false,
                          collaborator: !permissions?.collaborator,
                        })
                      }
                    >
                      Colaborador
                    </DefaultButton>
                  </Label>
                </Div>
              </Grid>
            </Div>
          </Flex> */}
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
