import React from 'react';
import Flex from 'components/styled/Containers/Flex';
import { StepperWithArrowAtHeader } from 'components/Steppers/StepperWithArrowAtHeader';
import { ISteps } from 'types/Stepper';
import { LicenseStep } from 'components/Steps/ProtocolSteps/License';
import { ITask } from 'types/Task';
import { PublicationModelStep } from 'components/Steps/ProtocolSteps/PublicationModel';
import { TermsStep } from 'components/Steps/ProtocolSteps/Terms';
import { ConditionalAndRecommendationStep } from 'components/Steps/ProtocolSteps/ConditionalAndRecommendation';
import { EndingTermsStep } from 'components/Steps/ProtocolSteps/EndingTerms';
import { FormProvider, useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import Text from 'components/styled/Texts/Text';
import DefaultButton from 'components/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import { LoadingModal } from 'components/LoadingModal';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import {
  ITaskTemplate,
  getAllTasks,
  getTaskTemplateById,
} from 'services/http/task';
import { IPaginate } from 'types/Pagination';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { getProtocol } from 'services/http/protocol';
import { IGetAllLicenses } from 'types/Protocol';

interface Props {
  task: ITask;
  isDisabled: boolean;
  taskData?: string;
}

interface IForm {
  generateFact: string;
  dueDate: number;
  activityAddress: string;
  conditionalAndRecommendation: string;
}

const Protocol = ({ task, isDisabled }: Props) => {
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
      content: (
        <LicenseStep
          task={task}
          isDisabled={isDisabled}
          taskData={taskData?.licenca}
        />
      ),
      header: 'Licença',
    },
    {
      content: (
        <PublicationModelStep
          task={task}
          isDisabled={isDisabled}
          taskData={taskData?.modelo_de_publicacao}
        />
      ),
      header: 'Modelo de publicação',
    },
    {
      content: (
        <TermsStep
          task={task}
          isDisabled={isDisabled}
          taskData={taskData?.termo_de_compromisso}
        />
      ),
      header: 'Termo de compromisso',
    },
    {
      content: (
        <ConditionalAndRecommendationStep task={task} isDisabled={isDisabled} />
      ),
      header: 'Recomendações e Condicionantes',
    },
    {
      content: (
        <EndingTermsStep
          task={task}
          isDisabled={isDisabled}
          taskData={taskData?.termos_de_encerramento}
        />
      ),
      header: 'Termo de encerramento',
    },
  ];

  const methods = useForm<IForm>({});

  const {
    setValue,
    register,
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
            style={{ width: '100%', display: 'flex', flexDirection: 'column' }}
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
                  disabled={isDisabled}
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
                    disabled={isDisabled}
                  />
                </Div>
                <Text
                  color="dark-primary-400"
                  fontWeight="600"
                  pl="0.375rem"
                  pr="1.25rem"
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
                    disabled={isDisabled}
                  />
                </Div>
              </Flex>
            </Flex>

            <StepperWithArrowAtHeader
              steps={steps}
              // defaultValue={defaultValues}
              isDisabled={isDisabled}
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
              disabled={isDisabled}
              cursor={
                isDisabled ? 'not-allowed !important' : 'pointer !important'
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
