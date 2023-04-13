import React, { useEffect } from 'react';
import Div from 'components/styled/Containers/Div';
import Text from 'components/styled/Texts/Text';
import Flex from 'components/styled/Containers/Flex';
import Button from 'components/Buttons/DefaultButton';
import { Link } from 'react-router-dom';
import DefaultButtonBlack from 'components/Buttons/DefaultButtonBlack';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { QuillToolbar, modules, formats } from 'utils/toolBar';
import 'react-quill/dist/quill.snow.css';
import { ErrorMessage } from '@hookform/error-message';
import { ROUTES } from 'utils/routes';
import { LoadingModal } from 'components/LoadingModal';

export interface IProtocolForm {
  html: string;
}

interface FormProps {
  validationSchema: any;
  onSubmit: (data: IProtocolForm) => void;
  protocolData?: IProtocolForm;
  isLoading: boolean;
  isRefetching: boolean;
  isCreationLoading: boolean;
  isEditingLoading: boolean;
  pageTitle: string;
}

const ProtocolForm: React.FC<FormProps> = ({
  validationSchema,
  onSubmit,
  protocolData,
  isLoading,
  isRefetching,
  isCreationLoading,
  isEditingLoading,
  pageTitle,
}) => {
  const methods = useForm<IProtocolForm>({
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    if (!protocolData) return;

    methods.setValue('html', protocolData!.html!);
  }, [methods, protocolData]);

  return (
    <>
      {(isLoading || isRefetching || isCreationLoading || isEditingLoading) && (
        <LoadingModal />
      )}
      <Flex width="100%" flexDirection="column" justifyContent="center">
        <Flex
          width="100%"
          my="4rem"
          mb="4rem"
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
              xxsm: '1rem',
              xsm: '2rem',
              sm: '5rem',
              md: '8rem',
              lg: '10rem',
              xl: '15rem',
              '2xl': '20rem',
            }}
          >
            <Div width="100%" pb="1rem">
              <Controller
                name="html"
                control={methods.control}
                render={({ field: { onChange, value } }) => (
                  <>
                    <QuillToolbar hasVariables />
                    <ReactQuill
                      theme="snow"
                      value={value}
                      onChange={onChange}
                      modules={modules}
                      formats={formats}
                      placeholder={'Digite aqui...'}
                    />
                  </>
                )}
              />

              <ErrorMessage
                errors={methods.formState.errors}
                name="html"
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
            </Div>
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
            <Link to={ROUTES.protocolCategories}>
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
              color="dark-primary-900"
            >
              SALVAR
            </Button>
          </Flex>
        </form>
      </Flex>
    </>
  );
};

export default ProtocolForm;
