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
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getAllProtocols, getProtocolById } from 'services/http/protocol';
import { IProtocol } from 'types/Protocol';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { IPaginate } from 'types/Pagination';
import { ProtocolEnum } from 'utils/enums/protocols.enum';

interface Props extends IStepsProps {
  task: ITask;
}

const LicenseStep = ({ task, defaultValue, isDisabled }: Props) => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const {
    mutate: getLicenseDataById,
    data: licenseDataById,
    isLoading: isLicenseDataByIdLoading,
  } = useMutation<IProtocol, AxiosError<ResponseErrors>, string>(
    ['getProtocolById'],
    (id) => getProtocolById(id!),
    {
      onError: (error) => toast.error(parseErrors(error)),
    },
  );

  const {
    isLoading: isLicenseDataLoading,
    isRefetching: isLicenseDataRefetching,
  } = useQuery<
    IPaginate<IProtocol>,
    AxiosError<ResponseErrors>,
    IPaginate<IProtocol>
  >(
    ['getAllLicensesProtocols'],
    () =>
      getAllProtocols({
        limit: 999,
        offset: 0,
        template_type: ProtocolEnum.Licenca,
      }),
    {
      onSuccess: (res) => {
        getLicenseDataById(res?.results[0]?.id!);
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  useEffect(() => {
    if (!licenseDataById) return;

    setValue('license.text', licenseDataById!.html!);
  }, [licenseDataById]);

  return (
    <>
      {(isLicenseDataLoading ||
        isLicenseDataByIdLoading ||
        isLicenseDataRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Div width="100%" mb="1.5rem">
          <Controller
            name="license.text"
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
            name="license.text"
            render={({ message }) => (
              <ErrorText color="red-negative">{message}</ErrorText>
            )}
          />
        </Div>
      </Flex>
    </>
  );
};

export { LicenseStep };
