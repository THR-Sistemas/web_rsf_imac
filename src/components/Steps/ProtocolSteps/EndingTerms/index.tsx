import React, { useEffect } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useFormContext } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { formats, modules } from 'utils/editor';
import Div from 'components/styled/Containers/Div';
import { ITask } from 'types/Task';
import { ErrorMessage } from '@hookform/error-message';
import { ErrorText } from 'components/styled/Texts/ErrorText';
import { IStepsProps } from 'types/Stepper';
import { LoadingModal } from 'components/LoadingModal';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getProtocolById } from 'services/http/protocol';
import { IProtocol } from 'types/Protocol';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';

interface Props extends IStepsProps {
  task: ITask;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const EndingTermsStep = ({ task, isDisabled }: Props) => {
  const id = '339ea854-866d-4903-a5db-aa0476d72aeb';

  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const { data: endingTermsData, isLoading } = useQuery<
    IProtocol,
    AxiosError<ResponseErrors>,
    IProtocol
  >(['getProtocolById', id], () => getProtocolById(id!), {
    onError: (error) => toast.error(parseErrors(error)),
    refetchOnMount: 'always',
  });

  useEffect(() => {
    if (!endingTermsData) return;

    setValue('endingTerms.text', endingTermsData!.html!);
  }, [endingTermsData]);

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
            name="endingTerms.text"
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
            name="endingTerms.text"
            render={({ message }) => (
              <ErrorText color="red-negative">{message}</ErrorText>
            )}
          />
        </Div>
      </Flex>
    </>
  );
};

export { EndingTermsStep };
