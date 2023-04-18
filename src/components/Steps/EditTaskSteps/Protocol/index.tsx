import React, { BaseSyntheticEvent } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { StepperWithArrowAtHeader } from 'components/Steppers/StepperWithArrowAtHeader';
import { ISteps } from 'types/Stepper';
import { LicenseStep } from 'components/Steps/ProtocolSteps/License';
import { ITask } from 'types/Task';
import { PublicationModelStep } from 'components/Steps/ProtocolSteps/PublicationModel';
import { TermsStep } from 'components/Steps/ProtocolSteps/Terms';
import { ConditionalAndRecommendationStep } from 'components/Steps/ProtocolSteps/ConditionalAndRecommendation';
import { EndingTermsStep } from 'components/Steps/ProtocolSteps/EndingTerms';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import Text from 'components/styled/Texts/Text';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  ConditionalAndRecommendationRules,
  EndingTermsRules,
  LicenseRules,
  PublicationModelRules,
  TermsRules,
} from 'components/Steps/ProtocolSteps/ValidationRules';
import { toast } from 'react-toastify';
import DefaultButton from 'components/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import {
  ITaskTemplate,
  getAllTasks,
  getTaskTemplateById,
} from 'services/http/task';
import { IPaginate } from 'types/Pagination';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { getProtocol, postAnalyzeProtocol } from 'services/http/protocol';
import { IAnalyzeProtocol, IGetAllLicenses } from 'types/Protocol';
import { ROUTES } from 'utils/routes';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useNavigate } from 'react-router-dom';

interface Props {
  task: ITask;
  isDisabled: boolean;
  taskData?: string;
}

interface IForm {
  generateFact: string;
  dueDate: number;
  activityAddress: string;
  license: string;
  publicationModel: string;
  terms: string;
  endingTerms: string;
  conditionalAndRecommendation: string;
}

