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
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { getAllOpinions, IGetAllOpinions } from 'services/http/opinion';
import { ResponseErrors } from 'utils/parseErrors';
import { dataUrlToFile } from 'utils/file';
import { LoadingModal } from 'components/LoadingModal';
import { ITask } from 'types/Task';
import { SolicitationEnum } from 'utils/enums/solicitations.enum';
import { IPaginate } from 'types/Pagination';

interface IForm {
  text: string;
}

interface Props {
  task: ITask;
  isDisabled: boolean;
}

const Feedback = ({ task, isDisabled }: Props) => {
  const { control, setValue } = useForm<IForm>();
  const [file, setFile] = useState<File | null>(null);

  const isWaiting = task.status !== SolicitationEnum.aguardando_analise_tecnica;

  const handleSets = async (data: IPaginate<IGetAllOpinions>) => {
    if (!data) return;

    setValue('text', data?.results[0]?.text!);

    const base64ToFile = await dataUrlToFile(
      data?.results[0].file!,
      data?.results[0].name! +
        '.' +
        data?.results[0].application_type!.split('/')[1],
    );

    setFile(base64ToFile);
  };

  const { isLoading: areOpinionsLoading, isRefetching } = useQuery<
    IPaginate<IGetAllOpinions>,
    AxiosError<ResponseErrors>,
    IPaginate<IGetAllOpinions>
  >(
    ['getAllOpinions'],
    () => getAllOpinions({ limit: 999, offset: 0, task: task!.id! }),
    {
      onSuccess: (res) => {
        handleSets(res!);
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  return (
    <>
      {(isRefetching || areOpinionsLoading) && <LoadingModal />}
      <form style={{ height: '100%', width: '100%' }}>
        <Flex
          width="100%"
          height="100%"
          flexDirection="column"
          alignItems="center"
        >
          <Div
            width="100%"
            mb="1.5rem"
            cursor={isWaiting || isDisabled ? 'not-allowed' : ''}
          >
            <Controller
              name="text"
              control={control}
              render={({ field: { onChange, value } }) => (
                <ReactQuill
                  readOnly={isWaiting || isDisabled}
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
            cursor={isWaiting || isDisabled ? 'not-allowed' : 'pointer'}
            onClick={async () => {
              if (isWaiting || isDisabled) return;
              const tempInput = document.createElement('input');
              tempInput.type = 'file';
              tempInput.onchange = () => {
                if (!tempInput.files) return;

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
              isWaiting || isDisabled ? 'not-allowed !important' : 'pointer'
            }
            disabled={isWaiting || isDisabled}
          >
            Gerar Parecer
          </DefaultButton>
        </Flex>
      </form>
    </>
  );
};

export { Feedback };
