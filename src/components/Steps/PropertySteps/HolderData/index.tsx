import MaskedInput from 'components/Inputs/MaskedInput';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import FormInput from 'components/Inputs/FormInput';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import axios, { AxiosError } from 'axios';
import { getSupportTable } from 'services/http/supportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import { setDefaultSelectValues } from 'utils/select';
import { FormReactSelect } from 'components/Selects/FormReactSelect';
import { ISelectOption } from 'types/Select';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { ISupportTable } from 'types/SupportTable';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';

interface Props {
  methods: any;
  isDisabled?: boolean;
}

interface IFile {
  file: File | null;
  name: string;
  wasUploaded: boolean;
}

const HolderData = ({ methods, isDisabled }: Props) => {
  const maritalStatusOptions = useMemo(
    () => [
      { value: 'solteiro', label: 'Solteiro(a)' },
      { value: 'casado', label: 'Casado(a)' },
      { value: 'separado', label: 'Separado(a)' },
      { value: 'divorciado', label: 'Divorciado(a)' },
      { value: 'viuvo', label: 'Viúvo(a)' },
    ],
    [],
  );

  const addressTypeOptions = useMemo(
    () => [
      { value: '1', label: 'Alameda' },
      { value: '2', label: 'Avenida' },
      { value: '3', label: 'Chacara' },
      { value: '4', label: 'Colonia' },
      { value: '5', label: 'Conjunto' },
      { value: '6', label: 'Distrito' },
      { value: '7', label: 'Industrial' },
      { value: '8', label: 'Estrada' },
      { value: '9', label: 'Fazenda' },
      { value: '10', label: 'Loteamento' },
      { value: '11', label: 'Rio' },
      { value: '12', label: 'Rodovia' },
      { value: '13', label: 'Rua' },
      { value: '14', label: 'Sitio' },
      { value: '15', label: 'Travessa' },
      { value: '16', label: 'Vila' },
    ],
    [],
  );

  const { register, setValue, watch, getValues } = methods;

  const [files, setFiles] = useState<Array<IFile>>([]);
  const postalCodeLastSearch = useRef<string>('');

  const postalCode = watch('holderData.postal_code');

  const searchAddressBypostalCode = (postalCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${postalCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;

          setValue('holderData.address', logradouro);
          setValue('holderData.complement', complemento);
          setValue('holderData.neighborhood', bairro);
          setValue('holderData.city', localidade);
          setValue('holderData.state', uf);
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

  const { data: applicantTypesOptions } = useQuery<
    ISupportTable[],
    AxiosError<ResponseErrors>,
    ISelectOption<string>[]
  >(
    ['supportTableTipoDoRequerent'],
    () =>
      getSupportTable({
        type: SupportTableEnum.TipoDoRequerente,
        active: true,
      }),
    {
      select: (data) => {
        return data?.map((role) => {
          return { value: role.id, label: role.name };
        });
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  useEffect(() => {
    register('holderData.files');

    const getFiles = async () => {
      try {
        const holderDataDocuments = await getSupportTable({
          type: SupportTableEnum.Proprietario,
          active: true,
        });

        const temp: Array<IFile> = [];

        holderDataDocuments.forEach((item: any) =>
          temp.push({ wasUploaded: false, name: item.name, file: null }),
        );

        setFiles(temp);
      } catch (error) {}
    };

    const values = getValues('holderData');
    if (values.files) {
      setFiles(values.files);
    } else {
      getFiles();
    }
  }, []);

  useEffect(() => {
    if (applicantTypesOptions) {
      setDefaultSelectValues(
        'holderData.application_type',
        applicantTypesOptions as ISelectOption[],
        getValues,
        setValue,
      );
    }

    setDefaultSelectValues(
      'holderData.marital_status',
      maritalStatusOptions,
      getValues,
      setValue,
    );

    setDefaultSelectValues(
      'holderData.address_type',
      addressTypeOptions,
      getValues,
      setValue,
    );
  }, [
    addressTypeOptions,
    getValues,
    maritalStatusOptions,
    setValue,
    applicantTypesOptions,
  ]);

  return (
    <>
      <Grid
        height="100%"
        width="100%"
        gridTemplateRows={{
          xxsm: 'repeat(18, 1fr)',
          xsm: 'repeat(18, 1fr)',
          md: 'repeat(10, 1fr)',
        }}
        gridTemplateColumns="repeat(5, 1fr)"
        gridRowGap="0.5rem"
        mt="2rem"
      >
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '1 / span 3',
          }}
        >
          {applicantTypesOptions && (
            <FormReactSelect
              control={methods.control}
              label="Requerente"
              validationName="holderData.application_type"
              errors={methods.formState.errors?.holderData?.application_type}
              options={applicantTypesOptions}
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
          )}
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '4 / span 1',
          }}
        >
          <MaskedInput
            label="CPF/CNPJ"
            register={register}
            validationName="holderData.cpfCnpj"
            errors={methods.formState.errors?.holderData?.cpfCnpj}
            mask={[{ mask: '000.000.000-00' }, { mask: '00.000.000/0000-00' }]}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '5 / span 1',
          }}
        >
          <FormInput
            label="RG/SSP"
            register={register}
            validationName="holderData.identity_document"
            errors={methods.formState.errors?.holderData?.identity_document}
            disabled={isDisabled}
            // mask={'00.000.000-0'}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '1 / span 4',
          }}
        >
          <FormInput
            label="Nome Completo"
            register={register}
            validationName="holderData.name"
            errors={methods.formState.errors?.holderData?.name}
            disabled={isDisabled}
            // mask={/^[A-Za-z]+$/}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '5 / span 1',
          }}
        >
          <MaskedInput
            label="Data de Nascimento"
            register={register}
            validationName="holderData.birth_date"
            mask={'00/00/0000'}
            errors={methods.formState.errors?.holderData?.birth_date}
            disabled={isDisabled}
            // labelStyles={{ width: '11rem' }}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '1 / span 2',
          }}
        >
          <FormInput
            label="Naturalidade"
            register={register}
            validationName="holderData.nativity"
            errors={methods.formState.errors?.holderData?.nativity}
            disabled={isDisabled}
            // mask={/^[A-Za-z]+$/}
          />
        </Div>

        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '3 / span 2',
          }}
        >
          <FormInput
            label="Nacionalidade"
            register={register}
            validationName="holderData.nationality"
            errors={methods.formState.errors?.holderData?.nationality}
            disabled={isDisabled}
            // mask={/^[A-Za-z]+$/}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '5 / span 1',
          }}
        >
          {/* <FormSelect
            label="Estado Civil"
            options={}
            validationName="holderData.marital_status"
            formContext={methods}
            errors={methods.formState.errors?.holderData?.marital_status}
          /> */}
          <FormReactSelect
            control={methods.control}
            label="Estado Civil"
            validationName="holderData.marital_status"
            errors={methods.formState.errors?.holderData?.marital_status}
            options={maritalStatusOptions}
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
            lg: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '1 / span 2',
          }}
        >
          <MaskedInput
            label="Celular"
            register={register}
            validationName="holderData.mobile_number"
            errors={methods.formState.errors?.holderData?.mobile_number}
            mask={'(00) 00000-0000'}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '3 / span 3',
          }}
        >
          <FormInput
            label="E-mail"
            register={register}
            validationName="holderData.email"
            errors={methods.formState.errors?.holderData?.email}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '1 / span 4',
          }}
        >
          {/* <FormSelect
            label="Logradouro"
            options={}
            validationName="holderData.address_type"
            formContext={methods}
            errors={methods.formState.errors?.holderData?.address_type}
          /> */}
          <FormReactSelect
            control={methods.control}
            label="Logradouro"
            validationName="holderData.address_type"
            errors={methods.formState.errors?.holderData?.address_type}
            options={addressTypeOptions}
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
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '5 / span 1',
          }}
        >
          <MaskedInput
            label="CEP"
            register={register}
            validationName="holderData.postal_code"
            errors={methods.formState.errors?.holderData?.postal_code}
            mask={'00000-000'}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '1 / span 3',
          }}
        >
          <FormInput
            label="Endereço"
            register={register}
            validationName="holderData.address"
            errors={methods.formState.errors?.holderData?.address}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '4 / span 1',
          }}
        >
          <FormInput
            label="Número"
            register={register}
            validationName="holderData.number"
            errors={methods.formState.errors?.holderData?.number}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '5 / span 1',
          }}
        >
          <FormInput
            label="Bairro"
            register={register}
            validationName="holderData.neighborhood"
            errors={methods.formState.errors?.holderData?.neighborhood}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '0rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '1 / span 3',
          }}
        >
          <FormInput
            label="Complemento"
            register={register}
            validationName="holderData.complement"
            errors={methods.formState.errors?.holderData?.complement}
            disabled={isDisabled}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '4 / span 1',
          }}
        >
          <FormInput
            label="Estado"
            register={register}
            validationName="holderData.state"
            errors={methods.formState.errors?.holderData?.state}
            disabled={true}
          />
        </Div>
        <Div
          as="label"
          ml={{
            xxsm: '0rem',
            xsm: '0rem',
            lg: '1rem',
          }}
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '5 / span 1',
          }}
        >
          <FormInput
            label="Cidade"
            register={register}
            validationName="holderData.city"
            errors={methods.formState.errors?.holderData?.city}
            disabled={isDisabled}
          />
        </Div>

        <Div
          height="200px"
          gridColumn={{
            xxsm: '1 / span 10',
            xsm: '1 / span 10',
            lg: '1 / span 5',
          }}
          gridRow={{
            xxsm: '19 / span 10',
            xsm: '19 / span 10',
            lg: '8 / span 2',
          }}
          mt="1rem"
          pl="0rem"
          overflow="auto"
        >
          <Text as="strong" fontSize="1.2rem" fontWeight="700">
            Upload de documentos
          </Text>

          {methods.formState.errors?.holderData?.files?.message && (
            <Text color="red-negative">
              {methods.formState.errors?.holderData?.files?.message}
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
                      <Text fontSize="1.1rem" fontWeight="700" mr="1rem">
                        Tipo do Documento: {file.name}
                      </Text>
                      <Text fontSize="1.1rem" fontWeight="700">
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

                        setValue('holderData.files', changedFiles);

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
                        <Img
                          src="/icons/file_rounded_blue_icon.svg"
                          mr="1rem"
                        />
                        <Text fontWeight="700" fontSize="1.1rem">
                          {' '}
                          Documento: {file.name}
                        </Text>
                      </Flex>

                      <Flex
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="flex-end"
                      >
                        <Text
                          fontSize="1.1rem"
                          fontWeight="700"
                          color="blue-positive"
                          mr="0.2rem"
                          style={{
                            cursor: isDisabled ? 'not-allowed' : 'pointer',
                          }}
                          onClick={async () => {
                            if (isDisabled) return;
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
                              setValue('holderData.files', changedFiles);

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
    </>
  );
};

export default HolderData;
