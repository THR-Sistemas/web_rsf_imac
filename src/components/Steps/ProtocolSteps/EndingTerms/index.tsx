import React, { useEffect } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useFormContext } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { QuillToolbar, endingTermsModules, formats } from 'utils/toolBar';
import 'react-quill/dist/quill.snow.css';
import Div from 'components/styled/Containers/Div';
import { ITask } from 'types/Task';
import { ErrorMessage } from '@hookform/error-message';
import { ErrorText } from 'components/styled/Texts/ErrorText';
import { IStepsProps } from 'types/Stepper';
import { LoadingModal } from 'components/LoadingModal';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getAllProtocols, getProtocolById } from 'services/http/protocol';
import { IProtocol } from 'types/Protocol';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { ProtocolEnum } from 'utils/enums/protocols.enum';
import { IPaginate } from 'types/Pagination';

interface Props extends IStepsProps {
  task: ITask;
}

const EndingTermsStep = ({ isDisabled }: Props) => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const {
    mutate: getEndingTermsDataById,
    data: EndingTermsDataById,
    isLoading: isEndingTermsDataByIdLoading,
  } = useMutation<IProtocol, AxiosError<ResponseErrors>, string>(
    ['getProtocolById'],
    (id) => getProtocolById(id!),
    {
      onError: (error) => toast.error(parseErrors(error)),
    },
  );

  const {
    data,
    isLoading: isEndingTermsDataLoading,
    isRefetching: isEndingTermsDataRefetching,
  } = useQuery<
    IPaginate<IProtocol>,
    AxiosError<ResponseErrors>,
    IPaginate<IProtocol>
  >(
    ['getAllEndingTermsProtocols'],
    () =>
      getAllProtocols({
        limit: 999,
        offset: 0,
        template_type: ProtocolEnum.TermosDeEncerramento,
      }),
    {
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  useEffect(() => {
    if (!EndingTermsDataById) return;

    getEndingTermsDataById(data?.results[0]?.id!);

    setValue('endingTerms', EndingTermsDataById!.html!);
  }, []);

  return (
    <>
      {(isEndingTermsDataByIdLoading ||
        isEndingTermsDataLoading ||
        isEndingTermsDataRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Div width="100%" mb="1.5rem">
          <Controller
            name="endingTerms"
            control={control}
            render={({ field: { onChange, value } }) => (
              <>
                <QuillToolbar quillId="endingTermsToolbar" hasVariables />
                <ReactQuill
                  theme="snow"
                  value={value}
                  onChange={onChange}
                  modules={endingTermsModules}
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
            name="endingTerms"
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
