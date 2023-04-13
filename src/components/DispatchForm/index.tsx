import React, { useEffect, useState } from 'react';
import Div from 'components/styled/Containers/Div';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import { Link, useNavigate, useParams } from 'react-router-dom';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
import DefaultButtonCursor from 'components/Buttons/DefaultButtonCursor';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { QuillToolbar, modules, formats } from 'utils/toolBar';
import 'react-quill/dist/quill.snow.css';
import { ErrorMessage } from '@hookform/error-message';
import { ROUTES } from 'utils/routes';
import { LoadingModal } from 'components/LoadingModal';
import Label from 'components/styled/Containers/Labels';
import Img from 'components/styled/Images/Img';
import { ISelectOption } from 'types/Select';
import { toast } from 'react-toastify';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { getOrganizationUnits } from 'services/http/organizationUnit';
import { IOrganizationUnit } from 'types/OrganizationUnit';
import { IPaginate } from 'types/Pagination';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { toBase64 } from 'utils/file';
import { useMutation } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import {
  getTaskById,
  IDispatch,
  newDispatch,
  patchTask,
} from 'services/http/task';
import { ITask } from 'types/Task';
import { setNextStatusAcordingToProcessStatus } from 'utils/nextStatus';
import { SolicitationEnum } from 'utils/enums/solicitations.enum';
import Select from 'react-select';

export interface IDispatchForm {
  text: string;
  organizationUnit: ISelectOption;
  status: ISelectOption;
}

interface FormProps {
  isDisabled: boolean;
  processReturn: boolean;
  pageTitle: string;
  buttonTitle: string;
}

