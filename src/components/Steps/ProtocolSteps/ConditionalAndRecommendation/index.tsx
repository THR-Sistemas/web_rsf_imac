import React, { useState } from 'react';
import Flex from 'components/styled/Containers/Flex';
import { Controller, useForm, useFormContext } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { formats, modules } from 'utils/editor';
import Div from 'components/styled/Containers/Div';
import { ITask } from 'types/Task';
import { IStepsProps } from 'types/Stepper';
import { ErrorMessage } from '@hookform/error-message';
import { ErrorText } from 'components/styled/Texts/ErrorText';
import DefaultButton from 'components/Buttons/DefaultButton';
import Modal from 'components/Modal';
import Text from 'components/styled/Texts/Text';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { ISelectOption } from 'types/Select';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getRecommendation } from 'services/http/recommendation';
import { IPaginate } from 'types/Pagination';
import { IRecommendation } from 'types/Recommendation';
import { ResponseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import Img from 'components/styled/Images/Img';
import {
  getConditional,
  getConditionalCategories,
} from 'services/http/conditional';
import { ICategory, IConditional } from 'types/Conditional';

interface ISelectsForm {
  recommendation: ISelectOption<IRecommendation>[];
  conditionalCategories: ISelectOption<ICategory>;
  conditionals: ISelectOption<IConditional>[];
}

interface Props extends IStepsProps {
  task: ITask;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ConditionalAndRecommendationStep = ({ defaultValue }: Props) => {
  const {
    control,
    formState: { errors },
    setValue,
  } = useFormContext();

  const {
    control: selectsControl,
    getValues: selectsGetValues,
    watch: selectsWatch,
  } = useForm<ISelectsForm>();

  const [showRecommendationModal, setShowRecommendationModal] = useState(false);
  const [showConditionalModal, setShowConditionalModal] = useState(false);
  const [recommendationsText, setRecommendationsText] = useState<string>(
    '<h1> Recomendações </h1>',
  );
  const [conditionalsText, setConditionalsText] = useState<string>(
    '<h1> Condicionantes </h1>',
  );

  const conditionalCategoryWatch = selectsWatch('conditionalCategories');

  const includeRecommendationTextOnEditor = (
    recommendations: ISelectOption<IRecommendation>[],
  ) => {
    setRecommendationsText('<h1> Recomendações </h1>');
    let recommendationsTextTemp = recommendationsText;
    recommendations.forEach((recommendation) => {
      recommendationsTextTemp = `${recommendationsTextTemp} <br /> <p>${recommendation.value.code_str}</p>`;
    });
    setRecommendationsText(recommendationsTextTemp);

    const fullText = `${recommendationsTextTemp} <br /> ${conditionalsText}`;
    setValue('conditionalAndRecommendation.text', '');
    setValue('conditionalAndRecommendation.text', fullText);
    setShowRecommendationModal(false);
  };

  const includeConditionalTextOnEditor = (
    conditionals: ISelectOption<IConditional>[],
  ) => {
    let conditionalsTextTemp = '<h1> Condicionantes </h1>';
    conditionals.forEach((conditional) => {
      conditionalsTextTemp = `${conditionalsTextTemp} <br /> <p><span>Categoria: ${conditionalCategoryWatch.label} </span> <span> Descrição: ${conditional.value.file} </span> <span> Prazo: ${conditional.value.deadline} ${conditional.value.type_name} </span> Periodicidade: ${conditional.value.frequency}</p> <br />`;
    });
    setConditionalsText(conditionalsTextTemp);

    const fullText = `${recommendationsText} <br /> ${conditionalsTextTemp}`;
    setValue('conditionalAndRecommendation.text', '');
    setValue('conditionalAndRecommendation.text', fullText);
    setShowConditionalModal(false);
  };

  const { data: recommendations, isLoading: areRecommendationsLoading } =
    useQuery<
      IPaginate<IRecommendation>,
      AxiosError<ResponseErrors>,
      ISelectOption<IRecommendation>[]
    >(['getRecommendationSelectOptions'], () => getRecommendation({}), {
      onError: (error) => toast.error(error.message),
      select: (res) => {
        const recomTemp = res as unknown as IRecommendation[];
        const formattedRecommendation: ISelectOption[] = recomTemp.map(
          (recom) => {
            return { label: recom.code_str, value: recom };
          },
        );
        return formattedRecommendation;
      },
      refetchOnMount: 'always',
    });

  const {
    data: conditionalCategories,
    isLoading: areConditionalCategoriesLoading,
  } = useQuery<
    IPaginate<ICategory>,
    AxiosError<ResponseErrors>,
    ISelectOption<ICategory>[]
  >(
    ['getConditionalCategoriesSelectOptions'],
    () => getConditionalCategories({}),
    {
      onError: (error) => toast.error(error.message),
      select: (res) => {
        const categoryTemp = res as unknown as ICategory[];
        const formattedCategory: ISelectOption[] = categoryTemp.map(
          (category) => {
            return { label: category.name, value: category };
          },
        );
        return formattedCategory;
      },
      refetchOnMount: 'always',
    },
  );

  const { data: conditionals } = useQuery<
    IPaginate<IConditional>,
    AxiosError<ResponseErrors>,
    ISelectOption<IConditional>[]
  >(
    ['getConditionalsSelectOptions'],
    () => getConditional({ category: conditionalCategoryWatch.value.id }),
    {
      onError: (error) => toast.error(error.message),
      select: (res) => {
        const conditionalsTemp = res as unknown as IConditional[];
        const formattedConditionals: ISelectOption[] = conditionalsTemp.map(
          (conditional) => {
            return { label: conditional.code_str, value: conditional };
          },
        );
        return formattedConditionals;
      },
      refetchOnMount: 'always',
      enabled: conditionalCategoryWatch ? true : false,
    },
  );

  return (
    <>
      {(areRecommendationsLoading || areConditionalCategoriesLoading) && (
        <LoadingModal />
      )}

      {/* Recommendations Modal */}
      <Modal
        width="42.125rem"
        show={showRecommendationModal}
        styleBody={{
          maxWidth: '42.125rem',
          maxHeight: '30.875rem',
          minHeight: '30.875rem',
        }}
      >
        <Flex
          width="100%"
          maxWidth="42.125rem"
          maxHeight="30.875rem"
          minHeight="30.875rem"
          pt="5.375rem"
          pb="2.5rem"
          justifyContent="center"
          position="relative"
        >
          <Div
            position="absolute"
            top="14px"
            right="14px"
            onClick={() => setShowRecommendationModal(false)}
          >
            <Img src="/icons/x.png"></Img>
          </Div>
          <Flex
            width="100%"
            height="100%"
            maxWidth="80%"
            flexDirection="column"
          >
            <Text as="h1" textAlign="center" mb="2.875rem">
              Recomendações:
            </Text>

            {recommendations && (
              <FormReactSelect
                control={selectsControl}
                label=""
                validationName="recommendation"
                options={recommendations}
                isMulti={true}
                selectStyles={{
                  container: (baseProps) => {
                    return { ...baseProps, width: '100%' };
                  },
                }}
              ></FormReactSelect>
            )}

            <DefaultButton
              type="button"
              width="100%"
              maxWidth="15.5rem"
              backgroundColor="blue-positive"
              color="white"
              style={{ letterSpacing: '2px' }}
              mt="12.75rem"
              onClick={() =>
                includeRecommendationTextOnEditor(
                  selectsGetValues().recommendation,
                )
              }
            >
              Incluir
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      {/* Conditionals Modal */}
      <Modal
        width="42.125rem"
        show={showConditionalModal}
        styleBody={{
          maxWidth: '42.125rem',
          maxHeight: '30.875rem',
          minHeight: '30.875rem',
        }}
      >
        <Flex
          width="100%"
          maxWidth="42.125rem"
          maxHeight="30.875rem"
          minHeight="30.875rem"
          pt="5.375rem"
          pb="2.5rem"
          justifyContent="center"
          position="relative"
        >
          <Div
            position="absolute"
            top="14px"
            right="14px"
            onClick={() => setShowConditionalModal(false)}
          >
            <Img src="/icons/x.png"></Img>
          </Div>
          <Flex
            width="100%"
            height="100%"
            maxWidth="80%"
            flexDirection="column"
          >
            <Text as="h1" textAlign="center" mb="2.875rem">
              Condicionantes:
            </Text>

            {conditionalCategories && (
              <FormReactSelect
                control={selectsControl}
                label="Categoria"
                validationName="conditionalCategories"
                options={conditionalCategories}
                selectStyles={{
                  container: (baseProps) => {
                    return {
                      ...baseProps,
                      width: '100%',
                      marginBottom: '1.25rem',
                    };
                  },
                }}
              ></FormReactSelect>
            )}

            {conditionalCategoryWatch && (
              <FormReactSelect
                control={selectsControl}
                label="Condicionantes"
                validationName="conditionals"
                options={conditionals}
                isMulti={true}
                selectStyles={{
                  container: (baseProps) => {
                    return { ...baseProps, width: '100%' };
                  },
                }}
              ></FormReactSelect>
            )}

            <DefaultButton
              type="button"
              width="100%"
              maxWidth="15.5rem"
              backgroundColor="blue-positive"
              color="white"
              style={{ letterSpacing: '2px' }}
              mt="6.75rem"
              onClick={() =>
                includeConditionalTextOnEditor(selectsGetValues().conditionals)
              }
            >
              Incluir
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      <Flex
        width="100%"
        height="100%"
        flexDirection="column"
        alignItems="center"
      >
        <Div width="100%" mb="1.5rem">
          <Flex
            width="100%"
            alignItems="center"
            justifyContent="center"
            py="2.5rem"
            style={{ columnGap: '1rem' }}
          >
            <DefaultButton
              type="button"
              width="100%"
              maxWidth="15.5rem"
              backgroundColor="dark-primary-600"
              color="white"
              style={{ letterSpacing: '2px' }}
              onClick={() =>
                setShowRecommendationModal(!showRecommendationModal)
              }
            >
              Recomendações
            </DefaultButton>
            <DefaultButton
              type="button"
              width="100%"
              maxWidth="15.5rem"
              backgroundColor="dark-primary-600"
              color="white"
              style={{ letterSpacing: '2px' }}
              onClick={() => setShowConditionalModal(!showRecommendationModal)}
            >
              Condicionantes
            </DefaultButton>
          </Flex>
          <Controller
            name="conditionalAndRecommendation.text"
            control={control}
            render={({ field: { onChange, value } }) => (
              <ReactQuill
                theme="snow"
                value={value}
                onChange={onChange}
                modules={modules}
                formats={formats}
                placeholder=""
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="conditionalAndRecommendation.text"
            render={({ message }) => (
              <ErrorText color="red-negative">{message}</ErrorText>
            )}
          />
        </Div>
      </Flex>
    </>
  );
};

export { ConditionalAndRecommendationStep };
