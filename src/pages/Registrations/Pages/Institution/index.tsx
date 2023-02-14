import { useMutation, useQuery } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import GridNone from 'components/styled/Containers/GridNone';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { parseErrors, ResponseErrors } from 'utils/parseErrors';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import { useForm } from 'react-hook-form';
import MaskedInput from 'components/Inputs/MaskedInput';
import FormInput from 'components/Inputs/FormInput';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import {
  deleteInstitution,
  getAllInstitutions,
  newInstitution,
  patchInstitution,
  putInstitution,
} from 'services/http/institution';
import { unmaskValue } from 'utils/mask';
import { InstitutionProps } from 'types/Institution';
import { IPaginate } from 'types/Pagination';
import { LoadingModal } from 'components/LoadingModal';
import {
  IOrganizationUnitPostBody,
  postOrganizationUnit,
} from 'services/http/organizationUnit';
import { IOrganizationUnit } from 'types/OrganizationUnit';

interface InstitutionForm {
  cnpj: string;
  corporate_name: string;
  responsible: string;
  mobile_number: string;
  postal_code: string;
  address: string;
  number: string;
  neighborhood: string;
  complement: string;
  state: string;
  city: string;
}

const Institution = () => {
  const [selectedInstituition, setSelectedInstituition] =
    useState<InstitutionProps | null>(null);

  const [showModal, setShowModal] = useState<{
    show: boolean;
    shouldEdit: boolean;
  }>({
    show: false,
    shouldEdit: false,
  });

  // const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const MySwal = withReactContent(Swal);

  const { data: institutionData, refetch } = useQuery<
    IPaginate<InstitutionProps>,
    AxiosError<ResponseErrors>,
    IPaginate<InstitutionProps>
  >(
    ['getAllInstitutions'],
    () => getAllInstitutions({ limit: 999, offset: 0 }),
    {
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { mutate: deleteInstitutionMutation } = useMutation<
    {},
    AxiosError<ResponseErrors>,
    string
  >((mutation) => deleteInstitution(mutation), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
    onSettled: () => {
      refetch();
    },
  });

  const { mutate: createOrganizationUnitMutation } = useMutation<
    IOrganizationUnit,
    AxiosError<ResponseErrors>,
    IOrganizationUnitPostBody
  >((organizationUnit) => postOrganizationUnit(organizationUnit), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Cadastro realizado com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          setShowModal({ show: false, shouldEdit: false });
        },
      });
    },
    onError: (error, vars) => {
      toast.error(parseErrors(error));
      deleteInstitutionMutation(vars.institution);
    },
  });

  const { mutate: createInstitutionsMutation, isLoading: creationLoading } =
    useMutation<
      Partial<InstitutionProps>,
      AxiosError<ResponseErrors>,
      Partial<InstitutionProps>
    >((institution) => newInstitution(institution), {
      onSuccess: (res) => {
        createOrganizationUnitMutation({
          name: 'Presidência',
          institution: res.id!,
          parent: null,
        });
      },
      onError: (error) => {
        toast.error(parseErrors(error));
      },
      onSettled: () => {
        refetch();
      },
    });

  const { mutate: putInstitutionsMutation, isLoading: putLoading } =
    useMutation<
      Partial<InstitutionProps>,
      AxiosError<ResponseErrors>,
      Partial<InstitutionProps>
    >(
      (institution) =>
        putInstitution(
          institution!.id || selectedInstituition!.id,
          institution,
        ),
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
    Partial<InstitutionProps>,
    AxiosError<ResponseErrors>,
    Partial<InstitutionProps>
  >(
    (mutation) =>
      patchInstitution(mutation.id!, {
        is_active: !mutation.is_active,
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

  const rules = yup.object().shape({
    cnpj: yup
      .string()
      .required('Campo obrigatório.')
      .test('is-cpfCnpj', 'Digite um CNPJ válido', (value) =>
        validateCNPJ(value || ''),
      ),
    corporate_name: yup.string().required('Campo obrigatório.'),
    responsible: yup.string().required('Campo obrigatório.'),
    mobile_number: yup.string().required('Campo obrigatório.'),
    postal_code: yup.string().required('Campo obrigatório.'),
    address: yup.string().required('Campo obrigatório.'),
    number: yup.string().required('Campo obrigatório.'),
    neighborhood: yup.string().required('Campo obrigatório.'),
    complement: yup.string(),
    state: yup.string().required('Campo obrigatório.'),
    city: yup.string().required('Campo obrigatório.'),
  });

  const methods = useForm<InstitutionForm>({
    resolver: yupResolver(rules),
  });

  const postalCodeLastSearch = useRef<string>('');
  const postalCode = methods.watch('postal_code');

  const searchAddressBypostalCode = (postalCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${postalCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;

          methods.setValue('address', logradouro);
          methods.setValue('complement', complemento);
          methods.setValue('neighborhood', bairro);
          methods.setValue('city', localidade);
          methods.setValue('state', uf);
        });
    } catch (error) {}
  };

  useEffect(() => {
    if (postalCode && postalCode.length === 9) {
      if (postalCode !== postalCodeLastSearch.current) {
        postalCodeLastSearch.current = postalCode;
        searchAddressBypostalCode(
          postalCodeLastSearch.current.replace('-', ''),
        );
      }
    }
  }, [postalCode]);

  const onSubmit = async (data: InstitutionForm) => {
    const cnpjUnmasked = unmaskValue(data.cnpj);
    const numberUnmasked = unmaskValue(data.mobile_number);
    const postalCodeUnmasked = unmaskValue(data.postal_code);

    const dataCreation = {
      cnpj: cnpjUnmasked,
      corporate_name: data.corporate_name,
      responsible: data.responsible,
      mobile_number: numberUnmasked,
      postal_code: postalCodeUnmasked,
      address: data.address,
      number: data.number,
      neighborhood: data.neighborhood,
      complement: data.complement,
      state: data.state,
      city: data.city,
    };

    if (showModal?.shouldEdit) {
      putInstitutionsMutation(dataCreation);
      return;
    }

    createInstitutionsMutation(dataCreation);

    methods.reset();
  };

  useEffect(() => {
    methods.reset();

    if (!showModal.shouldEdit) return;

    if (!selectedInstituition) return;

    methods.setValue('cnpj', selectedInstituition?.cnpj);
    methods.setValue('corporate_name', selectedInstituition?.corporate_name);
    methods.setValue('responsible', selectedInstituition?.responsible);
    methods.setValue('mobile_number', selectedInstituition?.mobile_number);
    methods.setValue('postal_code', selectedInstituition?.postal_code);
    methods.setValue('address', selectedInstituition?.address);
    methods.setValue('number', selectedInstituition?.number);
    methods.setValue('neighborhood', selectedInstituition?.neighborhood);
    methods.setValue('complement', selectedInstituition?.complement);
    methods.setValue('state', selectedInstituition?.state);
    methods.setValue('city', selectedInstituition?.city);
  }, [methods, selectedInstituition, showModal.shouldEdit]);

  return (
    <>
      {(creationLoading || putLoading) && <LoadingModal />}

      <Div mt="1rem" minHeight="90vh" overflowY="hidden">
        <Modal show={showModal.show} width="900px" height="600px">
          <Flex
            width="100%"
            height="100%"
            py="2rem"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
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
              Instituição: {showModal.shouldEdit ? 'Edição' : 'Criação'}
            </Text>

            <form onSubmit={methods.handleSubmit(onSubmit)}>
              <Grid
                pl={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '4rem',
                }}
                pr={{
                  xxsm: '1rem',
                  xsm: '1rem',
                  md: '4rem',
                }}
                width="100%"
                gridTemplateRows="repeat(5, 1fr)"
                gridTemplateColumns="repeat(8, 1fr)"
                gridRowGap="0.5rem"
                mt="2rem"
              >
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '1 / span 3',
                  }}
                >
                  <MaskedInput
                    label="CNPJ"
                    register={methods.register}
                    validationName="cnpj"
                    errors={methods.formState.errors?.cnpj}
                    mask={'00.000.000/0000-00'}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '4 / span 8',
                  }}
                  pl={{
                    xxsm: '0rem',
                    xsm: '0rem',
                    md: '1rem',
                  }}
                >
                  <FormInput
                    label="Razão Social"
                    register={methods.register}
                    validationName="corporate_name"
                    errors={methods.formState.errors?.corporate_name}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '1 / span 5',
                  }}
                >
                  <FormInput
                    label="Responsável"
                    register={methods.register}
                    validationName="responsible"
                    errors={methods.formState.errors?.responsible}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '6 / span 8',
                  }}
                  pl={{
                    xxsm: '0rem',
                    xsm: '0rem',
                    md: '1rem',
                  }}
                >
                  <MaskedInput
                    label="Celular"
                    register={methods.register}
                    validationName="mobile_number"
                    errors={methods.formState.errors?.mobile_number}
                    mask={'(00) 00000-0000'}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '1 / span 2',
                  }}
                >
                  <MaskedInput
                    label="CEP"
                    register={methods.register}
                    validationName="postal_code"
                    errors={methods.formState.errors?.postal_code}
                    mask="00000-000"
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '3 / span 4',
                  }}
                  pl={{
                    xxsm: '0rem',
                    xsm: '0rem',
                    md: '1rem',
                  }}
                >
                  <FormInput
                    label="Rua"
                    register={methods.register}
                    validationName="address"
                    errors={methods.formState.errors?.address}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '7 / span 8',
                  }}
                  pl={{
                    xxsm: '0rem',
                    xsm: '0rem',
                    md: '1rem',
                  }}
                >
                  <FormInput
                    label="Número"
                    register={methods.register}
                    validationName="number"
                    errors={methods.formState.errors?.number}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '1 / span 4',
                  }}
                >
                  <FormInput
                    label="Bairro"
                    register={methods.register}
                    validationName="neighborhood"
                    errors={methods.formState.errors?.neighborhood}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '5 / span 8',
                  }}
                  pl={{
                    xxsm: '0rem',
                    xsm: '0rem',
                    md: '1rem',
                  }}
                >
                  <FormInput
                    label="Cidade"
                    register={methods.register}
                    validationName="city"
                    errors={methods.formState.errors?.city}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>

                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '1 / span 2',
                  }}
                >
                  <FormInput
                    label="Estado"
                    register={methods.register}
                    validationName="state"
                    errors={methods.formState.errors?.state}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>

                <Div
                  as="label"
                  gridColumn={{
                    xxsm: '1 / span 10',
                    xsm: '1 / span 10',
                    md: '3 / span 8',
                  }}
                  pl={{
                    xxsm: '0rem',
                    xsm: '0rem',
                    md: '1rem',
                  }}
                >
                  <FormInput
                    label="Complemento"
                    register={methods.register}
                    validationName="complement"
                    errors={methods.formState.errors?.complement}
                    bg="dark-primary-50"
                    border="1px solid #DCDCDC"
                    borderRadius="0.6rem"
                    fontSize="1rem"
                  />
                </Div>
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
                  width={{
                    xxsm: '10rem',
                    xsm: '10rem',
                    sm: '10rem',
                    md: '12rem',
                    lg: '15rem',
                  }}
                  height="2.5rem"
                  cursor="pointer"
                  border="0"
                  borderRadius="2rem"
                  letterSpacing="0.25rem"
                  bg="dark-primary-100"
                  fontSize="0.9rem"
                  fontWeight="300"
                  color="dark-primary-900"
                  onClick={() => {
                    setShowModal({ show: false, shouldEdit: false });
                  }}
                >
                  DESCARTAR
                </DefaultButton>
                <DefaultButton
                  type="submit"
                  width={{
                    xxsm: '10rem',
                    xsm: '10rem',
                    sm: '10rem',
                    md: '12rem',
                    lg: '15rem',
                  }}
                  height="2.5rem"
                  cursor="pointer"
                  border="0"
                  borderRadius="2rem"
                  letterSpacing="0.25rem"
                  backgroundColor="blue-positive"
                  fontSize="0.9rem"
                  fontWeight="300"
                  color="white"
                  mt={{
                    xxsm: '1rem',
                    xsm: '1rem',
                    md: '0rem',
                  }}
                >
                  {showModal.shouldEdit ? 'EDITAR' : 'CADASTRAR'}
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
          Instituição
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
              <Div as="tr" display="inline-flex" mb="1rem">
                <Div as="td" mr="0.25rem">
                  <Link
                    to="/registrations/register"
                    style={{
                      textDecoration: 'none',
                      color: '#909AAA',
                      fontWeight: '700',
                    }}
                  >
                    Cadastros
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
                  <Text fontWeight="700">Instituições</Text>
                </Div>
              </Div>
              <GridNone as="tr" gridTemplateColumns="repeat(3, 1fr)">
                <Div as="th" justifySelf="start">
                  Instituição
                </Div>
                <Div as="th" justifySelf="end" mr="2.5rem">
                  Status
                </Div>
                <Div as="th" justifySelf="end" mr="1.5rem">
                  Editar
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
              {institutionData?.results?.map((institution) => {
                return (
                  <Grid
                    key={institution.id}
                    as="tr"
                    gridTemplateColumns={{
                      xxsm: '100%',
                      xsm: '100%',
                      md: 'repeat(3, 1fr)',
                    }}
                    gridTemplateRows={{
                      xxsm: 'repeat(3, 2rem)',
                      xsm: 'repeat(3, 2rem)',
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
                    maxHeight="10rem"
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
                        md: 'start',
                      }}
                    >
                      <Text
                        fontWeight="700"
                        fontSize={{
                          xxsm: '0.75rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                          md: '1rem',
                          lg: '1.2rem',
                        }}
                      >
                        {institution.corporate_name}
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
                          institution?.is_active
                            ? 'blue-positive'
                            : 'dark-primary-200'
                        }
                        border="0px"
                        borderRadius="1rem"
                        cursor="pointer"
                        onClick={() => {
                          updateStatusMutation(institution);
                        }}
                      >
                        <Text color="white" fontSize="0.9rem">
                          {institution.is_active ? 'Ativo' : 'Inativo'}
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
                        setSelectedInstituition(institution);
                        setShowModal({ show: true, shouldEdit: true });
                      }}
                    >
                      <Img src="/icons/black_edit_icon.svg" cursor="pointer" />
                    </Div>
                  </Grid>
                );
              })}
            </Div>
          </Div>

          <Flex width="80%" my="2rem" justifyContent="end">
            <Div
              width="fit-content"
              cursor="pointer"
              onClick={() => {
                setShowModal({ show: true, shouldEdit: false });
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
                onClick={() => {
                  setShowModal({ show: false, shouldEdit: false });
                }}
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

export default Institution;
