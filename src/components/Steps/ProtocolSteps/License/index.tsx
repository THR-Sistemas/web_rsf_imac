import React, { useEffect } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useFormContext } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { QuillToolbar, licenseModules, formats } from 'utils/toolBar';
import 'react-quill/dist/quill.snow.css';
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

const LicenseStep = ({ isDisabled }: Props) => {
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
    data,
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
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  useEffect(() => {
    if (!licenseDataById) return;

    getLicenseDataById(data?.results[0]?.id!);

    setValue('license', licenseDataById!.html!);
  }, []);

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
            name="license"
            control={control}
            render={({ field: { onChange, value } }) => (
              <>
                <QuillToolbar quillId="licenseToolbar" hasVariables />
                <ReactQuill
                  theme="snow"
                  value={value}
                  onChange={onChange}
                  modules={licenseModules}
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
            name="license"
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
