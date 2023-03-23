import React, { useEffect, useState } from 'react';
import Flex from 'components/styled/Containers/Flex';
import Div from 'components/styled/Containers/Div';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import FormInput from 'components/Inputs/FormInput';
import { useForm } from 'react-hook-form';
import { ISolicitation } from 'types/Solicitation';
import { dataUrlToFile } from 'utils/file';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import {
  IDocument,
  IFrameworkSolicitationDocumentQuery,
  getFrameworkSolicitationDocument,
} from 'services/http/document';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';

interface RequiredFile {
  id: string;
  name: string;
  fileUploaded?: File;
}

interface Props {
  isDisabled?: boolean;
  solicitation?: ISolicitation;
}

const Activity = ({ isDisabled, solicitation }: Props) => {
  const { register } = useForm();
  const [requiredFiles, setRequiredFiles] = useState<Array<RequiredFile>>([]);

  const {
    mutateAsync: getFrameworkSolicitationDocumentMutation,
    isLoading: isDocumentLoading,
  } = useMutation<
    IDocument[],
    AxiosError<ResponseErrors>,
    IFrameworkSolicitationDocumentQuery
  >((mutation) => getFrameworkSolicitationDocument(mutation), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const setFiles = async () => {
    const tempFiles: RequiredFile[] = await Promise.all(
      solicitation!.documents.map(async (document, index) => {
        const files = await getFrameworkSolicitationDocumentMutation({
          id: document,
        });

        const file = files[0];

        const formattedFile: any = await dataUrlToFile(
          file.file,
          file.name,
          file.application_type,
        );

        return {
          id: String(index),
          name: file.name,
          fileUploaded: formattedFile as File,
        };
      }),
    );

    setRequiredFiles(tempFiles);
  };

  useEffect(() => {
    if (solicitation?.documents && solicitation.documents?.length < 1) return;

    setFiles();
  }, [solicitation]);

  return (
    <>
      {isDocumentLoading && <LoadingModal />}
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Flex
          maxHeight={{
            xxsm: '40rem',
            xsm: '40rem',
            md: '35rem',
            lg: '25rem',
          }}
          width={{
            xxsm: '100%',
            xsm: '90%',
            md: '90%',
            lg: '90%',
            xl: '80%',
          }}
          flexDirection="column"
          mt="1.5rem"
          py="1rem"
          bg="dark-primary-50"
          borderRadius="0.75rem"
        >
          <Flex
            width="100%"
            flexDirection="row"
            justifyContent="space-around"
            flexWrap={{
              xxsm: 'wrap',
              xsm: 'wrap',
              lg: 'nowrap',
            }}
          >
            <Div
              as="label"
              width={{
                xxsm: '80%',
                xsm: '80%',
                sm: '40%',
                md: '40%',
                lg: '22%',
                xl: '20%',
              }}
              mt={{
                xxsm: '0rem',
                xsm: '0rem',
                md: '0rem',
                lg: '0rem',
              }}
            >
              <FormInput
                label="Divisão"
                validationName="division"
                register={register}
                value={solicitation?.division?.name}
                disabled={isDisabled}
              />
            </Div>{' '}
            <Div
              as="label"
              width={{
                xxsm: '80%',
                xsm: '80%',
                sm: '40%',
                md: '40%',
                lg: '22%',
                xl: '20%',
              }}
              mt={{
                xxsm: '0rem',
                xsm: '0rem',
                md: '0rem',
                lg: '0rem',
              }}
            >
              <FormInput
                label="Grupo"
                validationName="group"
                register={register}
                value={solicitation?.group?.name}
                disabled={isDisabled}
              />
            </Div>{' '}
            <Div
              as="label"
              width={{
                xxsm: '80%',
                xsm: '80%',
                sm: '40%',
                md: '40%',
                lg: '22%',
                xl: '20%',
              }}
              mt={{
                xxsm: '1.5rem',
                xsm: '1.5rem',
                md: '1rem',
                lg: '0rem',
              }}
            >
              <FormInput
                label="Atividade"
                validationName="activity"
                register={register}
                value={solicitation?.activity?.name}
                disabled={isDisabled}
              />
            </Div>{' '}
            <Div
              as="label"
              width={{
                xxsm: '80%',
                xsm: '80%',
                sm: '40%',
                md: '40%',
                lg: '22%',
                xl: '20%',
              }}
              mt={{
                xxsm: '1.5rem',
                xsm: '1.5rem',
                md: '1rem',
                lg: '0rem',
              }}
            >
              <FormInput
                label="Tipologia da Licença"
                validationName="typology"
                register={register}
                value={solicitation?.typology?.name}
                disabled={isDisabled}
              />
            </Div>
          </Flex>

          {requiredFiles && (
            <>
              <Div
                mt="0.8rem"
                height="100%"
                overflowY="auto"
                px="1rem"
                className="scroll_table"
              >
                {requiredFiles.map((requiredFile) => (
                  <Grid
                    key={requiredFile.id}
                    gridTemplateColumns="repeat(3, 1fr)"
                    bg="dark-primary-100"
                    mb="1rem"
                    px={{
                      xxsm: '0',
                      xsm: '0',
                      sm: '0.5rem',
                    }}
                    borderRadius="0.5rem"
                  >
                    <Flex alignItems="center">
                      <Img
                        src={`${
                          requiredFile.fileUploaded
                            ? '/icons/green_circle_check_icon.svg'
                            : '/icons/file_rounded_blue_icon.svg'
                        }`}
                        width="1.5rem"
                        height="45px"
                      />
                      <Text
                        ml="0.5rem"
                        fontSize={{
                          xxsm: '0.6rem',
                          xsm: '0.9rem',
                          sm: '0.9rem',
                          md: '0.9rem',
                          lg: '0.9rem',
                          xl: '0.9rem',
                        }}
                      >
                        {requiredFile.name}
                      </Text>
                    </Flex>

                    <Div justifySelf="center">
                      {requiredFile.fileUploaded && (
                        <>
                          <Text
                            display={{
                              xxsm: 'none',
                              xsm: 'none',
                              md: 'block',
                            }}
                            pt="0.8rem"
                            fontWeight="bolder"
                            fontSize={{
                              xxsm: '0.6rem',
                              xsm: '0.9rem',
                              sm: '0.9rem',
                              md: '0.9rem',
                              lg: '0.9rem',
                              xl: '0.9rem',
                            }}
                          >
                            {requiredFile.fileUploaded.name}
                          </Text>
                        </>
                      )}
                    </Div>
                    <Flex
                      alignItems="center"
                      justifyContent="center"
                      justifySelf="center"
                    >
                      {requiredFile.fileUploaded && (
                        <Img
                          src="/icons/eye_icon.svg"
                          ml="1rem"
                          cursor="pointer"
                          onClick={() => {
                            console.log(requiredFile);

                            window.open(
                              URL.createObjectURL(requiredFile.fileUploaded!),
                              '_blank',
                            );
                          }}
                        />
                      )}
                    </Flex>
                  </Grid>
                ))}
              </Div>
            </>
          )}
        </Flex>
      </Flex>
    </>
  );
};

export { Activity };
