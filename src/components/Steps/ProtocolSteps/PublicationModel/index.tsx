/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useFormContext } from 'react-hook-form';
import { formats, modules } from 'utils/editor';
import 'react-quill/dist/quill.snow.css';
import ReactQuill from 'react-quill';
import Div from 'components/styled/Containers/Div';
import { ITask } from 'types/Task';
import { IStepsProps } from 'types/Stepper';
import { ErrorMessage } from '@hookform/error-message';
import { ErrorText } from 'components/styled/Texts/ErrorText';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getProtocolById } from 'services/http/protocol';
import { IProtocol } from 'types/Protocol';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';

interface Props extends IStepsProps {
  task: ITask;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const PublicationModelStep = ({ task, isDisabled }: Props) => {
  const id = 'f34d3731-3ee8-497a-85c0-a806986eccf7';

  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const { data: publicationModelData, isLoading } = useQuery<
    IProtocol,
    AxiosError<ResponseErrors>,
    IProtocol
  >(['getProtocolById', id], () => getProtocolById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  useEffect(() => {
    if (!publicationModelData) return;

    setValue('publicationModel.text', publicationModelData!.html!);
  }, [publicationModelData]);

  return (
    <>
      {isLoading && <LoadingModal />}
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Div width="100%" mb="1.5rem">
          <Controller
            name="publicationModel.text"
            control={control}
            render={({ field: { onChange, value } }) => (
              <ReactQuill
                theme="snow"
                value={value}
                onChange={onChange}
                modules={modules}
                formats={formats}
                placeholder=""
                readOnly={isDisabled}
                style={{ cursor: isDisabled ? 'not-allowed' : 'initial' }}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="publicationModel.text"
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
