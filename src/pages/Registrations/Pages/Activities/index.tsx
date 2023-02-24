/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useRef, useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import { AxiosError } from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  getActivityList,
  patchActivity,
  postActivity,
  putActivity,
} from 'services/http/activity';
import { toast } from 'react-toastify';
import { useMutation, useQuery } from '@tanstack/react-query';
import { IActivity, IActivityPost } from 'types/Activity';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';
import GridNone from 'components/styled/Containers/GridNone';
import Select from 'react-select';
import { getOrganizationUnits } from 'services/http/organizationUnit';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import { IPaginate } from 'types/Pagination';
import { ISelectOption } from 'types/Select';
import Label from 'components/styled/Containers/Labels';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import { ErrorMessage } from '@hookform/error-message';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { LoadingModal } from 'components/LoadingModal';

interface ActivityListItem {
  id?: string;
  name?: string;
  active?: boolean;
  groups?: Array<string>;
  creation_date?: string;
  modified_date?: string;
  organization_unit?: any;
}

interface ActivityForm {
  name: string;
  organizationUnit?: any;
}

const Activities = () => {
  const [activities, setActivities] = useState<Array<ActivityListItem>>([]);
  const [organizationUnits, setOrganizationUnits] = useState<
    Array<IOrganizationUnit | ISelectOption>
  >([]);

  const { groupId } = useParams();

  const [showModal, setShowModal] = useState<{
    show: boolean;
    shouldEdit: boolean;
  }>({
    show: false,
    shouldEdit: false,
  });

  const [selectedActivity, setSelectedActivity] =
    useState<ActivityListItem | null>(null);

  const navigate = useNavigate();
  const params = useParams();

  const MySwal = withReactContent(Swal);

  useQuery<
    IPaginate<IOrganizationUnit> | IOrganizationUnit[],
    AxiosError<ResponseErrors>,
    IPaginate<IOrganizationUnit> | IOrganizationUnit[]
  >(
    ['getOrganizationUnits'],
    () =>
      getOrganizationUnits({
        limit: 999,
        offset: 0,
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

  const { refetch } = useQuery<
    IActivity[],
    AxiosError<ResponseErrors>,
    IActivity[]
  >(['getActivities'], () => getActivityList({ group: params.groupId }), {
    onSuccess: (res) => setActivities(res),
    onError: (error) => toast.error(error.message),
    refetchOnMount: 'always',
  });

  const rules = yup.object().shape({
    name: yup.string().required('Campo obrigatório.'),
    organizationUnit: yup
      .object()
      .nullable()
      .test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
  });

  const methods = useForm<ActivityForm>({
    resolver: yupResolver(rules),
  });

  const { mutate: createActivityMutation, isLoading: creationLoading } =
    useMutation<IActivityPost, AxiosError<ResponseErrors>, IActivityPost>(
      (activity) => postActivity(activity),
      {
        onSuccess: (res) => {
          MySwal.fire({
            title: <p>Cadastro realizado com sucesso!</p>,
            icon: 'success',
            showConfirmButton: true,
            didClose: () => {
              setShowModal({ show: false, shouldEdit: false });
            },
          });

          setActivities([...activities, res]);

          setSelectedActivity(null);
          setShowModal({ show: false, shouldEdit: false });
        },
        onError: (error) => {
          toast.error(parseErrors(error));
        },
        onSettled: () => {
          refetch();
        },
      },
    );

  const { mutate: putActivityMutation, isLoading: putLoading } = useMutation<
    Partial<IActivity>,
    AxiosError<ResponseErrors>,
    Partial<IActivity>
  >(
    (activity) => putActivity(activity!.id! || selectedActivity!.id!, activity),
    {
      onSuccess: () => {
        MySwal.fire({
          title: <p>Edição realizada com sucesso!</p>,
          icon: 'success',
          showConfirmButton: true,
          didClose: () => {
            setShowModal({ show: false, shouldEdit: false });
          },
        });
      },
      onError: (error) => {
        toast.error(parseErrors(error));
      },
      onSettled: () => {
        refetch();
      },
    },
  );

  const { mutate: updateStatusMutation } = useMutation<
    Partial<IActivity>,
    AxiosError<ResponseErrors>,
    Partial<IActivity>
  >(
    (mutation) =>
      patchActivity(mutation!.id!, {
        active: !mutation.active,
      }),
    {
      onError: (error) => {
        toast.error(parseErrors(error));
      },
      onSettled: () => {
        refetch();
      },
    },
  );

  const onSubmit = async (data: ActivityForm) => {
    const dataCreation = {
      name: data.name!,
      active: true,
      group: groupId!,
      organization_unit: data.organizationUnit!.id!,
    };

    if (showModal?.shouldEdit) {
      putActivityMutation(dataCreation as any);
      return;
    }

    createActivityMutation(dataCreation as any);

    methods.reset();
  };

  useEffect(() => {
    methods.reset();

    if (!showModal.shouldEdit) return;

    if (!selectedActivity) return;

    methods.setValue('name', selectedActivity!.name!);
    methods.setValue('organizationUnit', {
      label: selectedActivity?.organization_unit?.name,
    });
  }, [methods, selectedActivity, showModal.shouldEdit]);

  return (
    <>
      {(creationLoading || putLoading) && <LoadingModal />}
      <Div mt="1rem" minHeight="90vh" overflowY="hidden">
        <Modal show={showModal.show} width="400px" height="400px">
          <Flex
            width="100%"
            height="100%"
            py="2rem"
            flexDirection="column"
            justifyContent="center"
          >
            <Text
              fontSize={{
                xxsm: '1.5rem',
                xsm: '1.5rem',
                md: '1.8rem',
              }}
              textAlign="center"
              fontWeight="700"
            >
              Atividade: {selectedActivity?.id ? 'Edição' : 'Criação'}
            </Text>

            <form onSubmit={methods.handleSubmit(onSubmit)}>
              <Grid gridTemplateColumns={{ lg: '100%' }}>
                <Label px="2rem">
                  <Text as="label" mt="1.5rem" fontWeight="700">
                    Atividade
                  </Text>
                  <FormInput
                    type="text"
                    label={''}
                    register={methods.register}
                    validationName="name"
                    errors={methods.formState.errors?.name}
                    height="2.5rem"
                    pl="1rem"
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Label>
              </Grid>
              <Grid gridTemplateColumns={{ lg: '100%' }}>
                <Label px="2rem">
                  <Text as="label" mt="1.5rem" fontWeight="700">
                    Unidade Organizacional
                  </Text>
                  <Controller
                    name="organizationUnit"
                    control={methods.control}
                    render={({ field: { onChange, value } }) => (
                      <Select
                        isClearable
                        placeholder=""
                        options={organizationUnits as IOrganizationUnit[]}
                        onChange={onChange}
                        value={value || ''}
                        className="basic-multi-select"
                        classNamePrefix="select"
                        styles={{
                          control: (baseStyles) => ({
                            ...baseStyles,
                            minHeight: '2.5rem',
                            backgroundColor: '#ECEDF1',
                            border: '1px solid #DCDCDC',
                            borderRadius: '0.6rem',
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
              </Grid>

              <Flex
                width="100%"
                mt="2rem"
                justifyContent="space-around"
                alignItems="center"
                flexDirection={{
                  xxsm: 'column',
                  xsm: 'column',
                  md: 'row',
                }}
              >
                <DefaultButton
                  type="button"
                  width="8rem"
                  height="2rem"
                  cursor="pointer"
                  border="0"
                  borderRadius="2rem"
                  letterSpacing="0.25rem"
                  bg="dark-primary-100"
                  fontSize="1rem"
                  color="black"
                  onClick={() => {
                    setSelectedActivity(null);
                    setShowModal({ show: false, shouldEdit: false });
                  }}
                >
                  Cancelar
                </DefaultButton>
                <DefaultButton
                  type="submit"
                  width="8rem"
                  height="2rem"
                  cursor="pointer"
                  border="0"
                  borderRadius="2rem"
                  letterSpacing="0.25rem"
                  bg="green-primary-600"
                  fontSize="1rem"
                  color="white"
                  mt={{
                    xxsm: '1rem',
                    xsm: '1rem',
                    md: '0rem',
                  }}
                >
                  Salvar
                </DefaultButton>
              </Flex>
            </form>
          </Flex>
        </Modal>

        <Text
          as="h1"
          my="2rem"
          mb="3rem"
          textAlign="center"
          fontSize="28px"
          fontWeight="700"
          lineHeight="34px"
          color="green-primary-700"
        >
          Atividades
        </Text>

        <Flex as="main" flexDirection="column" alignItems="center">
          <Div as="table" width="80%">
            <Div
              as="thead"
              display={{
                md: 'grid',
              }}
              pb="0.5rem"
              borderBottom="1px solid #353D49"
            >
              <Flex
                as="tr"
                mb="1rem"
                flexDirection={{
                  xxsm: 'column',
                  xsm: 'column',
                  md: 'row',
                }}
              >
                <Div as="td" mr="0.25rem">
                  <Link
                    to="/registrations/parameterizations"
                    style={{
                      textDecoration: 'none',
                      color: '#909AAA',
                      fontWeight: '700',
                    }}
                  >
                    Parametrizações
                  </Link>
                </Div>
                <Div as="td">
                  <Img
                    src="/icons/chevron_left.svg"
                    style={{
                      transform: 'rotate(180deg)',
                    }}
                  />
                </Div>
                <Div as="td" mr="0.25rem" ml="0.25rem">
                  <Link
                    to="/registrations/divisions"
                    style={{
                      textDecoration: 'none',
                      color: '#909AAA',
                      fontWeight: '700',
                    }}
                  >
                    Divisões
                  </Link>
                </Div>
                <Div as="td">
                  <Img
                    src="/icons/chevron_left.svg"
                    style={{
                      transform: 'rotate(180deg)',
                    }}
                  />
                </Div>
                <Div as="td" mr="0.25rem" ml="0.25rem">
                  <Link
                    to={`/registrations/divisions/${params.id}/groups`}
                    style={{
                      textDecoration: 'none',
                      color: '#909AAA',
                      fontWeight: '700',
                    }}
                  >
                    Grupos
                  </Link>
                </Div>
                <Div as="td">
                  <Img
                    src="/icons/chevron_left.svg"
                    style={{
                      transform: 'rotate(180deg)',
                    }}
                  />
                </Div>
                <Div as="td" ml="0.25rem">
                  <Text fontWeight="700">Atividades</Text>
                </Div>
              </Flex>

              <GridNone
                as="tr"
                gridTemplateColumns="repeat(5, 1fr)"
                fontSize={{
                  xxsm: '0.9rem',
                  xsm: '0.9rem',
                  sm: '0.9rem',
                  md: '0.9rem',
                  lg: '1rem',
                }}
              >
                <Div as="th" justifySelf="start">
                  Atividade
                </Div>
                <Div as="th" justifySelf="start">
                  Departamento
                </Div>
                <Div as="th" justifySelf="end" mr="2.5rem">
                  Status
                </Div>
                <Div as="th" justifySelf="end" mr="0.75rem">
                  Editar
                </Div>
                <Div as="th" justifySelf="end">
                  Documentos
                </Div>
              </GridNone>
            </Div>

            <Div
              as="tbody"
              display="block"
              maxHeight="calc(100vh - 250px)"
              overflow="auto"
              mt="0.5rem"
              className="scroll_table"
            >
              {activities.map((activityItem, index) => {
                return (
                  <Grid
                    key={activityItem.id}
                    as="tr"
                    gridTemplateColumns={{
                      xxsm: '100%',
                      xsm: '100%',
                      md: 'repeat(5, 1fr)',
                    }}
                    gridTemplateRows={{
                      xxsm: 'repeat(5, 2rem)',
                      xsm: 'repeat(5, 2rem)',
                      md: '100%',
                    }}
                    alignItems="center"
                    mb="1rem"
                    px="1.5rem"
                    py="0.3rem"
                    gridRowGap={{
                      xxsm: '1rem',
                      xsm: '0rem',
                      md: '0rem',
                    }}
                    maxHeight="15rem"
                    bg="dark-primary-50"
                    borderRadius="0.65rem"
                    className="registrations_list__hover"
                  >
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        sm: 'center',
                        md: 'left',
                      }}
                    >
                      <Text
                        fontWeight="700"
                        fontSize={{
                          xxsm: '0.9rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                          md: '0.9rem',
                          lg: '1.2rem',
                        }}
                      >
                        {activityItem.name}
                      </Text>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        sm: 'center',
                        md: 'left',
                      }}
                    >
                      <Text
                        fontWeight="700"
                        fontSize={{
                          xxsm: '0.9rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                          md: '0.9rem',
                          lg: '1.2rem',
                        }}
                      >
                        {activityItem?.organization_unit?.name}
                      </Text>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                    >
                      <DefaultButton
                        width="8rem"
                        height="2rem"
                        bg={
                          activityItem?.active
                            ? 'blue-positive'
                            : 'dark-primary-200'
                        }
                        border="0px"
                        borderRadius="1rem"
                        cursor="pointer"
                        onClick={() => updateStatusMutation(activityItem)}
                      >
                        <Text color="white" fontSize="0.9rem">
                          {activityItem?.active ? 'Ativo' : 'Inativo'}
                        </Text>
                      </DefaultButton>
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                      onClick={() => {
                        setSelectedActivity(activityItem);
                        setShowModal({ show: true, shouldEdit: true });
                      }}
                    >
                      <Img src="/icons/black_edit_icon.svg" cursor="pointer" />
                    </Div>
                    <Div
                      as="td"
                      justifySelf={{
                        xxsm: 'center',
                        xsm: 'center',
                        md: 'end',
                      }}
                      onClick={() =>
                        navigate(
                          `/registrations/divisions/${params.id}/groups/${params.groupId}/activities/${activityItem.id}/documents`,
                        )
                      }
                    >
                      <Img src="/icons/arrow_icon.svg" cursor="pointer" />
                    </Div>
                  </Grid>
                );
              })}
            </Div>
          </Div>
          <Flex width="80%" mt="0.5rem" justifyContent="end">
            <Div
              width="fit-content"
              cursor="pointer"
              onClick={() => {
                setSelectedActivity({});
                setShowModal({ show: true, shouldEdit: false });

                methods.setValue('organizationUnit', {
                  label: '',
                });
              }}
            >
              <Text
                textAlign="right"
                color="blue-positive"
                fontWeight="700"
                fontSize={{
                  xxsm: '0.9rem',
                  xsm: '0.9rem',
                  sm: '0.9rem',
                  md: '1rem',
                  lg: '1.2rem',
                }}
                my="1rem"
              >
                + Adicionar novo item
              </Text>
            </Div>
          </Flex>
        </Flex>

        <Div
          display={{
            xxsm: 'none',
            xsm: 'none',
            md: 'block',
          }}
          position="absolute"
          right="1.3rem"
          bottom="1.3rem"
        >
          <Img src="/icons/brasil_icon.svg" />
        </Div>
      </Div>
    </>
  );
};

export default Activities;
