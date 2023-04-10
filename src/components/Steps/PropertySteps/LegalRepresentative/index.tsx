import React, { useEffect, useRef, useState } from 'react';
import MaskedInput from 'components/Inputs/MaskedInput';
import { CELLPHONE_MASK } from 'utils/constants';
import FormInput from 'components/Inputs/FormInput';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import axios, { AxiosError } from 'axios';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import {
  getSupportTable,
  ISupportTableQuery,
} from 'services/http/supportTable';
import { useQuery } from '@tanstack/react-query';
import { ISupportTable } from 'types/SupportTable';
import { ResponseErrors } from 'utils/parseErrors';
import { toast } from 'react-toastify';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { ISelectOption } from 'types/Select';
import { setDefaultSelectValues } from 'utils/select';

interface Props {
  methods: any;
  isDisabled?: boolean;
}

interface IFile {
  file: File | null;
  name: string;
  wasUploaded: boolean;
}

const LegalRepresentative = ({ methods, isDisabled }: Props) => {
  const { register, setValue, watch, getValues } = methods;

  const [files, setFiles] = useState<Array<IFile>>([]);
  const [functions, setFunctions] = useState<Array<ISelectOption>>([]);
  const postalCodeLastSearch = useRef<string>('');

  const postalCode = watch('legalRepresentative.postal_code');

  const searchAddressBypostalCode = (postalCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${postalCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;

          setValue('legalRepresentative.address', logradouro);
          setValue('legalRepresentative.complement', complemento);
          setValue('legalRepresentative.neighborhood', bairro);
          setValue('legalRepresentative.city', localidade);
          setValue('legalRepresentative.state', uf);
        });
    } catch (error) {}
  };

  useEffect(() => {
    if (postalCode && postalCode.length === 9) {
      if (postalCode !== postalCodeLastSearch.current) {
        postalCodeLastSearch.current = postalCode;
        searchAddressBypostalCode(
          postalCodeLastSearch.current.replace('-', ''),
        );
      }
    }
  }, [postalCode]);

  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['getLegalRepresentative'],
    () =>
      getSupportTable({
        type: SupportTableEnum.Proprietario,
        active: true,
      }),
    {
      onSuccess: (res) => {
        register('legalRepresentative.files');
        const temp: Array<IFile> = [];
        const values = getValues('legalRepresentative');
        res?.forEach((item: any, index) => {
          if (values?.files?.[index]) {
            temp.push({ ...values.files[index], name: item.name });
          } else {
            temp.push({ wasUploaded: false, name: item.name, file: null });
          }
        });
        setFiles(temp);

        if (values?.files && isDisabled) {
          setFiles(values.files);
        }
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  const supportTableQueryFunction: ISupportTableQuery = {
    type: SupportTableEnum.Funcao,
    active: true,
  };

  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['supportTableFunction'],
    () => getSupportTable(supportTableQueryFunction),
    {
      onSuccess: (data) => {
        setFunctions(
          data?.map((role) => {
            return { ...role, value: role.id, label: role.name };
          }),
        );
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  useEffect(() => {
    setDefaultSelectValues(
      'legalRepresentative.representation_function',
      functions,
      getValues,
      setValue,
    );
  }, [functions, getValues, setValue]);

  return (
    <Grid
      height="100%"
      width="100%"
      gridTemplateRows={{
        xxsm: 'repeat(12, 1fr)',
        xsm: 'repeat(12, 1fr)',
        md: 'repeat(8, 1fr)',
      }}
      gridTemplateColumns="repeat(4, 1fr)"
      gridRowGap="0.5rem"
      mt="2rem"
    >
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '1 / span 2',
        }}
        // gridRow={{
        //   xxsm: '1 / span 2',
        //   xsm: '19 / span 10',
        //   md: '6 / span 2',
        // }}
      >
        <FormInput
          label="Nome do Representante Legal"
          register={register}
          validationName="legalRepresentative.name"
          errors={methods.formState.errors?.legalRepresentative?.name}
          disabled={isDisabled}
          // mask={/^[A-Za-z]+$/}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '3 / span 1',
        }}
      >
        <MaskedInput
          label="CPF"
          register={register}
          validationName="legalRepresentative.cpf"
          errors={methods.formState.errors?.legalRepresentative?.cpf}
          mask={'000.000.000-00'}
          disabled={isDisabled}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '4 / span 1',
        }}
      >
        <FormInput
          label="RG"
          register={register}
          validationName="legalRepresentative.identity_document"
          errors={
            methods.formState.errors?.legalRepresentative?.identity_document
          }
          disabled={isDisabled}
          // mask={'00.000.000-0'}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '1 / span 3',
        }}
      >
        {/* <FormInput
          label="Função"
          register={register}
          validationName="legalRepresentative.representation_function"
          errors={
            methods.formState.errors?.legalRepresentative
              ?.representation_function
          }
        /> */}
        {/* <FormSelect
          label="Função"
          options={functions as FormSelectOption[]}
          formContext={methods}
          validationName="legalRepresentative.representation_function"
          errors={
            methods.formState.errors?.legalRepresentative
              ?.representation_function
          }
        /> */}
        <FormReactSelect
          control={methods.control}
          label="Função"
          validationName="legalRepresentative.representation_function"
          errors={
            methods.formState.errors?.legalRepresentative
              ?.representation_function
          }
          options={functions}
          disabled={isDisabled}
          selectStyles={{
            control: (baseStyles) => ({
              ...baseStyles,
              borderColor: '#DCDCDC !important',
              outline: 'none',
              borderRadius: '0.6rem',
              height: '3rem',
            }),
            container: (baseStyles) => ({
              ...baseStyles,
              outline: 'none',
            }),
          }}
        ></FormReactSelect>
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '4 / span 1',
        }}
      >
        <FormInput
          label="Celular"
          register={register}
          validationName="legalRepresentative.mobile_number"
          errors={methods.formState.errors?.legalRepresentative?.mobile_number}
          mask={CELLPHONE_MASK}
          disabled={isDisabled}
        />
      </Div>

      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '1 / span 1',
        }}
      >
        <FormInput
          label="E-mail"
          register={register}
          validationName="legalRepresentative.email"
          errors={methods.formState.errors?.legalRepresentative?.email}
          disabled={isDisabled}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '2 / span 1',
        }}
      >
        <MaskedInput
          label="CEP"
          register={register}
          validationName="legalRepresentative.postal_code"
          errors={methods.formState.errors?.legalRepresentative?.postal_code}
          mask={'00000-000'}
          disabled={isDisabled}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '3 / span 2',
        }}
      >
        <FormInput
          label="Endereço"
          register={register}
          validationName="legalRepresentative.address"
          errors={methods.formState.errors?.legalRepresentative?.address}
          disabled={isDisabled}
        />
      </Div>

      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '1 / span 1',
        }}
      >
        <FormInput
          label="Número"
          register={register}
          validationName="legalRepresentative.number"
          errors={methods.formState.errors?.legalRepresentative?.number}
          disabled={isDisabled}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '2 / span 3',
        }}
      >
        <FormInput
          label="Bairro"
          register={register}
          validationName="legalRepresentative.neighborhood"
          errors={methods.formState.errors?.legalRepresentative?.neighborhood}
          disabled={isDisabled}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '1 / span 2',
        }}
      >
        <FormInput
          label="Complemento"
          register={register}
          validationName="legalRepresentative.complement"
          errors={methods.formState.errors?.legalRepresentative?.complement}
          disabled={isDisabled}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '3 / span 1',
        }}
      >
        <FormInput
          label="Estado"
          register={register}
          validationName="legalRepresentative.state"
          errors={methods.formState.errors?.legalRepresentative?.state}
          disabled={true}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xxsm: '0rem',
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '4 / span 1',
        }}
      >
        <FormInput
          label="Cidade"
          register={register}
          validationName="legalRepresentative.city"
          errors={methods.formState.errors?.legalRepresentative?.city}
          disabled={isDisabled}
        />
      </Div>

      <Div
        height="175px"
        gridColumn={{
          xxsm: '1 / span 10',
          xsm: '1 / span 10',
          md: '1 / span 5',
        }}
        gridRow={{
          xxsm: '19 / span 10',
          xsm: '19 / span 10',
          md: '6 / span 2',
        }}
        mt="1rem"
        pl="0rem"
        overflow="auto"
      >
        <Text as="strong" fontSize="1.2rem" fontWeight="700">
          Upload de documentos
        </Text>

        {methods.formState.errors?.legalRepresentative?.files?.message && (
          <Text color="red-negative">
            {methods.formState.errors?.legalRepresentative?.files?.message}
          </Text>
        )}

        <Flex flexDirection="column">
          {files.map((file, index) => {
            if (file.wasUploaded) {
              return (
                <Flex key={index + file.name} width="100%" mt="1rem">
                  <Flex
                    width={{
                      md: '90%',
                    }}
                    height={{
                      xxsm: '3.8rem',
                      xsm: '3.8rem',
                      md: '3.5rem',
                    }}
                    alignItems="center"
                    bg="green-primary-200"
                    opacity="1"
                    borderRadius="0.75rem"
                  >
                    <Img
                      src="/icons/green_circle_check_icon.svg"
                      height="50px"
                      width="50px"
                      ml="1rem"
                      mr="1rem"
                    />
                    <Text fontSize="1.1rem" fontWeight="700">
                      Tipo do Documento: {file.name}
                    </Text>
                    <Text fontSize="1.1rem" fontWeight="700" mr="1rem">
                      {''}
                      Especificação do Documento: {file.file!.name}
                    </Text>
                  </Flex>
                  <Img
                    src="/icons/eye_icon.svg"
                    ml="1rem"
                    cursor="pointer"
                    onClick={() => {
                      window.open(URL.createObjectURL(file.file!), '_blank');
                    }}
                  />
                  <Img
                    display={isDisabled ? 'none' : 'initial'}
                    src="/icons/trash_icon.svg"
                    ml="1rem"
                    cursor="pointer"
                    onClick={() => {
                      const changedFile = { ...files[index] };

                      changedFile.wasUploaded = false;

                      const changedFiles = [...files];

                      changedFiles.splice(index, 1, changedFile);

                      setValue('legalRepresentative.files', changedFiles);

                      setFiles(changedFiles);
                    }}
                  />
                </Flex>
              );
            }

            return (
              <Flex key={index + file.name} width="100%" mt="1rem">
                <Flex
                  alignItems="center"
                  width={{
                    md: '90%',
                  }}
                  height={{
                    xxsm: '3.8rem',
                    xsm: '3.8rem',
                    md: '3.5rem',
                  }}
                  bg="dark-primary-50"
                  opacity="1"
                  borderRadius="0.75rem"
                >
                  <Grid width="100%" gridTemplateColumns={'1fr 1fr'}>
                    <Flex flexDirection="row" alignItems="center" pl="1.5rem">
                      <Img src="/icons/file_rounded_blue_icon.svg" mr="1rem" />
                      <Text fontWeight="700" fontSize="1.1rem">
                        {' '}
                        Documento: {file.name}
                      </Text>
                    </Flex>

                    <Flex flexDirection="row" alignItems="center">
                      <Text
                        fontSize="1.1rem"
                        fontWeight="700"
                        color="blue-positive"
                        mr="0.2rem"
                        style={{
                          cursor: 'pointer',
                        }}
                        onClick={async () => {
                          const tempInput = document.createElement('input');
                          tempInput.type = 'file';
                          tempInput.onchange = () => {
                            if (!tempInput.files) {
                              return;
                            }

                            const newFile = tempInput.files[0];
                            const changedFiles = [...files];

                            changedFiles.splice(index, 1, {
                              name: files[index].name!,
                              file: newFile,
                              wasUploaded: true,
                            });
                            setValue('legalRepresentative.files', changedFiles);

                            setFiles(changedFiles);
                          };
                          tempInput.click();
                        }}
                      >
                        Clique aqui
                      </Text>
                      <Text fontSize="1.1rem" fontWeight="700">
                        para inserir o documento
                      </Text>
                    </Flex>
                  </Grid>
                </Flex>
              </Flex>
            );
          })}
        </Flex>
      </Div>
    </Grid>
  );
};

export default LegalRepresentative;
