import React, { useEffect } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useFormContext } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { QuillToolbar, publicationModelModules, formats } from 'utils/toolBar';
import 'react-quill/dist/quill.snow.css';
import Div from 'components/styled/Containers/Div';
import { ITask } from 'types/Task';
import { IStepsProps } from 'types/Stepper';
import { ErrorMessage } from '@hookform/error-message';
import { ErrorText } from 'components/styled/Texts/ErrorText';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getAllProtocols } from 'services/http/protocol';
import { IProtocol } from 'types/Protocol';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { ProtocolEnum } from 'utils/enums/protocols.enum';
import { IPaginate } from 'types/Pagination';

interface Props extends IStepsProps {
  task: ITask;
  taskData?: string;
}

const PublicationModelStep = ({ isDisabled, taskData }: Props) => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const {
    isLoading: publicationModelDataLoading,
    isRefetching: isPublicationModelDataRefetching,
  } = useQuery<
    IPaginate<IProtocol>,
    AxiosError<ResponseErrors>,
    IPaginate<IProtocol>
  >(
    ['getAllPublicationModelsProtocols'],
    () =>
      getAllProtocols({
        limit: 999,
        offset: 0,
        template_type: ProtocolEnum.ModeloDePublicacao,
      }),
    {
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  useEffect(() => {
    if (!taskData) return;

    setValue('publicationModel', taskData!);
  }, [setValue, taskData]);

  return (
    <>
      {(publicationModelDataLoading || isPublicationModelDataRefetching) && (
        <LoadingModal />
      )}
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Div width="100%" mb="1.5rem">
          <Controller
            name="publicationModel"
            control={control}
            render={({ field: { onChange, value } }) => (
              <>
                <QuillToolbar quillId="publicationModelToolbar" hasVariables />
                <ReactQuill
                  theme="snow"
                  value={value}
                  onChange={onChange}
                  modules={publicationModelModules}
                  formats={formats}
                  placeholder=""
                  readOnly={isDisabled}
                  style={{ cursor: isDisabled ? 'not-allowed' : 'initial' }}
                />
              </>
            )}
          />
          <ErrorMessage
            errors={errors}
            name="publicationModel"
            render={({ message }) => (
              <ErrorText color="red-negative">{message}</ErrorText>
            )}
          />
        </Div>
      </Flex>
    </>
  );
};

export { PublicationModelStep };