const Protocol = ({ task }: Props) => {
  const {
    data: taskData,
    isLoading: isTaskLoading,
    isRefetching,
  } = useQuery<ITaskTemplate, AxiosError<ResponseErrors>, ITaskTemplate>(
    ['getTaskTemplateById'],
    () => getTaskTemplateById(task.id!),
    {
      onError: (error) => parseErrors(error),
      refetchOnMount: 'always',
    },
  );

  const steps: ISteps[] = [
    {
      content: <LicenseStep task={task} taskData={taskData?.licenca} />,
      header: 'Licença',
    },
    {
      content: (
        <PublicationModelStep
          task={task}
          taskData={taskData?.modelo_de_publicacao}
        />
      ),
      header: 'Modelo de publicação',
    },
    {
      content: (
        <TermsStep task={task} taskData={taskData?.termo_de_compromisso} />
      ),
      header: 'Termo de compromisso',
    },
    {
      content: <ConditionalAndRecommendationStep task={task} />,
      header: 'Recomendações e Condicionantes',
    },
    {
      content: (
        <EndingTermsStep
          task={task}
          taskData={taskData?.termos_de_encerramento}
        />
      ),
      header: 'Termo de encerramento',
    },
  ];

  const navigate = useNavigate();
  const MySwal = withReactContent(Swal);

  const isWaiting = task.status !== 'aguardando_minuta';
  const isFinished = task.status === 'licenca_emitida';

  const rules = yup.object().shape({
    generateFact: yup.string().required('Campo obrigatório'),
    dueDate: yup.string().required('Campo obrigatório'),
    activityAddress: yup.string().required('Campo obrigatório'),
    license: LicenseRules,
    publicationModel: PublicationModelRules,
    terms: TermsRules,
    conditionalAndRecommendation: ConditionalAndRecommendationRules,
    endingTerms: EndingTermsRules,
  });

  const methods = useForm<IForm>({
    resolver: yupResolver(rules),
  });

  const {
    getValues,
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  const { isLoading } = useQuery<
    IPaginate<ITask>,
    AxiosError<ResponseErrors>,
    IPaginate<ITask>
  >(
    ['getAllTasks'],
    () =>
      getAllTasks({
        property: task.property.id,
        limit: 999,
        offset: 0,
      }),
    {
      onSuccess: (res) => {
        const generateFactFormatted = `${res.results[0].solicitation.activity.name} | ${res.results[0].property.name}`;
        const propertyAddress = `${res.results[0].property.address} ${res.results[0].property.number}, ${res.results[0].property.neighborhood}, ${res.results[0].property.city}`;

        setValue('generateFact', generateFactFormatted);
        setValue('activityAddress', propertyAddress);
      },
      onError: (error) => parseErrors(error),
      refetchOnMount: 'always',
    },
  );

  const { isLoading: isProtocolLoading, isRefetching: isProtocolRefetching } =
    useQuery<
      IPaginate<IGetAllLicenses>,
      AxiosError<ResponseErrors>,
      IPaginate<IGetAllLicenses>
    >(
      ['getProtocol'],
      () =>
        getProtocol({
          limit: 999,
          offset: 0,
          task: task.id,
        }),
      {
        onSuccess: async (res) => {
          setValue('dueDate', res?.results[0]?.validity);
          setValue(
            'conditionalAndRecommendation',
            res?.results[0]?.condicionante_recomendacao,
          );
        },
        onError: (error) => parseErrors(error),
        refetchOnMount: 'always',
      },
    );

  const { mutateAsync: createProtocol } = useMutation<
    IAnalyzeProtocol,
    AxiosError<ResponseErrors>,
    IAnalyzeProtocol
  >((protocol) => postAnalyzeProtocol(protocol), {
    onSuccess: () => {
      MySwal.fire({
        title: <p>Minuta gerada com sucesso!</p>,
        icon: 'success',
        showConfirmButton: true,
        didClose: () => {
          navigate(ROUTES.taskCenter);
        },
      });
    },
    onError: (error) => {
      parseErrors(error);
    },
  });

  const onSubmit = (formData: IForm, e?: BaseSyntheticEvent) => {
    e?.preventDefault();

    const dataFormatted = {
      generating_factor: formData.generateFact,
      activity_address: formData.activityAddress,
      validity: formData.dueDate,
      validity_type: 'ano',
      licenca: getValues('license'),
      termo_de_compromisso: getValues('terms'),
      modelo_de_publicacao: getValues('publicationModel'),
      condicionante_recomendacao: getValues('conditionalAndRecommendation'),
      termo_de_encerramento: getValues('endingTerms'),
      task: task.id,
    };

    createProtocol(dataFormatted);
  };

  const onError = (erro?: FieldErrors<IForm>, e?: BaseSyntheticEvent) => {
    e?.preventDefault();

    console.log(erro);

    toast.error('Preencha todos os campos');
  };

  return (
    <>
      {(isLoading ||
        isTaskLoading ||
        isRefetching ||
        isProtocolLoading ||
        isProtocolRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <FormProvider {...methods}>
          <form
            action="post"
            style={{ width: '100%', display: 'flex', flexDirection: 'column' }}
            onSubmit={handleSubmit(onSubmit, onError)}
          >
            <Flex
              mb="0.625rem"
              flexDirection="column"
              style={{ rowGap: '1rem' }}
            >
              <Div>
                <FormInput
                  label="Fato Gerador"
                  register={register}
                  validationName="generateFact"
                  errors={errors?.generateFact}
                  disabled={isWaiting || isFinished}
                />
              </Div>
              <Flex
                alignItems="center"
                flexDirection={{
                  xxsm: 'column',
                  xsm: 'column',
                  md: 'row',
                }}
              >
                <Div
                  width={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: '30%',
                  }}
                >
                  <FormInput
                    label="Validade"
                    register={register}
                    validationName="dueDate"
                    type="number"
                    errors={errors?.dueDate}
                    disabled={isWaiting || isFinished}
                  />
                </Div>
                <Text
                  color="dark-primary-400"
                  fontWeight="600"
                  pl="0.375rem"
                  pr="1.25rem"
                  mt="1rem"
                >
                  anos
                </Text>
                <Div
                  width={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: '70%',
                  }}
                  mt={{
                    xxsm: '0.5rem',
                    xsm: '0.5rem',
                    md: '0',
                  }}
                >
                  <FormInput
                    label="Endereço da Atividade"
                    register={register}
                    validationName="activityAddress"
                    errors={errors?.activityAddress}
                    disabled={isWaiting || isFinished}
                  />
                </Div>
              </Flex>
            </Flex>

            <StepperWithArrowAtHeader
              steps={steps}
              isDisabled={isWaiting || isFinished}
            />

            <DefaultButton
              width={{
                xxsm: '12rem',
                xsm: '15rem',
                md: '17.5rem',
              }}
              height="2rem"
              backgroundColor="blue-positive"
              mb="1rem"
              type="submit"
              disabled={isWaiting || isFinished}
              cursor={
                isWaiting || isFinished
                  ? 'not-allowed !important'
                  : 'pointer !important'
              }
            >
              Gerar Minuta
            </DefaultButton>
          </form>
        </FormProvider>
      </Flex>
    </>
  );
};

export { Protocol };
