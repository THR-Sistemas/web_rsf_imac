import { useEffect, useReducer } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { IpageCustom, reducer } from 'reducers/page';
import Header from 'components/Forms/MultiStep/Header';
import Footer from 'components/Forms/MultiStep/Footer';
import Flex from 'components/styled/Containers/Flex';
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
import steps from './steps';
import { ITask } from 'types/Task';

interface Props {
  propertyId?: string;
  task?: ITask;
}

const AnalyzeTaskProcessForm = ({ propertyId, task }: Props) => {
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
    isIdle: isGetDocumentIdle,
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
    isIdle: isGetLegalRepresentativeDocumentIdle,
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
  >(['getProperty'], () => getPropertyById(propertyId!), {
    onSuccess: async (res) => {
      await Promise.all(
        res.owners.map(async (owner) => {
          await getOwnerByIdMutation(owner.id!, {
            onSuccess: (ownerRes) => {
              setOwnerData(ownerRes, 'ownerData');
              return;
            },
            onError: () => {
              console.log('erro');
            },
          });
          return;
        }),
      );
      if (res.holder) {
        await getOwnerByIdMutation(res.holder, {
          onSuccess: (holderRes) => {
            setOwnerData(holderRes, 'holderData');
          },
        });
      }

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
        isGetLegalRepresentativeDocumentLoading ||
        isGetDocumentIdle ||
        isGetLegalRepresentativeDocumentIdle) && <LoadingModal />}
      <Div width="100%" height="calc(100vh - 70px)">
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
                !isGetLegalRepresentativeDocumentLoading &&
                !isGetDocumentIdle &&
                !isGetLegalRepresentativeDocumentIdle && (
                  <currentPage.Component
                    methods={methods}
                    solicitation={task?.solicitation}
                    task={task}
                    isDisabled={true}
                  ></currentPage.Component>
                )}
            </Flex>
          </Div>
          <Footer
            currentPage={currentPage}
            pages={steps}
            pageReducer={dispatch}
            isDisabled={true}
            onSubmit={onSubmit}
          />
        </FormProvider>
      </Div>
    </>
  );
};

export { AnalyzeTaskProcessForm };
