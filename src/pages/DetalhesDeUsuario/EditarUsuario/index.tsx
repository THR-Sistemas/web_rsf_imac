import React, { useState } from 'react';
import Div from '../../../components/styled/Containers/Div';
import Text from '../../../components/styled/Texts/Text';
import Flex from '../../../components/styled/Containers/Flex';
import Grid from '../../../components/styled/Containers/Grid';
import Label from '../../../components/styled/Containers/Labels/index';
import { Link, useParams, useNavigate } from 'react-router-dom';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
import Button from '../../../components/Buttons/DefaultButton';
import FlexGap from '../../../components/styled/Containers/FlexGap';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import { unmaskValue } from 'utils/mask';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import User, { IRegisterUser, IUserOrganizationUnit } from 'types/User';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getUserById, putNewUser } from 'services/http/user';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { format } from 'date-fns';
import Switch from 'react-switch';
import {
  ISupportTableQuery,
  getSupportTable,
} from 'services/http/supportTable';
import { ISupportTable } from 'types/SupportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import { IPermissions } from 'types/Permissions';
import { getAllInstitutions } from 'services/http/institution';
import { InstitutionProps } from 'types/Institution';
import { IPaginate } from 'types/Pagination';
import Select from 'react-select';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import { LoadingModal } from 'components/LoadingModal';
import { ISelectOption } from 'types/Select';
import { getOrganizationUnits } from 'services/http/organizationUnit';
import { FormReactSelect } from 'components/Selects/FormReactSelect';

interface IUserForm {
  name: string;
  rg: string;
  cpfCnpj: string;
  birthDate: string;
  phone: string;
  email: string;
  registration?: string;

  position?: ISelectOption;
  function?: ISelectOption;
  institution?: ISelectOption;
  organizationUnit?: any;

  first_period?: string;
  last_period?: string;

  permissions: IPermissions;
  is_active: boolean;
}

