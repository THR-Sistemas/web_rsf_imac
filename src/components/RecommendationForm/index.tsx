import React, { useEffect } from 'react';
import Div from 'components/styled/Containers/Div';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import Button from 'components/Buttons/DefaultButton';
import Label from 'components/styled/Containers/Labels/index';
import { Link } from 'react-router-dom';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { ErrorMessage } from '@hookform/error-message';
import { modules, formats } from 'utils/editor';

export interface IRecommendationForm {
  title: string;
  file: string;
}

interface FormProps {
  validationSchema: any;
  onSubmit: (data: IRecommendationForm) => void;
  recommendationData?: IRecommendationForm;
  pageTitle: string;
  buttonTitle: string;
}

const RecommendationForm: React.FC<FormProps> = ({
  validationSchema,
  onSubmit,
  recommendationData,
  pageTitle,
  buttonTitle,
}) => {
  const methods = useForm<IRecommendationForm>({
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    if (!recommendationData) return;

    methods.setValue('title', recommendationData!.title!);
    methods.setValue('file', recommendationData!.file!);
  }, [methods, recommendationData]);

  return (
    <Flex width="100%" flexDirection="column" justifyContent="center">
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
            xxsm: '1rem',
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
            '2xl': '15rem',
          }}
        >
          <Label pb="1rem">
            <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
              Código
            </Text>
            <FormInput
              label=""
              type="text"
              register={methods.register}
              validationName="title"
              errors={methods.formState.errors?.title}
            />
          </Label>

          <Label pb="1rem">
            <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
              Descrição
            </Text>
            <Controller
              name="file"
              control={methods.control}
              render={({ field: { onChange, value } }) => (
                <ReactQuill
                  theme="snow"
                  value={value}
                  onChange={onChange}
                  modules={modules}
                  formats={formats}
                  placeholder={'Escreva uma recomendação...'}
                />
              )}
            />

            <ErrorMessage
              errors={methods.formState.errors}
              name="file"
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
          <Link to="/UsuariosCadastrados">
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
              name="cadastrarUsuario"
              color="dark-primary-900"
            >
              DESCARTAR
            </DefaultButtonBlack>
          </Link>
          <Button
            type="submit"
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
            name="cadastrarUsuario"
            color="dark-primary-900"
          >
            {buttonTitle}
          </Button>
        </Flex>
      </form>
    </Flex>
  );
};

export default RecommendationForm;
