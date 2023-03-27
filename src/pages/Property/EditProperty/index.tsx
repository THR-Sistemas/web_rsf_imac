import { useEffect, useReducer } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import { IpageCustom, reducer } from 'reducers/page';
import Header from 'components/Forms/MultiStep/Header';
import Footer from 'components/Forms/MultiStep/Footer';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import Div from 'components/styled/Containers/Div';
import { yupResolver } from '@hookform/resolvers/yup';
import { mergeValidationSchemas } from 'utils/yup';
import {
  getPropertyById,
  patchProperty,
  putProperty,
} from 'services/http/properties';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { IProperties, IPropertiesRegister } from 'types/Properties';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import steps from 'pages/RegisterPropertyForm/steps';
import { IOwners } from 'types/Owner';
import {
  getOwnerById,
  getOwnerDocumentByID,
  IOwnerDocument,
  postOwner,
  postOwnerDocument,
  patchOwner,
  patchOwnerDocument,
  deleteOwner,
} from 'services/http/owner';
import { IDocument } from 'services/http/document';
import { dataUrlToFile, toBase64 } from 'utils/file';
import {
  ILegalRepresentative,
  ILegalRepresentativeDocument,
} from 'types/LegalRepresentative';
import {
  getLegalRepresentativeById,
  getLegalRepresentativeDocumentById,
  ILegalRepresentativeDocumentRes,
  postLegalRepresentative,
  postLegalRepresentativeDocument,
} from 'services/http/legalRepresentative';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Img from 'components/styled/Images/Img';
import { removeEmptyValuesFromObject } from 'utils/object';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { format } from 'date-fns';

const EditPropertyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const mySwalSuccess = () =>
    MySwal.fire({
      title: <p>Edição salva com sucesso!</p>,
      icon: 'success',
      showConfirmButton: true,
      didClose: () => {
        navigate('/properties');
      },
    });

  const initialState = (pages: Array<IpageCustom>) => {
    return pages[0];
  };

  const [currentPage, dispatch] = useReducer(reducer, steps, initialState);

  const methods = useForm({
    resolver: yupResolver(mergeValidationSchemas(steps)),
  });

  const {
    mutateAsync: getDocumentByIdMutation,
    isLoading: isGetDocumentLoading,
  } = useMutation<IDocument, AxiosError<ResponseErrors>, string>(
    (documentId) => getOwnerDocumentByID(documentId),
    {
      onError: (error) => {
        toast.error(parseErrors(error));
      },
    },
  );

  const {
    mutateAsync: getLegalRepresentativeDocumentByIdMutation,
    isLoading: isGetLegalRepresentativeDocumentLoading,
  } = useMutation<
    ILegalRepresentativeDocumentRes,
    AxiosError<ResponseErrors>,
    string
  >((documentId) => getLegalRepresentativeDocumentById(documentId), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const setOwnerData = async (
    ownerData: IOwners,
    objectName: 'ownerData' | 'holderData',
  ) => {
    let tempFiles;
    if (ownerData.owner_documents) {
      tempFiles = await Promise.all(
        ownerData.owner_documents.map(async (document) => {
          const fileFromApi = await getDocumentByIdMutation(document);

          const fileConvertedBack = await dataUrlToFile(
            fileFromApi.file,
            fileFromApi.name,
            fileFromApi.application_type,
          );

          return {
            id: fileFromApi.id,
            name: fileConvertedBack.name,
            file: fileConvertedBack,
            wasUploaded: true,
            application_type: fileFromApi.application_type,
          };
        }),
      );
    }

    let tempOwners =
      objectName === 'ownerData'
        ? methods.getValues(objectName) || []
        : methods.getValues(objectName);

    if (Array.isArray(tempOwners)) {
      tempOwners.push({
        ...ownerData,
        cpfCnpj: ownerData?.document_number,
        birth_date: format(new Date(ownerData.birth_date), 'dd/MM/yyyy'),
        files: tempFiles,
      });
    } else {
      tempOwners = {
        ...ownerData,
        cpfCnpj: ownerData.document_number,
        birth_date: format(new Date(ownerData.birth_date), 'dd/MM/yyyy'),
        files: tempFiles,
      };
    }
    methods.setValue(objectName, tempOwners);
  };

  const setLegalRepresentativeData = async (
    legalRepresentative: ILegalRepresentative,
  ) => {
    let tempFiles;
    if (legalRepresentative.local_representative_documents) {
      tempFiles = await Promise.all(
        legalRepresentative.local_representative_documents.map(
          async (document) => {
            const fileFromApi =
              await getLegalRepresentativeDocumentByIdMutation(document);
            const fileConvertedBack = await dataUrlToFile(
              fileFromApi.file,
              fileFromApi.name,
              fileFromApi.format,
            );
            return {
              name: fileConvertedBack.name,
              file: fileConvertedBack,
              wasUploaded: true,
            };
          },
        ),
      );
    }

    let tempLegalRepresentative = methods.getValues('legalRepresentative');

    tempLegalRepresentative = {
      ...legalRepresentative,
      cpf: legalRepresentative.document_number,
      files: tempFiles,
    };

    methods.setValue('legalRepresentative', tempLegalRepresentative);
  };

  const { mutateAsync: getOwnerByIdMutation, isLoading: isGetOwnerLoading } =
    useMutation<IOwners, AxiosError<ResponseErrors>, string>(
      (ownerId) => getOwnerById(ownerId),
      {
        onError: (error) => {
          toast.error(parseErrors(error));
        },
      },
    );

  const {
    mutateAsync: getLegalRepresentativeByIdMutation,
    isLoading: isGetLegalRepresentativeLoading,
  } = useMutation<ILegalRepresentative, AxiosError<ResponseErrors>, string>(
    (legalRepresentativeId) =>
      getLegalRepresentativeById(legalRepresentativeId),
    {
      onError: (error) => {
        toast.error(parseErrors(error));
      },
    },
  );

  const { data, isLoading } = useQuery<
    IProperties,
    AxiosError<ResponseErrors>,
    IProperties
  >(['getProperty'], () => getPropertyById(id!), {
    onSuccess: async (res) => {
      for (const owner of res.owners) {
        await getOwnerByIdMutation(owner.id!, {
          onSuccess: (ownerRes) => {
            setOwnerData(ownerRes, 'ownerData');
            return;
          },
          onError: () => {
            console.log('erro');
          },
        });
      }

      if (res.holder) {
        await getOwnerByIdMutation(res.holder, {
          onSuccess: (holderRes) => {
            setOwnerData(holderRes, 'holderData');
          },
        });
      }
      if (res.local_representatives.length > 0) {
        await getLegalRepresentativeByIdMutation(
          res.local_representatives[0].id!,
          {
            onSuccess: (legalRepresentativeRes) => {
              setLegalRepresentativeData(legalRepresentativeRes);
            },
          },
        );
      }
    },
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const {
    mutateAsync: putPropertyMutationAsync,
    isLoading: putPropertyLoading,
  } = useMutation<
    IPropertiesRegister,
    AxiosError<ResponseErrors>,
    { id: string; body: IPropertiesRegister }
  >((property) => putProperty(property.id, property.body), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutateAsync: patchPropertyMutationAsync,
    isLoading: patchPropertyLoading,
  } = useMutation<
    IPropertiesRegister,
    AxiosError<ResponseErrors>,
    { id: string; body: Partial<IPropertiesRegister> }
  >((property) => patchProperty(property.id, property.body), {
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
    mutateAsync: patchOwnerDocumentMutationAsync,
    isLoading: patchOwnerDocumentLoading,
  } = useMutation<
    IOwnerDocument,
    AxiosError<ResponseErrors>,
    { id: string; body: Partial<IOwnerDocument> }
  >((document) => patchOwnerDocument(document.id, document.body), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutateAsync: deleteOwnerMutationAsync,
    isLoading: deleteOwnerLoading,
  } = useMutation<{}, AxiosError<ResponseErrors>, string>(
    (ownerId) => deleteOwner(ownerId),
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
            application_type: file.file.application_type,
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

  const { mutateAsync: putOwnerMutationAsync, isLoading: putOwnerLoading } =
    useMutation<
      IOwners,
      AxiosError<ResponseErrors>,
      { body: Partial<IOwners>; files: any[] }
    >((owner) => patchOwner(owner.body.id!, owner.body), {
      onSuccess: async (res, { body, files }) => {
        await Promise.all(
          files?.map(async (file: any, index) => {
            const fileId = file?.id;
            const fileBase64 = await toBase64(file.file);
            const formattedFileForApi: IOwnerDocument = {
              file: fileBase64 as string,
              name: file.file.name,
              owner: res.id!,
              application_type: file.file.type,
            };
            if (!fileId) {
              const foundOwner = data?.owners.find(
                (found) => found.id === body.id,
              );
              if (foundOwner && foundOwner?.owner_documents?.[index]) {
                await patchOwnerDocumentMutationAsync({
                  id: foundOwner?.owner_documents?.[index],
                  body: formattedFileForApi,
                });
              } else {
                await createOwnerDocumentMutationAsync(formattedFileForApi);
              }
            }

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
          ...owner,
          application_type: owner?.application_type?.value,
          document_number: owner?.cpfCnpj?.replace(/\D/g, ''),
          ssp: 'string',
          birth_date: FormatStringDate(owner?.birth_date),
          mobile_number: owner?.mobile_number?.replace(/\D/g, ''),
          nationality: 'BR',
          marital_status: owner?.marital_status?.value,
          address_type: owner?.address_type?.value,
          postal_code: owner?.postal_code?.replace(/\D/g, ''),
          complement: owner?.complement || 'Sem complemento',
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
      ...propertyData,
      type: propertyData?.type?.value,
      car_number: propertyData?.car_number || null,
      cae_number: +propertyData?.cae_number,
      size: propertyData?.size?.value,
      institution: propertyData?.institution?.value,
      mobile_number: propertyData?.mobile_number?.replace(/\D/g, ''),
      postal_code: propertyData?.postal_code?.replace(/\D/g, ''),
      complement: propertyData?.complement || 'Sem complemento',
      owners,

      holder: holderData && {
        ...holderData,
        application_type: holderData?.application_type?.value,
        document_number: holderData?.cpfCnpj.replace(/\D/g, ''),
        ssp: 'string',
        birth_date: FormatStringDate(holderData?.birth_date),
        mobile_number: holderData?.mobile_number.replace(/\D/g, ''),
        nationality: 'BR',
        marital_status: holderData?.marital_status?.value,
        address_type: holderData?.address_type?.value,
        postal_code: holderData?.postal_code.replace(/\D/g, ''),
        complement: holderData?.complement || 'Sem complemento',
        owner_documents: holderFiles,
      },
      // holder: owners[0],
    };

    removeEmptyValuesFromObject(property);

    if (isPartial) {
      await patchPropertyMutationAsync(
        { id: id!, body: property },
        {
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
                  ...owner,
                  application_type: owner.application_type.value,
                  document_number: owner.cpfCnpj.replace(/\D/g, ''),
                  ssp: 'string',
                  birth_date: FormatStringDate(owner.birth_date),
                  mobile_number: owner.mobile_number.replace(/\D/g, ''),
                  nationality: 'BR',
                  marital_status: owner.marital_status.value,
                  address_type: owner.address_type.value,
                  postal_code: owner.postal_code.replace(/\D/g, ''),
                  complement: owner.complement || 'Sem complemento',
                  property: res.id!,
                };
                const ownerFound = res?.owners?.find(
                  (found) =>
                    ownerFormattedForApi.document_number ===
                    found.document_number,
                );

                if (res?.owners && res?.owners?.length > 0) {
                  for (const ownerBeforeChanges of res?.owners) {
                    if (
                      !ownerData.some(
                        (ownerFiltered: IOwners) =>
                          ownerFiltered.id === ownerBeforeChanges.id,
                      )
                    ) {
                      await deleteOwnerMutationAsync(ownerBeforeChanges.id!);
                    }
                  }
                }

                if (ownerFound) {
                  await putOwnerMutationAsync({
                    body: ownerFormattedForApi,
                    files: ownerFiles,
                  });
                } else {
                  await createOwnerMutationAsync({
                    body: ownerFormattedForApi,
                    files: ownerFiles,
                  });
                }

                return ownerFormattedForApi;
              }),
            );

            if (!legalRepresentative) {
              return mySwalSuccess();
            }

            const legalRepresentativeForApi = {
              ...legalRepresentative,
              document_number: legalRepresentative?.cpf?.replace(/\D/g, ''),
              ssp: 'string',
              representation_function:
                legalRepresentative?.representation_function?.value,
              mobile_number: legalRepresentative?.mobile_number?.replace(
                /\D/g,
                '',
              ),
              postal_code: legalRepresentative?.postal_code?.replace(/\D/g, ''),
              complement: legalRepresentative?.complement || 'Sem complemento',
              property: res.id!,
            };

            await createLegalRepresentativeMutationAsync({
              body: legalRepresentativeForApi,
              files: legalRepresentative?.files,
            });

            mySwalSuccess();
          },
        },
      );
      return;
    }

    await putPropertyMutationAsync(
      { id: id!, body: { ...property, is_partial: false } },
      {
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
                ...owner,
                application_type: owner.application_type.value,
                document_number: owner.cpfCnpj.replace(/\D/g, ''),
                ssp: 'string',
                birth_date: FormatStringDate(owner.birth_date),
                mobile_number: owner.mobile_number.replace(/\D/g, ''),
                nationality: 'BR',
                marital_status: owner.marital_status.value,
                address_type: owner.address_type.value,
                postal_code: owner.postal_code.replace(/\D/g, ''),
                complement: owner.complement || 'Sem complemento',
                property: res.id!,
              };
              const ownerFound = res?.owners?.find(
                (found) =>
                  ownerFormattedForApi.document_number ===
                  found.document_number,
              );

              if (res?.owners && res?.owners?.length > 0) {
                for (const ownerBeforeChanges of res?.owners) {
                  if (
                    !ownerData.some(
                      (ownerFiltered: IOwners) =>
                        ownerFiltered.id === ownerBeforeChanges.id,
                    )
                  ) {
                    await deleteOwnerMutationAsync(ownerBeforeChanges.id!);
                  }
                }
              }

              if (ownerFound) {
                await putOwnerMutationAsync({
                  body: ownerFormattedForApi,
                  files: ownerFiles,
                });
              } else {
                await createOwnerMutationAsync({
                  body: ownerFormattedForApi,
                  files: ownerFiles,
                });
              }

              return ownerFormattedForApi;
            }),
          );

          const legalRepresentativeForApi = {
            ...legalRepresentative,
            document_number: legalRepresentative.cpf.replace(/\D/g, ''),
            ssp: 'string',
            representation_function:
              legalRepresentative.representation_function.value,
            mobile_number: legalRepresentative.mobile_number.replace(/\D/g, ''),
            postal_code: legalRepresentative.postal_code.replace(/\D/g, ''),
            complement: legalRepresentative.complement || 'Sem complemento',
            property: res.id!,
          };

          createLegalRepresentativeMutationAsync({
            body: legalRepresentativeForApi,
            files: legalRepresentative.files,
          });
        },
      },
    );
  };

  useEffect(() => {
    methods.setValue('propertyData', data);
  }, [data, methods]);

  return (
    <>
      {(isLoading ||
        isGetOwnerLoading ||
        isGetDocumentLoading ||
        isGetLegalRepresentativeLoading ||
        isGetLegalRepresentativeDocumentLoading ||
        putPropertyLoading ||
        patchPropertyLoading ||
        createLegalRepresentativeDocumentsLoading ||
        createOwnerDocumentLoading ||
        createOwnerLoading ||
        createLegalRepresentativeLoading ||
        putOwnerLoading ||
        patchOwnerDocumentLoading ||
        deleteOwnerLoading) && <LoadingModal />}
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
              Editar Propriedade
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
              {!isLoading &&
                !isGetOwnerLoading &&
                !isGetDocumentLoading &&
                !isGetLegalRepresentativeLoading &&
                !isGetLegalRepresentativeDocumentLoading && (
                  <currentPage.Component
                    methods={methods}
                  ></currentPage.Component>
                )}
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

export { EditPropertyForm };
