import React, { useState } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useForm } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { formats, modules } from 'utils/editor';
import Div from 'components/styled/Containers/Div';
import { toast } from 'react-toastify';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import DefaultButton from 'components/Buttons/DefaultButton';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { IPostOpinion, postOpinion } from 'services/http/opinion';
import { IOpinion } from 'types/Opinion';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { toBase64 } from 'utils/file';
import { LoadingModal } from 'components/LoadingModal';
import { ITask } from 'types/Task';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

interface IForm {
  text: string;
}

interface Props {
  task: ITask;
}

const Feedback = ({ task }: Props) => {
  const { control, handleSubmit } = useForm<IForm>();
  const [file, setFile] = useState<File | null>(null);

  const isWaiting = task.status !== 'aguardando_analise_tecnica';
  const isFinished = task.status === 'licenca_emitida';

  console.log(isWaiting, 'isWaiting');
  console.log(isFinished, 'isFinished');

  const MySwal = withReactContent(Swal);

  const {
    mutateAsync: postFeedbackMutation,
    isLoading: isPostFeedbackLoading,
  } = useMutation<IOpinion, AxiosError<ResponseErrors>, IPostOpinion>(
    (body) => postOpinion(body),
    {
      onSuccess: () => {
        MySwal.fire({
          title: <p>Parecer gerado com sucesso!</p>,
          icon: 'success',
          showConfirmButton: true,
        });
      },
      onError: (error) => {
        toast.error(parseErrors(error));
      },
    },
  );

  const onSubmit = async ({ text }: IForm) => {
    const fileToBase64 = await toBase64(file);

    const formattedDataForAPI: IPostOpinion = {
      file: fileToBase64 as string,
      text,
      task: task.id,
      application_type: file!.type!,
    };

    postFeedbackMutation(formattedDataForAPI);
  };

  return (
    <>
      {isPostFeedbackLoading && <LoadingModal />}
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
            cursor={isWaiting || isFinished ? 'not-allowed' : 'pointer'}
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

          <Flex
            mb="1.5rem"
            width="100%"
            maxWidth="39rem"
            height="80%"
            p="1rem"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            backgroundColor="#F0F0F0"
            borderRadius="0.625rem"
            border="2px dotted #ced4db"
            cursor={isWaiting || isFinished ? 'not-allowed' : 'pointer'}
            onClick={async () => {
              if (isWaiting || isFinished) return;
              const tempInput = document.createElement('input');
              tempInput.type = 'file';
              tempInput.onchange = () => {
                if (!tempInput.files) {
                  return;
                }

                const newFile = tempInput.files[0];
                setFile(newFile);

                if (newFile?.type !== 'application/pdf') {
                  setFile(null);
                  return toast.error('O arquivo deve ser um pdf');
                }
              };
              tempInput.click();
            }}
          >
            <Img
              src="/icons/file_upload_icon.svg"
              height="65px"
              width="65px"
              cursor="pointer"
            />
            {file ? (
              <Text
                mt="1rem"
                color="blue-positive"
                fontWeight="bolder"
                fontSize="1.2rem"
              >
                {file.name}
              </Text>
            ) : (
              <>
                <Text
                  mt="1rem"
                  color="blue-positive"
                  fontWeight="bolder"
                  fontSize="1.2rem"
                >
                  Clique aqui
                </Text>
                <Text textAlign="center">
                  ou arraste o arquivo do <br /> documento
                </Text>
              </>
            )}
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
            cursor={
              isWaiting || isFinished ? 'not-allowed !important' : 'pointer'
            }
            disabled={isWaiting || isFinished}
          >
            Gerar Parecer
          </DefaultButton>
        </Flex>
      </form>
    </>
  );
};

export { Feedback };