const UsuariosCadastrados = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const [positions, setPositions] = useState<Array<ISelectOption>>([]);
  const [institutions, setInstitutions] = useState<
    Array<InstitutionProps | ISelectOption>
  >([]);
  const [organizationUnits, setOrganizationUnits] = useState<
    Array<ISelectOption>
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
        (value) => validateCPF(value!) || validateCNPJ(value!),
      ),
    birthDate: yup.string().required('Campo obrigatório.'),
    phone: yup.string().required('Campo obrigatório.'),
    email: yup
      .string()
      .email('Digite um Email válido')
      .required('Campo obrigatório.'),
    registration: yup
      .string()
      .nullable()
      .when('permissions.collaborator', {
        is: true,
        then: yup.string().nullable().required('Campo obrigatório.'),
      }),
    position: yup
      .object()
      .nullable()
      .when('permissions.collaborator', {
        is: true,
        then: yup
          .object()
          .nullable()
          .test({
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
    organizationUnit: yup
      .array()
      .nullable()
      .when('permissions.collaborator', {
        is: true,
        then: yup
          .array()
          .nullable()
          .test({
            message: 'Ao menos uma opção precisa ser escolhida',
            test: (value) => !!value,
          }),
      }),
    function: yup
      .object()
      .nullable()
      .when('permissions.collaborator', {
        is: true,
        then: yup
          .object()
          .nullable()
          .test({
            message: 'Ao menos uma opção precisa ser escolhida',
            test: (value) => !!value,
          }),
      }),
    first_period: yup
      .string()
      .nullable()
      .when('permissions.collaborator', {
        is: true,
        then: yup.string().nullable().required('Campo obrigatório.'),
      }),
    last_period: yup
      .string()
      .nullable()
      .when('permissions.collaborator', {
        is: true,
        then: yup.string().nullable().required('Campo obrigatório.'),
      }),

    permissions: yup.object().required('Campo obrigatório.'),
    is_active: yup.boolean().required('Campo obrigatório.'),
  });
  const methods = useForm<IUserForm>({
    resolver: yupResolver(rules),
  });

  const { mutate: putUserMutation } = useMutation<
    Partial<IRegisterUser>,
    AxiosError<ResponseErrors>,
    Partial<IRegisterUser>
  >((user) => putNewUser(id!, user), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Usuário alterado com sucesso!</p>,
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
        institution: institutionId ? institutionId.value : undefined,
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

  const onSubmit = async (data: IUserForm) => {
    const cnpjCpfUnmasked = unmaskValue(data.cpfCnpj);
    const rgUnmasked = unmaskValue(data.rg);
    const phoneUnmasked = unmaskValue(data.phone);

    const organizationFormatted = data.organizationUnit
      ? data.organizationUnit.map((org: IOrganizationUnit) => {
          return {
            organization_unit: org.id,
          };
        })
      : undefined;

    const firstPeriodFormatted = data.first_period
      ? format(new Date(data.first_period!), 'yyyy-MM-dd')
      : undefined;

    const lastPeriodFormatted = data.last_period
      ? format(new Date(data.last_period!), 'yyyy-MM-dd')
      : undefined;

    const formattedDataForApi = {
      username: cnpjCpfUnmasked,
      name: data.name,
      email: data.email,
      identity_document: rgUnmasked,
      birth_date: format(new Date(data.birthDate!), 'yyyy-MM-dd'),
      mobile_number: phoneUnmasked,

      registration: data?.registration,
      position: data?.position?.value,
      institution: data?.institution?.value,
      user_organization_units: organizationFormatted,
      function: data?.function?.value,

      first_period: firstPeriodFormatted,
      last_period: lastPeriodFormatted,

      is_superuser: false,
      is_attendant: data.permissions.attendant,
      is_staff: true,
      is_collaborator: data.permissions.collaborator,

      is_active: data.is_active,
    };

    console.log(data);
    console.log(formattedDataForApi);

    putUserMutation(formattedDataForApi);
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

  const handleSets = (user: User) => {
    if (!user) return;

    const positionFormatted = user.position
      ? {
          value: user.position!.id!,
          label: user.position!.name!,
        }
      : undefined;

    const institutionFormatted = user.institution
      ? {
          value: user.institution!.id!,
          label: user.institution!.label!,
        }
      : undefined;

    const functionFormatted = user.function
      ? {
          value: user.function!.id!,
          label: user.function!.name!,
        }
      : undefined;

    methods.setValue('phone', user.mobile_number!);
    methods.setValue('cpfCnpj', user.username!);
    methods.setValue('birthDate', user.birth_date!);
    methods.setValue('email', user.email!);
    methods.setValue('name', user.name!);
    methods.setValue('rg', user.identity_document!);

    methods.setValue('registration', user.registration!);

    methods.setValue('position', positionFormatted);
    methods.setValue('institution', institutionFormatted);
    methods.setValue(
      'organizationUnit',
      user.user_organization_units.map((org: IUserOrganizationUnit) => {
        return {
          value: org.organization_unit.id,
          id: org.organization_unit.id,
          label: org.organization_unit.name,
        };
      }),
    );
    methods.setValue('function', functionFormatted);
    methods.setValue('first_period', user.first_period!);
    methods.setValue('last_period', user.last_period!);

    methods.setValue('permissions.superUser', user.is_superuser!);
    methods.setValue('permissions.staff', user.is_staff!);
    methods.setValue('permissions.attendant', user.is_attendant!);
    methods.setValue('permissions.collaborator', user.is_collaborator!);

    methods.setValue('is_active', user.is_active!);
  };

  const { isLoading: isUserLoading } = useQuery<
    User,
    AxiosError<ResponseErrors>,
    User
  >(['getUserById'], () => getUserById(id!), {
    onSuccess: (res) => {
      handleSets(res!);
    },
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const permissions = methods.watch('permissions');
  const checked = methods.watch('is_active');

  return isUserLoading ? (
    <LoadingModal />
  ) : (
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
          Edição de Usuário
        </Text>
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
            <Grid gridTemplateColumns={{ lg: '100%' }}>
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
                    <FormReactSelect
                      clearable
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
                      clearable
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
                          isClearable
                          isDisabled={!institutionId}
                          options={organizationUnits}
                          onChange={onChange}
                          value={value}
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
                      clearable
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
                        permissions?.superUser && !permissions?.attendant
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="superUser"
                      value="Atendente"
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
                      Atendente
                    </DefaultButton>
                  </Label>
                </Div>
                <Div>
                  <Label>
                    <DefaultButton
                      className={
                        permissions?.attendant && !permissions?.superUser
                          ? 'DivdetalhestPerfilSelected'
                          : 'DivSelectPerfil'
                      }
                      type="button"
                      // textAlign="left"
                      name="attendant"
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
                          attendant: !permissions?.attendant,
                          staff: false,
                          collaborator: false,
                        })
                      }
                    >
                      Usuário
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
            mt={{
              xxsm: '0rem',
              xsm: '2rem',
              sm: '2rem',
            }}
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
            onClick={() => {
              console.log(methods.formState);
            }}
          >
            SALVAR
          </Button>
        </Flex>
      </form>
    </Flex>
  );
};

export default UsuariosCadastrados;
