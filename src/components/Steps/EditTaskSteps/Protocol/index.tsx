/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { BaseSyntheticEvent, useMemo } from 'react';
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
import { SolicitationEnum } from 'utils/enums/solicitations.enum';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { getAllTasks } from 'services/http/task';
import { IPaginate } from 'types/Pagination';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { postAnalyzeProtocol } from 'services/http/protocol';
import { IAnalyzeProtocol } from 'types/Protocol';
import { ROUTES } from 'utils/routes';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useNavigate } from 'react-router-dom';

interface Props {
  task: ITask;
  isDisabled: boolean;
}

interface IForm {
  generateFact: string;
  dueDate: number;
  activityAddress: string;
  text: string;
}

const Protocol = ({ task }: Props) => {
  const steps: ISteps[] = [
    {
      content: <LicenseStep task={task} />,
      header: 'Licença',
    },
    {
      content: <PublicationModelStep task={task} />,
      header: 'Modelo de publicação',
    },
    {
      content: <TermsStep task={task} />,
      header: 'Termo de compromisso',
    },
    {
      content: <ConditionalAndRecommendationStep task={task} />,
      header: 'Recomendações e Condicionantes',
    },
    {
      content: <EndingTermsStep task={task} />,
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
      }),
    {
      onSuccess: (res) => {
        const generateFactFormatted = `${res.results[0].solicitation.activity.name} | ${res.results[0].property.name}`;
        const propertyAddress = `${res.results[0].property.address} ${res.results[0].property.number}, ${res.results[0].property.neighborhood}, ${res.results[0].property.city}`;

        setValue('generateFact', generateFactFormatted);
        setValue('activityAddress', propertyAddress);
      },
      onError: (error) => toast.error(parseErrors(error)),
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
          navigate(ROUTES.protocolCategories);
        },
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const onSubmit = (formData: IForm, e?: BaseSyntheticEvent) => {
    e?.preventDefault();

    const dataFormatted = {
      generating_factor: formData.generateFact,
      activity_address: formData.activityAddress,
      validity: formData.dueDate,
      validity_type: 'dia',
      text: formData.text,
      task: task.id,
    };

    console.log(formData);
    console.log(dataFormatted);

    createProtocol(dataFormatted);

    // toast.success('submittado');
  };

  const onError = (erro?: FieldErrors<IForm>, e?: BaseSyntheticEvent) => {
    e?.preventDefault();
    console.log('a', methods.getValues());

    console.log(erro);
    toast.error('Preencha todos os campos');
  };

  const defaultValues = useMemo(() => {
    return {
      license: {
        text: 'TESTEEEEEEEEEE',
      },
    };
  }, []);

  // setInterval(() => {
  //   console.log(getValues());
  // }, 2000);

  return (
    <>
      {isLoading && <LoadingModal />}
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
              defaultValue={defaultValues}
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
              // onClick={handleSubmit(onSubmit, onError)}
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
