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
import { ErrorMessage } from '@hookform/error-message';
import Input from 'components/styled/Inputs/Input';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { formats, modules } from 'utils/editor';

export interface IConditionalForm {
  file: string;
  deadline: number;
  type: string;
  frequency: number;
}

interface FormProps {
  validationSchema: any;
  onSubmit: (data: IConditionalForm) => void;
  conditionalData?: IConditionalForm;
  pageTitle: string;
  buttonTitle: string;
  idButton: string;
}

const ConditionalsForm: React.FC<FormProps> = ({
  validationSchema,
  onSubmit,
  conditionalData,
  pageTitle,
  buttonTitle,
  idButton,
}) => {
  const methods = useForm<IConditionalForm>({
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    if (!conditionalData) return;

    methods.setValue('file', conditionalData!.file!);
    methods.setValue('deadline', conditionalData!.deadline!);
    methods.setValue('type', conditionalData!.type!);
    methods.setValue('frequency', conditionalData!.frequency!);
    // methods.setValue('category', conditionalData!.category!);
  }, [methods, conditionalData]);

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
            <Text
              fontSize="0.9rem"
              fontWeight="600"
              color="#353D49"
              pb="0.5rem"
            >
              Condicionante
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
                  placeholder={'Escreva a descrição do condicionante...'}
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

          <Flex
            m="8px"
            my="1rem"
            justifyContent="center"
            alignItems="flex-start"
            flexDirection="column"
          >
            <Text fontSize="1rem" fontWeight="600" color="#353D49" mb="1rem">
              Prazo
            </Text>
            <Text fontSize="0.9rem" fontWeight="400" color="#353D49">
              A contar da data da entrega da Licença/Autorização:
            </Text>
          </Flex>

          <Flex
            width="50%"
            justifyContent="space-between"
            alignItems="center"
            flexDirection={{
              xxsm: 'column',
              xsm: 'column',
              md: 'row',
            }}
          >
            <Flex
              width="100%"
              justifyContent="flex-start"
              alignItems="center"
              mb={{
                xxsm: '1rem !important',
                xsm: '1rem !important',
                md: '0rem !important',
              }}
              ml="1rem"
            >
              <Input
                type="radio"
                mt="0rem !important"
                mr="0.5rem"
                value="D"
                {...methods.register('type')}
              />
              <Text>Dia(s)</Text>
            </Flex>

            <Flex
              width="100%"
              justifyContent="flex-start"
              alignItems="center"
              mb={{
                xxsm: '1rem !important',
                xsm: '1rem !important',
                md: '0rem !important',
              }}
              ml="1rem"
            >
              <Input
                type="radio"
                mt="0rem !important"
                mr="0.5rem"
                value="M"
                {...methods.register('type')}
              />
              <Text>Mês(es)</Text>
            </Flex>

            <Flex
              width="100%"
              justifyContent="flex-start"
              alignItems="center"
              ml="1rem"
            >
              <Input
                type="radio"
                mt="0rem !important"
                mr="0.5rem"
                value="A"
                {...methods.register('type')}
              />
              <Text>Ano(s)</Text>
            </Flex>
          </Flex>
          <ErrorMessage
            errors={methods.formState.errors}
            name="type"
            render={({ message }) => (
              <Text
                mt="1rem"
                fontSize="1rem"
                fontWeight="500"
                textAlign="left"
                color="red-negative"
              >
                {message}
              </Text>
            )}
          />

          <Label>
            <Flex
              m="8px"
              my="2rem"
              justifyContent="flex-start"
              alignItems="center"
            >
              <Text>Prazo:</Text>
              <FormInput
                label=""
                register={methods.register}
                validationName="deadline"
                type="number"
                width="30%"
              />
            </Flex>
            <ErrorMessage
              errors={methods.formState.errors}
              name="deadline"
              render={({ message }) => (
                <Text
                  mt="-1rem"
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
            <Text
              fontSize="0.9rem"
              fontWeight="600"
              color="#353D49"
              pt="1rem"
              pb="1.5rem"
            >
              Periodicidade
            </Text>
            <FormInput
              label=""
              register={methods.register}
              validationName="frequency"
              type="number"
              width="15%"
            />{' '}
            <span style={{ fontSize: '0.9rem', fontWeight: '400' }}>
              (1) Única Ocorrência / (99) nº de Ocorrência durante validade da
              Licença / Autorização.
            </span>
            <ErrorMessage
              errors={methods.formState.errors}
              name="frequency"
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
          <Link to={`/registrations/conditional/${idButton}`}>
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

export default ConditionalsForm;
