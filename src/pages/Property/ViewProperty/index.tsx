import { useEffect, useReducer } from 'react';
import { useParams } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import { IpageCustom, reducer } from 'reducers/page';
import Header from 'components/Forms/MultiStep/Header';
import Footer from 'components/Forms/MultiStep/Footer';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import Div from 'components/styled/Containers/Div';
import { yupResolver } from '@hookform/resolvers/yup';
import { mergeValidationSchemas } from 'utils/yup';
import { getPropertyById } from 'services/http/properties';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { IProperties } from 'types/Properties';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import steps from 'pages/RegisterPropertyForm/steps';
import { IOwners } from 'types/Owner';
import { getOwnerById, getOwnerDocumentByID } from 'services/http/owner';
import { IDocument } from 'services/http/document';
import { dataUrlToFile } from 'utils/file';
import { ILegalRepresentative } from 'types/LegalRepresentative';
import {
  getLegalRepresentativeById,
  getLegalRepresentativeDocumentById,
  ILegalRepresentativeDocumentRes,
} from 'services/http/legalRepresentative';

const ViewPropertyForm = () => {
  const { id } = useParams();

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
            fileFromApi.type,
          );
          return {
            name: fileConvertedBack.name,
            file: fileConvertedBack,
            wasUploaded: true,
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
        files: tempFiles,
      });
    } else {
      tempOwners = {
        ...ownerData,
        cpfCnpj: ownerData.document_number,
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
      await Promise.all(
        res.owners.map(async (owner) => {
          await getOwnerByIdMutation(owner.id!, {
            onSuccess: (ownerRes) => {
              setOwnerData(ownerRes, 'ownerData');
              return;
            },
            onError: () => console.log('erro'),
          });
          return;
        }),
      );
      await getOwnerByIdMutation(res.holder, {
        onSuccess: (holderRes) => {
          setOwnerData(holderRes, 'holderData');
        },
      });

      await getLegalRepresentativeByIdMutation(
        res.local_representatives[0].id!,
        {
          onSuccess: (legalRepresentativeRes) => {
            setLegalRepresentativeData(legalRepresentativeRes);
          },
        },
      );
    },
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  const onSubmit = async () => {};
  useEffect(() => {
    methods.setValue('propertyData', data);
  }, [data, methods]);

  return (
    <>
      {(isLoading ||
        isGetOwnerLoading ||
        isGetDocumentLoading ||
        isGetLegalRepresentativeLoading ||
        isGetLegalRepresentativeDocumentLoading) && <LoadingModal />}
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
        <Text
          as="h1"
          mt="1rem"
          fontSize="1.6rem"
          color="green-primary-700"
          textAlign="center"
        >
          Visualizar Propriedade
        </Text>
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
                    isDisabled={true}
                  ></currentPage.Component>
                )}
            </Flex>
          </Div>
          <Footer
            currentPage={currentPage}
            pages={steps}
            pageReducer={dispatch}
            onSubmit={onSubmit}
            isDisabled={true}
          />
        </FormProvider>
      </Div>
    </>
  );
};

export { ViewPropertyForm };
