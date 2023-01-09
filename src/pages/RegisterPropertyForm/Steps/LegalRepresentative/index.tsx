import React, { useEffect, useRef, useState } from 'react';
import MaskedInput from 'components/Inputs/MaskedInput';
import { CELLPHONE_MASK } from 'utils/constants';
import FormInput from 'components/Inputs/FormInput';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Text from 'components/styled/Texts/Text';
import GridOwner from 'components/styled/Containers/GridOwner';
import axios, { AxiosError } from 'axios';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import { getSupportTable } from 'services/http/supportTable';
import { useQuery } from '@tanstack/react-query';
import { ISupportTable } from 'types/SupportTable';
import { ResponseErrors } from 'utils/parseErrors';
import { toast } from 'react-toastify';

interface Props {
  methods: any;
}

interface IFile {
  file: File | null;
  name: string;
  wasUploaded: boolean;
}

const LegalRepresentative = ({ methods }: Props) => {
  const { register, setValue, watch, getValues } = methods;

  const [files, setFiles] = useState<Array<IFile>>([]);
  const postalCodeLastSearch = useRef<string>('');

  const postalCode = watch('legalRepresentative.postal_code');

  const searchAddressBypostalCode = (postalCodeSearch: string) => {
    try {
      axios
        .get(`https://viacep.com.br/ws/${postalCodeSearch}/json/`)
        .then(({ status, data }) => {
          if (status !== 200) return;

          const { logradouro, complemento, bairro, localidade, uf } = data;
          console.log({ logradouro, complemento, bairro, localidade, uf });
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

  const { data } = useQuery<
    ISupportTable[],
    AxiosError<ResponseErrors>,
    ISupportTable[]
  >(
    ['getLegalRepresentative'],
    () =>
      getSupportTable({
        type: SupportTableEnum.Proprietario,
        active: true,
      }),
    {
      onSuccess: () => {
        register('legalRepresentative.files');
        const temp: Array<IFile> = [];
        data?.forEach((item: any) =>
          temp.push({ wasUploaded: false, name: item.name, file: null }),
        );
        setFiles(temp);
        const values = getValues('legalRepresentative');

        if (values.files) {
          setFiles(values.files);
        }
      },
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  return (
    <GridOwner
      height="100%"
      width="100%"
      gridTemplateRows="repeat(8, 5rem)"
      gridTemplateColumns="repeat(4, 1fr)"
      mt="2rem"
    >
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn="1 / span 2"
      >
        <FormInput
          label="Nome do Representante Legal"
          register={register}
          validationName="legalRepresentative.name"
          errors={methods.formState.errors?.legalRepresentative?.name}
          // mask={/^[A-Za-z]+$/}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 1"
      >
        <MaskedInput
          label="CPF"
          register={register}
          validationName="legalRepresentative.document_number"
          errors={
            methods.formState.errors?.legalRepresentative?.document_number
          }
          mask={'000.000.000-00'}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
      >
        <MaskedInput
          label="RG"
          register={register}
          validationName="legalRepresentative.identity_document"
          errors={
            methods.formState.errors?.legalRepresentative?.identity_document
          }
          mask={'00.000.000-0'}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn="1 / span 3"
      >
        <FormInput
          label="Função"
          register={register}
          validationName="legalRepresentative.representation_function"
          errors={
            methods.formState.errors?.legalRepresentative
              ?.representation_function
          }
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
      >
        <FormInput
          label="Celular"
          register={register}
          validationName="legalRepresentative.mobile_number"
          errors={methods.formState.errors?.legalRepresentative?.mobile_number}
          mask={CELLPHONE_MASK}
        />
      </Div>

      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn="1 / span 1"
      >
        <FormInput
          label="E-mail"
          register={register}
          validationName="legalRepresentative.email"
          errors={methods.formState.errors?.legalRepresentative?.email}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="2 / span 1"
      >
        <MaskedInput
          label="CEP"
          register={register}
          validationName="legalRepresentative.postal_code"
          errors={methods.formState.errors?.legalRepresentative?.postal_code}
          mask={'00000-000'}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 2"
      >
        <FormInput
          label="Endereço"
          register={register}
          validationName="legalRepresentative.address"
          errors={methods.formState.errors?.legalRepresentative?.address}
        />
      </Div>

      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn="1 / span 1"
      >
        <FormInput
          label="Número"
          register={register}
          validationName="legalRepresentative.number"
          errors={methods.formState.errors?.legalRepresentative?.number}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="2 / span 3"
      >
        <FormInput
          label="Bairro"
          register={register}
          validationName="legalRepresentative.neighborhood"
          errors={methods.formState.errors?.legalRepresentative?.neighborhood}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '0rem',
        }}
        gridColumn="1 / span 2"
      >
        <FormInput
          label="Complemento"
          register={register}
          validationName="legalRepresentative.complement"
          errors={methods.formState.errors?.legalRepresentative?.complement}
        />
      </Div>
      <Div
        as="label"
        ml={{
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="3 / span 1"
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
          xsm: '0rem',
          md: '1rem',
        }}
        gridColumn="4 / span 1"
      >
        <FormInput
          label="Cidade"
          register={register}
          validationName="legalRepresentative.city"
          errors={methods.formState.errors?.legalRepresentative?.city}
        />
      </Div>

      <Div
        height="175px"
        gridColumn="1 / span 5"
        gridRow="6 / span 2"
        mt="1rem"
        pl="0rem"
        overflow="auto"
      >
        <Text as="strong" fontSize="1.2rem" fontWeight="bolder">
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
                    width="90%"
                    height="3.5rem"
                    alignItems="center"
                    bg="green-primary-200"
                    opacity="1"
                    borderRadius="0.75rem"
                  >
                    <Img
                      src="/images/green_circle_check_icon.svg"
                      height="50px"
                      width="50px"
                      ml="1rem"
                      mr="1rem"
                    />
                    <Text fontSize="1.1rem" fontWeight="bolder">
                      Tipo do Documento: {file.name}
                    </Text>
                    <Text fontSize="1.1rem" fontWeight="bolder" mr="1rem">
                      Especificação do Documento: {file.file!.name}
                    </Text>
                  </Flex>
                  <Img
                    src="/images/eye_icon.svg"
                    ml="1rem"
                    cursor="pointer"
                    onClick={() => {
                      window.open(URL.createObjectURL(file.file!), '_blank');
                    }}
                  />
                  <Img
                    src="/images/trash_icon.svg"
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
                  width="90%"
                  height="3.5rem"
                  bg="dark-primary-50"
                  opacity="1"
                  borderRadius="0.75rem"
                >
                  <Grid width="100%" gridTemplateColumns={'1fr 1fr'}>
                    <Flex flexDirection="row" alignItems="center" pl="1.5rem">
                      <Img src="/images/file_rounded_blue_icon.svg" mr="1rem" />
                      <Text fontWeight="bolder" fontSize="1.1rem">
                        {' '}
                        Documento: {file.name}
                      </Text>
                    </Flex>

                    <Flex flexDirection="row" alignItems="center">
                      <Text
                        fontSize="1.1rem"
                        fontWeight="bolder"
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
                      <Text fontSize="1.1rem" fontWeight="bolder">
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
    </GridOwner>
  );
};

export default LegalRepresentative;
