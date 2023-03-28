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
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { LoadingModal } from 'components/LoadingModal';
import { toast } from 'react-toastify';
import { getAllProtocols, getProtocolById } from 'services/http/protocol';
import { IProtocol } from 'types/Protocol';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { IPaginate } from 'types/Pagination';
import { ProtocolEnum } from 'utils/enums/protocols.enum';

interface Props extends IStepsProps {
  task: ITask;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const TermsStep = ({ task, isDisabled }: Props) => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const {
    mutate: getTermsDataById,
    data: termsDataById,
    isLoading: isTermsDataByIdLoading,
  } = useMutation<IProtocol, AxiosError<ResponseErrors>, string>(
    ['getProtocolById'],
    (id) => getProtocolById(id!),
    {
      onError: (error) => toast.error(parseErrors(error)),
    },
  );

  const { isLoading: isTermsDataLoading, isRefetching: isTermsDataRefetching } =
    useQuery<
      IPaginate<IProtocol>,
      AxiosError<ResponseErrors>,
      IPaginate<IProtocol>
    >(
      ['getAllTermsProtocols'],
      () =>
        getAllProtocols({
          limit: 999,
          offset: 0,
          template_type: ProtocolEnum.TermoDeCompromisso,
        }),
      {
        onSuccess: (res) => {
          getTermsDataById(res?.results[0]?.id!);
        },
        onError: (error) => toast.error(parseErrors(error)),
        refetchOnMount: 'always',
      },
    );

  useEffect(() => {
    if (!termsDataById) return;

    setValue('terms.text', termsDataById!.html!);
  }, [termsDataById]);

  return (
    <>
      {(isTermsDataByIdLoading ||
        isTermsDataLoading ||
        isTermsDataRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Div width="100%" mb="1.5rem">
          <Controller
            name="terms.text"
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
            name="terms.text"
            render={({ message }) => (
              <ErrorText color="red-negative">{message}</ErrorText>
            )}
          />
        </Div>
      </Flex>
    </>
  );
};

export { TermsStep };