const DispatchForm: React.FC<FormProps> = ({
  isDisabled,
  processReturn,
  pageTitle,
  buttonTitle,
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const [organizationUnits, setOrganizationUnits] = useState<
    Array<IOrganizationUnit | ISelectOption>
  >([]);
  const [activeOrganization, setActiveOrganization] = useState<ISelectOption>();
  const [file, setFile] = useState<File | null>(null);

  useQuery<
    IPaginate<IOrganizationUnit> | IOrganizationUnit[],
    AxiosError<ResponseErrors>,
    IPaginate<IOrganizationUnit> | IOrganizationUnit[]
  >(
    ['getOrganizationUnits'],
    () =>
      getOrganizationUnits({
        limit: 999,
        offset: 0,
      }),
    {
      onSuccess: (data) => {
        setOrganizationUnits(
          (data as IPaginate<IOrganizationUnit>)?.results?.map(
            (organizationUnit) => {
              return {
                value: organizationUnit.id,
                id: organizationUnit.id,
                label: organizationUnit.name,
              };
            },
          ),
        );
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { mutateAsync: createDispatch, isLoading } = useMutation<
    IDispatch,
    AxiosError<ResponseErrors>,
    IDispatch
  >((dispatch) => newDispatch(dispatch), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Despacho criado com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate(ROUTES.taskCenter);
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const { mutateAsync: updateStatus, isLoading: isUpdateStatusLoading } =
    useMutation<Partial<ITask>, AxiosError<ResponseErrors>, Partial<ITask>>(
      (task) => patchTask(id!, task),
      {
        onError: (error) => {
          toast.error(parseErrors(error));
        },
      },
    );

  const {
    data: taskData,
    isLoading: isTaskLoading,
    isRefetching,
  } = useQuery<ITask, AxiosError<ResponseErrors>, ITask>(
    ['getTaskById'],
    () => getTaskById(id!),
    {
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const rules = yup.object().shape({
    text: yup.string().required('Campo obrigatório.'),
    organizationUnit: yup
      .object()
      .nullable()
      .test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
    status: yup
      .object()
      .nullable()
      .test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
  });

  const methods = useForm<IDispatchForm>({
    resolver: yupResolver(rules),
  });

  const onSubmit = async (data: IDispatchForm) => {
    let fileBase64 = file ? await toBase64(file) : null;

    if (!fileBase64) return toast.error('O arquivo deve ser um pdf');

    const dataCreation = {
      task: id!,
      file: fileBase64 as string,
      text: data.text,
      organization_unit: data.organizationUnit.value,
    };

    const dataToUpdateStatus = {
      status: data.status.value,
    };

    createDispatch(dataCreation);
    updateStatus(dataToUpdateStatus);
  };

  useEffect(() => {
    if (!taskData || !processReturn) return;

    methods.setValue('organizationUnit', {
      value: taskData?.movements[0]?.organization_unit_in_id,
      label: taskData?.movements[0]?.organization_unit_in,
    });

    methods.setValue('status', {
      value: taskData?.status,
      label:
        SolicitationEnum[taskData?.status as keyof typeof SolicitationEnum],
    });
  }, [methods, taskData, processReturn]);

  return (
    <>
      {(isLoading ||
        isTaskLoading ||
        isUpdateStatusLoading ||
        isRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        flexDirection="column"
        justifyContent="center"
        px={{
          xxsm: '0.5rem',
          xsm: '1rem',
          md: '2rem',
          lg: '2rem',
          xl: '4rem',
          '2xl': '6rem',
        }}
      >
        <Flex
          width="100%"
          my="2rem"
          mb="3rem"
          justifyContent="center"
          alignContent="center"
          alignSelf="center"
          alignItems="center"
        >
          <Text
            as="h1"
            color="green-primary-700"
            fontSize={{
              xxsm: '1.2rem',
              xsm: '1.2rem',
              sm: '1.7rem',
              lg: '2rem',
            }}
            textAlign="center"
          >
            {pageTitle}
          </Text>
        </Flex>

        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <Div
            px={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '5rem',
              lg: '10rem',
              xl: '10rem',
              '2xl': '12rem',
            }}
          >
            <Flex
              width="100%"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
              justifyContent="center"
              alignItems="center"
            >
              <Label
                width={{
                  xxsm: '100%',
                  xsm: '100%',
                  md: '50%',
                }}
              >
                <Text
                  fontSize="0.9rem"
                  fontWeight="600"
                  color="#353D49"
                  pb="0.5rem"
                >
                  Unidade Organizacional
                </Text>

                <Controller
                  name="organizationUnit"
                  control={methods.control}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      isDisabled={isDisabled}
                      isClearable={true}
                      isSearchable={true}
                      placeholder="Selecione"
                      name="organizationUnit"
                      options={organizationUnits as ISelectOption[]}
                      value={value}
                      onChange={(e) => {
                        onChange(e);
                        setActiveOrganization(e as ISelectOption);
                      }}
                      styles={{
                        control: (baseStyles) => ({
                          ...baseStyles,
                          minHeight: '3rem',
                          borderRadius: '0.5rem',
                          fontSize: '1rem',
                        }),
                        container: (css) => ({
                          ...css,
                          outline: 'none',
                        }),
                      }}
                    />
                  )}
                />

                <ErrorMessage
                  errors={methods.formState.errors}
                  name="organizationUnit"
                  render={({ message }) => (
                    <Text
                      fontSize="1rem"
                      fontWeight="500"
                      textAlign="left"
                      color="red-negative"
                    >
                      {message}
                    </Text>
                  )}
                />
              </Label>

              <Label
                width={{
                  xxsm: '100%',
                  xsm: '100%',
                  md: '50%',
                }}
              >
                <Text
                  fontSize="0.9rem"
                  fontWeight="600"
                  color="#353D49"
                  pb="0.5rem"
                >
                  Status
                </Text>

                <Controller
                  name="status"
                  control={methods.control}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      isDisabled={isDisabled || !activeOrganization}
                      isClearable={true}
                      isSearchable={true}
                      placeholder="Selecione"
                      name="status"
                      options={
                        activeOrganization?.label === 'Presidência' &&
                        taskData?.status !== 'licenca_emitida'
                          ? [
                              {
                                value: 'aguardando_assinatura_eletronica',
                                label: 'Aguardando Assinatura Eletônica',
                              },
                            ]
                          : (setNextStatusAcordingToProcessStatus(
                              taskData?.status,
                            ) as ISelectOption[])
                      }
                      value={value}
                      onChange={onChange}
                      styles={{
                        control: (baseStyles) => ({
                          ...baseStyles,
                          minHeight: '3rem',
                          borderRadius: '0.5rem',
                          fontSize: '1rem',
                        }),
                        container: (css) => ({
                          ...css,
                          outline: 'none',
                        }),
                      }}
                    />
                  )}
                />

                <ErrorMessage
                  errors={methods.formState.errors}
                  name="status"
                  render={({ message }) => (
                    <Text
                      fontSize="1rem"
                      fontWeight="500"
                      textAlign="left"
                      color="red-negative"
                    >
                      {message}
                    </Text>
                  )}
                />
              </Label>
            </Flex>

            <Label py="2rem">
              <Controller
                name="text"
                control={methods.control}
                render={({ field: { onChange, value } }) => (
                  <>
                    <QuillToolbar />
                    <ReactQuill
                      theme="snow"
                      value={value}
                      onChange={onChange}
                      modules={modules}
                      formats={formats}
                      placeholder={'Despacho...'}
                    />
                  </>
                )}
              />

              <ErrorMessage
                errors={methods.formState.errors}
                name="text"
                render={({ message }) => (
                  <Text
                    fontSize="1rem"
                    fontWeight="500"
                    textAlign="left"
                    color="red-negative"
                  >
                    {message}
                  </Text>
                )}
              />
            </Label>

            <Label>
              <Flex
                width="100%"
                height="80%"
                p="1rem"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                backgroundColor="#F0F0F0"
                borderRadius="0.5rem"
                border="2px dotted #ced4db"
                cursor="pointer"
                onClick={async () => {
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
                      para anexar o arquivo do documento
                    </Text>
                  </>
                )}
              </Flex>
            </Label>
          </Div>

          <Flex
            width="100%"
            alignItems="center"
            justifyContent="center"
            flexWrap={{
              xxsm: 'wrap',
              xsm: 'wrap',
              sm: 'wrap',
              md: 'wrap',
              lg: 'nowrap',
            }}
            marginTop="1%"
            mb="1rem"
          >
            <Link to={ROUTES.taskCenter}>
              <DefaultButtonBlack
                mt="2rem"
                mb="1.5rem"
                type="button"
                width={{
                  xxsm: '10rem',
                  xsm: '10rem',
                  sm: '10rem',
                  md: '12rem',
                  lg: '15rem',
                }}
                backgroundColor="dark-primary-100"
                color="dark-primary-900"
              >
                DESCARTAR
              </DefaultButtonBlack>
            </Link>
            <DefaultButtonCursor
              type={
                buttonTitle === 'GERAR DEVOLUÇÃO' &&
                !taskData?.movements[0]?.organization_unit_in
                  ? 'button'
                  : 'submit'
              }
              ml={{ lg: '15px', xsm: '0px' }}
              mt="2rem"
              mb="1.5rem"
              backgroundColor="blue-positive"
              width={{
                xxsm: '10rem',
                xsm: '10rem',
                sm: '10rem',
                md: '12rem',
                lg: '15rem',
              }}
              color="dark-primary-900"
              cursor={
                buttonTitle === 'GERAR DEVOLUÇÃO' &&
                !taskData?.movements[0]?.organization_unit_in
                  ? 'not-allowed'
                  : 'pointer'
              }
            >
              {buttonTitle}
            </DefaultButtonCursor>
          </Flex>
        </form>
      </Flex>
    </>
  );
};

export { DispatchForm };
