import React, { useEffect, useReducer } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import { IpageCustom, reducer } from 'reducers/page';
import steps from './steps';
import Header from 'components/Forms/MultiStep/Header';
import Footer from 'components/Forms/MultiStep/Footer';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import Div from 'components/styled/Containers/Div';
import { yupResolver } from '@hookform/resolvers/yup';
import { mergeValidationSchemas } from 'utils/yup';
import {
  ILegalRepresentativeDocumentRes,
  postLegalRepresentative,
  postLegalRepresentativeDocument,
} from 'services/http/legalRepresentative';
import {
  postProperties,
  postPropertiesPartial,
} from 'services/http/properties';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { IPropertiesRegister } from 'types/Properties';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { IOwners } from 'types/Owner';
import { toBase64 } from 'utils/file';
import {
  ILegalRepresentative,
  ILegalRepresentativeDocument,
} from 'types/LegalRepresentative';
import { LoadingModal } from 'components/LoadingModal';
import { removeEmptyValuesFromObject } from 'utils/object';
import {
  IOwnerDocument,
  postOwner,
  postOwnerDocument,
} from 'services/http/owner';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Img from 'components/styled/Images/Img';

const RegisterPropertyForm = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const initialState = (pages: Array<IpageCustom>) => {
    return pages[0];
  };

  const [currentPage, dispatch] = useReducer(reducer, steps, initialState);

  const methods = useForm({
    resolver: yupResolver(mergeValidationSchemas(steps)),
  });

  const mySwalSuccess = () =>
    MySwal.fire({
      title: <p>Cadastro realizado com sucesso!</p>,
      icon: 'success',
      showConfirmButton: true,
      didClose: () => {
        navigate('/properties');
      },
    });

  const {
    mutateAsync: createPropertyMutationAsync,
    isLoading: createPropertyLoading,
  } = useMutation<
    IPropertiesRegister,
    AxiosError<ResponseErrors>,
    IPropertiesRegister
  >((property) => postProperties(property), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutateAsync: createPropertyPartialMutationAsync,
    isLoading: createPropertyPartialLoading,
  } = useMutation<
    IPropertiesRegister,
    AxiosError<ResponseErrors>,
    Partial<IPropertiesRegister>
  >((property) => postPropertiesPartial(property), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutateAsync: createLegalRepresentativeDocumentMutationAsync,
    isLoading: createLegalRepresentativeDocumentsLoading,
  } = useMutation<
    ILegalRepresentativeDocumentRes,
    AxiosError<ResponseErrors>,
    ILegalRepresentativeDocument
  >((document) => postLegalRepresentativeDocument(document), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutateAsync: createOwnerDocumentMutationAsync,
    isLoading: createOwnerDocumentLoading,
  } = useMutation<IOwnerDocument, AxiosError<ResponseErrors>, IOwnerDocument>(
    (document) => postOwnerDocument(document),
    {
      onError: (error) => {
        toast.error(parseErrors(error));
      },
    },
  );

  const {
    mutateAsync: createOwnerMutationAsync,
    isLoading: createOwnerLoading,
  } = useMutation<
    IOwners,
    AxiosError<ResponseErrors>,
    { body: IOwners; files: any[] }
  >((owner) => postOwner(owner.body), {
    onSuccess: async (res, { files }) => {
      await Promise.all(
        files?.map(async (file: any) => {
          const fileBase64 = await toBase64(file.file);
          const formattedFileForApi: IOwnerDocument = {
            file: fileBase64 as string,
            name: file.file.name,
            owner: res.id!,
            application_type: file.file.type,
          };
          await createOwnerDocumentMutationAsync(formattedFileForApi);
          return fileBase64;
        }),
      );
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutateAsync: createLegalRepresentativeMutationAsync,
    isLoading: createLegalRepresentativeLoading,
  } = useMutation<
    ILegalRepresentative,
    AxiosError<ResponseErrors>,
    { body: ILegalRepresentative; files: any[] }
  >(
    (legalRepresentative) => postLegalRepresentative(legalRepresentative.body),
    {
      onSuccess: async (legalRepresentativeRes, legalRepresentative) => {
        await Promise.all(
          legalRepresentative.files?.map(async (file: any) => {
            const fileBase64 = await toBase64(file.file);
            const formattedFileForApi: ILegalRepresentativeDocument = {
              file: fileBase64 as string,
              name: file.file.name,
              local_representative: legalRepresentativeRes.id!,
              format: file.file.type,
            };
            await createLegalRepresentativeDocumentMutationAsync(
              formattedFileForApi,
            );
            return fileBase64;
          }),
        );
        mySwalSuccess();
      },
      onError: (error) => {
        toast.error(parseErrors(error));
      },
    },
  );

  const redirectIfPropertyTypeNotInformed = () => {
    if (
      !state &&
      !(!!state?.propertyType?.URBAN || !!state?.propertyType?.RURAL)
    ) {
      navigate('/register/property');
    }
  };

  function FormatStringDate(date: string) {
    var day = date?.split('/')[0];
    var month = date?.split('/')[1];
    var year = date?.split('/')[2];

    return year + '-' + ('0' + month).slice(-2) + '-' + ('0' + day).slice(-2);
  }

  const onSubmit = async (isPartial?: boolean) => {
    const { propertyData, ownerData, holderData, legalRepresentative } =
      methods.getValues();

    const owners: IOwners[] | null = await Promise.all(
      ownerData?.map?.(async (owner: any) => {
        const ownerFiles = await Promise.all(
          owner.files?.map(async (file: any) => {
            // const fileBase64 = await toBase64(file.file);
            // TODO CHANGE THE LOGIC OF SENDING FILE
            return { name: file.file.name, file: 'fileBase64' };
          }),
        );

        const ownerFormattedForApi = {
          application_type: owner?.application_type?.value,
          name: owner?.name,
          document_number: owner?.cpfCnpj?.replace(/\D/g, ''),
          identity_document: owner?.identity_document,
          ssp: 'string',
          email: owner?.email,
          birth_date: FormatStringDate(owner?.birth_date),
          mobile_number: owner?.mobile_number?.replace(/\D/g, ''),
          nationality: 'BR',
          marital_status: owner?.marital_status?.value,
          nativity: owner?.nativity,
          address_type: owner?.address_type?.value,
          postal_code: owner?.postal_code?.replace(/\D/g, ''),
          address: owner?.address,
          number: owner?.number,
          neighborhood: owner?.neighborhood,
          complement: owner?.complement || 'Sem complemento',
          state: owner?.state,
          city: owner?.city,
          owner_documents: ownerFiles,
        };

        return ownerFormattedForApi;
      }),
    ).catch(() => {
      return null;
    });

    const holderFiles = await Promise.all(
      holderData?.files?.map(async (file: any) => {
        const fileBase64 = await toBase64(file.file);
        return { name: file.file.name, file: fileBase64 };
      }),
    ).catch(() => {
      return null;
    });

    const property = {
      type: propertyData?.type?.value,
      name: propertyData?.name,
      car_number: propertyData?.car_number || null,
      cae_number: +propertyData?.cae_number,
      size: propertyData?.size?.value,
      institution: propertyData?.institution?.value,
      mobile_number: propertyData?.mobile_number?.replace(/\D/g, ''),
      postal_code: propertyData?.postal_code?.replace(/\D/g, ''),
      address: propertyData?.address,
      number: propertyData?.number,
      neighborhood: propertyData?.neighborhood,
      complement: propertyData?.complement || 'Sem complemento',
      state: propertyData?.state,
      city: propertyData?.city,
      owners,

      holder: holderData && {
        application_type: holderData?.application_type?.value,
        name: holderData?.name,
        document_number: holderData?.cpfCnpj.replace(/\D/g, ''),
        identity_document: holderData?.identity_document,
        ssp: 'string',
        email: holderData?.email,
        birth_date: FormatStringDate(holderData?.birth_date),
        mobile_number: holderData?.mobile_number.replace(/\D/g, ''),
        nationality: 'BR',
        marital_status: holderData?.marital_status?.value,
        nativity: holderData?.nativity,
        address_type: holderData?.address_type?.value,
        postal_code: holderData?.postal_code.replace(/\D/g, ''),
        address: holderData?.address,
        number: holderData?.number,
        neighborhood: holderData?.neighborhood,
        complement: holderData?.complement || 'Sem complemento',
        state: holderData?.state,
        city: holderData?.city,
        owner_documents: holderFiles,
      },
      // holder: owners[0],
    };

    removeEmptyValuesFromObject(property);

    if (isPartial) {
      await createPropertyPartialMutationAsync(property, {
        onSuccess: async (res) => {
          if (!ownerData) {
            return mySwalSuccess();
          }

          await Promise.all(
            ownerData.map(async (owner: any) => {
              const ownerFiles = await Promise.all(
                owner.files.map(async (file: any) => {
                  // const fileBase64 = await toBase64(file.file);
                  return file;
                }),
              );

              const ownerFormattedForApi: IOwners = {
                application_type: owner.application_type.value,
                name: owner.name,
                document_number: owner.cpfCnpj.replace(/\D/g, ''),
                identity_document: owner.identity_document,
                ssp: 'string',
                email: owner.email,
                birth_date: FormatStringDate(owner.birth_date),
                mobile_number: owner.mobile_number.replace(/\D/g, ''),
                nationality: 'BR',
                marital_status: owner.marital_status.value,
                nativity: owner.nativity,
                address_type: owner.address_type.value,
                postal_code: owner.postal_code.replace(/\D/g, ''),
                address: owner.address,
                number: owner.number,
                neighborhood: owner.neighborhood,
                complement: owner.complement || 'Sem complemento',
                state: owner.state,
                city: owner.city,
                property: res.id!,
              };
              await createOwnerMutationAsync({
                body: ownerFormattedForApi,
                files: ownerFiles,
              });

              return ownerFormattedForApi;
            }),
          );

          if (!legalRepresentative) {
            return mySwalSuccess();
          }

          const legalRepresentativeForApi = {
            name: legalRepresentative?.name,
            document_number: legalRepresentative?.cpf?.replace(/\D/g, ''),
            identity_document: legalRepresentative?.identity_document,
            ssp: 'string',
            representation_function:
              legalRepresentative?.representation_function?.value,
            mobile_number: legalRepresentative?.mobile_number?.replace(
              /\D/g,
              '',
            ),
            email: legalRepresentative?.email,
            postal_code: legalRepresentative?.postal_code?.replace(/\D/g, ''),
            address: legalRepresentative?.address,
            number: legalRepresentative?.number,
            neighborhood: legalRepresentative?.neighborhood,
            complement: legalRepresentative?.complement || 'Sem complemento',
            state: legalRepresentative?.state,
            city: legalRepresentative?.city,
            property: res.id!,
          };

          await createLegalRepresentativeMutationAsync({
            body: legalRepresentativeForApi,
            files: legalRepresentative?.files,
          });

          mySwalSuccess();
        },
      });
      return;
    }

    await createPropertyMutationAsync(property, {
      onSuccess: async (res) => {
        await Promise.all(
          ownerData.map(async (owner: any) => {
            const ownerFiles = await Promise.all(
              owner.files.map(async (file: any) => {
                // const fileBase64 = await toBase64(file.file);
                return file;
              }),
            );

            const ownerFormattedForApi: IOwners = {
              application_type: owner.application_type.value,
              name: owner.name,
              document_number: owner.cpfCnpj.replace(/\D/g, ''),
              identity_document: owner.identity_document,
              ssp: 'string',
              email: owner.email,
              birth_date: FormatStringDate(owner.birth_date),
              mobile_number: owner.mobile_number.replace(/\D/g, ''),
              nationality: 'BR',
              marital_status: owner.marital_status.value,
              nativity: owner.nativity,
              address_type: owner.address_type.value,
              postal_code: owner.postal_code.replace(/\D/g, ''),
              address: owner.address,
              number: owner.number,
              neighborhood: owner.neighborhood,
              complement: owner.complement || 'Sem complemento',
              state: owner.state,
              city: owner.city,
              property: res.id!,
            };
            await createOwnerMutationAsync({
              body: ownerFormattedForApi,
              files: ownerFiles,
            });

            return ownerFormattedForApi;
          }),
        );

        const legalRepresentativeForApi = {
          name: legalRepresentative.name,
          document_number: legalRepresentative.cpf.replace(/\D/g, ''),
          identity_document: legalRepresentative.identity_document,
          ssp: 'string',
          representation_function:
            legalRepresentative.representation_function.value,
          mobile_number: legalRepresentative.mobile_number.replace(/\D/g, ''),
          email: legalRepresentative.email,
          postal_code: legalRepresentative.postal_code.replace(/\D/g, ''),
          address: legalRepresentative.address,
          number: legalRepresentative.number,
          neighborhood: legalRepresentative.neighborhood,
          complement: legalRepresentative.complement || 'Sem complemento',
          state: legalRepresentative.state,
          city: legalRepresentative.city,
          property: res.id!,
        };

        createLegalRepresentativeMutationAsync({
          body: legalRepresentativeForApi,
          files: legalRepresentative.files,
        });
      },
    });
  };

  useEffect(() => {
    redirectIfPropertyTypeNotInformed();
  }, []);

  return (
    <>
      {(createPropertyLoading ||
        createLegalRepresentativeDocumentsLoading ||
        createLegalRepresentativeLoading ||
        createOwnerLoading ||
        createOwnerDocumentLoading ||
        createPropertyPartialLoading) && <LoadingModal />}
      <Div
        width={{
          xxsm: '70vw',
          xsm: '80vw',
          md: '100vw',
        }}
        height="calc(100vh - 70px)"
        px={{
          xxsm: '0rem',
          xsm: '1rem',
          sm: '3rem',
          md: '8rem',
          lg: '10rem',
          xl: '12rem"',
        }}
      >
        <Flex
          flexDirection={{ xxs: 'column', md: 'row' }}
          my="2.125rem"
          position="relative"
          style={{ rowGap: '1rem' }}
        >
          <Flex
            marginX={{ xxs: '0', md: 'auto' }}
            alignItems="center"
            flexDirection={{
              xxs: 'column',
              lg: 'row',
            }}
            style={{ rowGap: '1rem' }}
          >
            <DefaultButton
              height="2.125rem"
              minWidth="5.75rem"
              backgroundColor="#D4D8DE"
              border="none"
              borderRadius="100px"
              onClick={() => navigate(-1)}
              cursor="pointer"
              position={{ xxs: 'relative', md: 'absolute' }}
              left="0"
              style={{ alignSelf: 'start' }}
            >
              <Img
                src="/icons/arrow_left.svg"
                size="0.75rem"
                mr="0.25rem"
              ></Img>
              Voltar
            </DefaultButton>
            <Text
              as="h1"
              textAlign="center"
              fontSize={{ xxsm: '1.5rem', sm: '1.75rem' }}
              fontWeight="700"
              lineHeight="34px"
              color="green-primary-700"
            >
              Cadastrar Propriedade
            </Text>
          </Flex>
        </Flex>
        <FormProvider {...methods}>
          <Div
            width="100%"
            maxHeight="3000px"
            mt={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '1.5rem',
            }}
            borderBottom="2px solid #afb7c2"
            p="0.5rem"
          >
            <Header pages={steps} currentPage={currentPage} />
            <Flex width="100%" maxHeight="3000px" justifyContent="center" p="2">
              {
                <currentPage.Component
                  methods={methods}
                ></currentPage.Component>
              }
            </Flex>
          </Div>
          <Footer
            currentPage={currentPage}
            pages={steps}
            pageReducer={dispatch}
            onSubmit={onSubmit}
          />
        </FormProvider>
      </Div>
    </>
  );
};

export default RegisterPropertyForm;
