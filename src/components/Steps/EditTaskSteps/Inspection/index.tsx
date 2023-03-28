import React, { useState } from 'react';
import Flex from 'components/styled/Containers/Flex';
import Div from 'components/styled/Containers/Div';
import { useForm, Controller } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { modules, formats } from 'utils/editor';
import {
  getAllInspections,
  getAllInspectionsDocument,
  IGetAllInspections,
  IInspectionDocument,
  IPostInspection,
  postInspection,
  postInspectionDocument,
} from 'services/http/inspection';
import { IInspection } from 'types/Inspection';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { LoadingModal } from 'components/LoadingModal';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { ITask } from 'types/Task';
import Text from 'components/styled/Texts/Text';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import DefaultButton from 'components/Buttons/DefaultButton';
import { dataUrlToFile, toBase64 } from 'utils/file';
import { IPaginate } from 'types/Pagination';

interface IFile {
  file: File | null;
  name: string;
  wasUploaded: boolean;
}

interface IForm {
  text?: string;
  files?: IFile[];
}

interface Props {
  task: ITask;
}

const Inspection = ({ task }: Props) => {
  const { setValue, control, handleSubmit } = useForm<IForm>();

  const [files, setFiles] = useState<IFile[]>([
    { wasUploaded: false, name: '', file: null },
  ]);

  const isWaiting = task.status !== 'aguardando_analise_tecnica';
  const isFinished = task.status === 'licenca_emitida';

  const MySwal = withReactContent(Swal);

  const { mutate: getDocuments, isLoading: areInspectionsDocuments } =
    useMutation<
      IPaginate<Partial<IInspectionDocument>>,
      AxiosError<ResponseErrors>,
      string
    >(
      (id) =>
        getAllInspectionsDocument({
          inspection: id!,
          limit: 999,
          offset: 0,
        }),
      {
        onSuccess: async (res) => {
          if (!res.results) return;

          let tempFiles;

          tempFiles = await Promise.all(
            res!.results!.map(async (document) => {
              const fileFromApi = document;

              const fileConvertedBack = await dataUrlToFile(
                fileFromApi.file!,
                fileFromApi.name!,
                fileFromApi.application_type!,
              );

              return {
                name: fileConvertedBack.name,
                file: fileConvertedBack,
                wasUploaded: true,
              };
            }),
          );

          setFiles(tempFiles);
        },
        onError: (error) => toast.error(error.message),
      },
    );

  const {
    isLoading: areInspectionsLoading,
    isRefetching: isRefetchingInspectionData,
  } = useQuery<
    IPaginate<IGetAllInspections>,
    AxiosError<ResponseErrors>,
    IPaginate<IGetAllInspections>
  >(
    ['getAllInspections'],
    () => getAllInspections({ limit: 999, offset: 0, task: task!.id! }),
    {
      onSuccess: (res) => {
        if (res?.results[0]?.id) {
          getDocuments(res?.results[0]?.id!);
          setValue('text', res?.results[0]?.text!);
        }
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  const {
    mutateAsync: createInspectionDocumentMutationAsync,
    isLoading: createInspectionDocumentLoading,
  } = useMutation<
    IInspectionDocument,
    AxiosError<ResponseErrors>,
    IInspectionDocument
  >((document) => postInspectionDocument(document), {
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const {
    mutateAsync: postInspectionMutation,
    isLoading: isPostInspectionLoading,
  } = useMutation<IInspection, AxiosError<ResponseErrors>, IPostInspection>(
    (body) => postInspection(body),
    {
      onSuccess: async (res) => {
        await Promise.all(
          files?.map(async (file: any) => {
            if (!file.file) return;

            const fileBase64 = await toBase64(file.file);

            const formattedFileForApi: IInspectionDocument = {
              file: fileBase64 as string,
              name: file.file.name!,
              inspection: res.id!,
              application_type: file.file.type!,
            };

            await createInspectionDocumentMutationAsync(formattedFileForApi);

            return fileBase64;
          }),
        );
      },
      onError: (error) => {
        toast.error(parseErrors(error));
      },
      onSettled: (res, err) => {
        if (err) {
          return toast.error(parseErrors(err));
        }
        MySwal.fire({
          title: <p>Vistoria gerada com sucesso!</p>,
          icon: 'success',
          showConfirmButton: true,
        });
      },
    },
  );

  const onSubmit = async ({ text }: IForm) => {
    const formattedDataForAPI: IPostInspection = {
      text,
      task: task.id,
    };

    postInspectionMutation(formattedDataForAPI);
  };

  return (
    <>
      {(isPostInspectionLoading ||
        createInspectionDocumentLoading ||
        areInspectionsLoading ||
        areInspectionsDocuments ||
        isRefetchingInspectionData) && <LoadingModal />}
      <form
        action="post"
        onSubmit={handleSubmit(onSubmit)}
        style={{ height: '100%', width: '100%' }}
      >
        <Flex
          width="100%"
          height="100%"
          flexDirection="column"
          alignItems="center"
        >
          <Div
            width="100%"
            mb="1.5rem"
            cursor={isWaiting || isFinished ? 'not-allowed' : ''}
          >
            <Controller
              name="text"
              control={control}
              render={({ field: { onChange, value } }) => (
                <ReactQuill
                  readOnly={isWaiting || isFinished}
                  theme="snow"
                  value={value}
                  onChange={onChange}
                  modules={modules}
                  formats={formats}
                  placeholder=""
                />
              )}
            />
          </Div>

          <Flex flexDirection="column" width="100%" maxWidth="58rem">
            {files?.length >= 0 &&
              files?.map((file, index) => {
                if (file.wasUploaded) {
                  return (
                    <Flex
                      key={index + file.name}
                      width="100%"
                      mt="1rem"
                      flexDirection={{ xxs: 'column', md: 'row' }}
                    >
                      <Flex
                        width={{
                          md: '90%',
                        }}
                        minHeight={{
                          xxsm: '3.8rem',
                          xsm: '3.8rem',
                          md: '3.5rem',
                        }}
                        alignItems="center"
                        bg="green-primary-200"
                        opacity="1"
                        borderRadius="0.75rem"
                      >
                        <Img
                          src="/icons/green_circle_check_icon.svg"
                          height="50px"
                          width="50px"
                          ml="1rem"
                          mr="1rem"
                        />
                        <Text fontSize="1.1rem" fontWeight="700">
                          Documento: {file.file!.name}
                        </Text>
                      </Flex>
                      <Img
                        src="/icons/eye_icon.svg"
                        ml="1rem"
                        cursor="pointer"
                        onClick={() => {
                          window.open(
                            URL.createObjectURL(file.file!),
                            '_blank',
                          );
                        }}
                      />
                      <Img
                        src="/icons/trash_icon.svg"
                        ml="1rem"
                        cursor="pointer"
                        onClick={async () => {
                          // const tempFiles = structuredClone(files);
                          // tempFiles.splice(index, 1);
                          // return setFiles(tempFiles);

                          let tempFiles;

                          tempFiles = await Promise.all(
                            files!.map(async () => {
                              return {
                                name: '',
                                file: null,
                                wasUploaded: false,
                              };
                            }),
                          );

                          return setFiles(tempFiles);
                        }}
                      />
                    </Flex>
                  );
                }

                return (
                  <Flex
                    key={index + file.name}
                    width="100%"
                    mt="1rem"
                    overflow="auto"
                  >
                    <Flex
                      alignItems="center"
                      width={{
                        md: '90%',
                      }}
                      minHeight={{
                        xxsm: '3.8rem',
                        xsm: '3.8rem',
                        md: '3.5rem',
                      }}
                      bg="dark-primary-50"
                      opacity="1"
                      borderRadius="0.75rem"
                    >
                      <Grid width="100%" gridTemplateColumns={'1fr'}>
                        <Flex
                          flexDirection="row"
                          alignItems="center"
                          pl="1.5rem"
                          cursor={
                            isWaiting || isFinished ? 'not-allowed' : 'pointer'
                          }
                        >
                          <Img
                            src="/icons/file_rounded_blue_icon.svg"
                            mr="1rem"
                          />

                          <Flex
                            fontSize="1.1rem"
                            fontWeight="700"
                            color="blue-positive"
                            mr="0.2rem"
                            cursor={
                              isWaiting || isFinished
                                ? 'not-allowed'
                                : 'pointer'
                            }
                            onClick={async () => {
                              if (isWaiting || isFinished) return;
                              const tempInput = document.createElement('input');
                              tempInput.type = 'file';
                              tempInput.onchange = () => {
                                if (!tempInput.files) {
                                  return;
                                }

                                const newFile = tempInput.files[0];
                                const changedFiles = [...files];

                                changedFiles.splice(index, 1, {
                                  name: files[index].name!,
                                  file: newFile,
                                  wasUploaded: true,
                                });

                                changedFiles.push({
                                  file: null,
                                  name: '',
                                  wasUploaded: false,
                                });

                                setFiles(changedFiles);
                              };

                              tempInput.click();
                            }}
                          >
                            Clique aqui
                          </Flex>
                          <Text fontSize="1.1rem" fontWeight="700">
                            para inserir o documento
                          </Text>
                        </Flex>
                      </Grid>
                    </Flex>
                  </Flex>
                );
              })}
          </Flex>

          <DefaultButton
            width={{
              xxsm: '12rem',
              xsm: '15rem',
              md: '17.5rem',
            }}
            height="2rem"
            backgroundColor="blue-positive"
            mb="1rem"
            mt="2rem"
            cursor={
              isWaiting || isFinished ? 'not-allowed !important' : 'pointer'
            }
            disabled={isWaiting || isFinished}
          >
            Gerar Vistoria
          </DefaultButton>
        </Flex>
      </form>
    </>
  );
};

export { Inspection };
