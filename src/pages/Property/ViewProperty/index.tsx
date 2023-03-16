import { useEffect, useReducer, useState } from 'react';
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
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Img from 'components/styled/Images/Img';
import { format } from 'date-fns';

const ViewPropertyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [isFunctionaLoading, setIsFunctionaLoading] = useState(false);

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
    setIsFunctionaLoading(true);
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
    setIsFunctionaLoading(false);
  };

  const setLegalRepresentativeData = async (
    legalRepresentative: ILegalRepresentative,
  ) => {
    setIsFunctionaLoading(true);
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
    setIsFunctionaLoading(false);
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
        isFunctionaLoading ||
        isGetDocumentIdle ||
        isGetLegalRepresentativeDocumentIdle) && <LoadingModal />}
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
              Visualizar Propriedade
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
                !isGetLegalRepresentativeDocumentLoading &&
                !isFunctionaLoading &&
                !isGetDocumentIdle &&
                !isGetLegalRepresentativeDocumentIdle && (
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
